/* Render report-only PNGs from the existing offline dental model and record. */
(() => {
  'use strict';
  const cache=new Map(),poses=[['front',0],['left',60],['right',-60]];
  function mount(section) {
    let disposed=false,release=null,worker=null,poll=null,rejectWait=null;
    const en=section.lang==='en',t=(zh,enText)=>en?enText:zh;
    const status=section.querySelector('[data-snapshot-status]'),retry=section.querySelector('[data-snapshot-retry]');
    const printButtons=[...document.querySelectorAll('[data-action="print"]')];
    const config=JSON.parse(section.querySelector('[data-snapshot-config]').textContent);
    const key=JSON.stringify({revision:document.documentElement.dataset.previewRevision,...config});
    function disposeWorker(){clearInterval(poll);poll=null;rejectWait?.(new Error('Capture cancelled'));rejectWait=null;release?.();release=null;worker?.remove();worker=null;}
    async function show(result){
      if(disposed||!section.isConnected)return;
      for(const view of result){const img=section.querySelector(`[data-snapshot-view="${view.name}"] img`);img.src=view.png;img.hidden=false;img.closest('figure').querySelector('.s5-snapshot-placeholder').hidden=true;}
      await Promise.all([...section.querySelectorAll('.s5-model-grid img')].map(img=>img.decode()));
      if(disposed||!section.isConnected)return;
      section.dataset.snapshotState='ready';section.dataset.snapshotRecord=config.recordId;
      section.dataset.snapshotViews=JSON.stringify(result.map(({png,...metadata})=>metadata));
      status.textContent=t('三张模型截图已生成。','All three model views are ready.');retry.hidden=true;
      printButtons.forEach(b=>b.disabled=false);
    }
    async function generate(){
      if(disposed||section.dataset.snapshotState==='loading')return;
      section.dataset.snapshotState='loading';status.textContent=t('正在从该条记录生成三张模型截图…','Generating three model views from this record…');retry.hidden=true;printButtons.forEach(b=>b.disabled=true);
      try{
        if(cache.has(key)){await show(cache.get(key));return;}
        if(!['permanent','primary'].includes(config.dentition))throw Error('Unknown dentition');
        worker=document.createElement('div');worker.className='dental-embed s5-capture-worker';worker.setAttribute('aria-hidden','true');worker.setAttribute('inert','');
        worker.innerHTML='<iframe class="dental-frame" title="Report model renderer"></iframe><div class="dental-status"></div>';
        worker.querySelector('iframe').dataset.dentalSrc=config.dentition==='primary'?'../assets/web/dental/牙齿乳牙_精简交互预览.html':'../assets/web/dental/牙齿牙龈_精简交互预览.html';
        document.body.appendChild(worker);
        release=window.DentalViewer.mount(worker,{memberId:config.memberId,recordId:config.recordId,dentition:config.dentition,teeth:config.teeth},()=>{});
        const child=await new Promise((resolve,reject)=>{
          rejectWait=reject;const started=performance.now();
          poll=setInterval(()=>{if(disposed)return;if(worker.dataset.dentalState==='ready'){clearInterval(poll);poll=null;rejectWait=null;resolve(worker.querySelector('iframe').contentWindow);}else if(worker.dataset.dentalState==='error'||performance.now()-started>36000){clearInterval(poll);poll=null;rejectWait=null;reject(new Error('Model unavailable'));}},40);
        });
        if(disposed)return;
        const m=child.__lite,v=m.viewer,c=v.controls;v.renderer.setAnimationLoop(null);v.autoRotate=false;v.flight=null;c.enableDamping=false;c.autoRotate=false;c.enabled=false;
        child.__careReset();m.setRegion('all');m.model.setJawOpen(.25);v.renderer.setPixelRatio(1);v.resize();v.camera.zoom=1.45;v.camera.updateProjectionMatrix();
        const target=c.target.clone(),front=v.camera.position.clone().sub(target),axis=front.clone().set(0,1,0),result=[];
        for(const [name,degrees] of poses){
          const delta=front.clone().applyAxisAngle(axis,degrees*Math.PI/180);
          v.camera.position.copy(target).add(delta);c.target.copy(target);c.update();v.camera.updateMatrixWorld();v.step(0);
          // capture() renders and returns PNG synchronously. No deferred canvas read.
          const png=v.capture();if(!png.startsWith('data:image/png;base64,'))throw Error('PNG capture failed');
          result.push({name,degrees,png,snapshotId:child.__careSnapshot.id,camera:v.camera.position.toArray(),target:target.toArray(),distance:v.camera.position.distanceTo(target),zoom:v.camera.zoom,width:v.renderer.domElement.width,height:v.renderer.domElement.height});
        }
        if(disposed)return;
        cache.set(key,result);while(cache.size>4)cache.delete(cache.keys().next().value);
        await show(result);
      }catch(error){
        if(!disposed){section.dataset.snapshotState='error';status.textContent=t('模型截图生成失败，请重试；报告数值仍可查看。','Model views could not be generated. Retry; report values remain available.');retry.hidden=false;}
      }finally{disposeWorker();}
    }
    retry.addEventListener('click',generate);generate();
    return ()=>{disposed=true;retry.removeEventListener('click',generate);disposeWorker();};
  }
  window.ReportDentalSnapshots={mount};
})();
