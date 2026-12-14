// Report-only camera poses. The original licensed standalone model is unchanged.
window.__careCaptureReport = function (snapshotId) {
  clearInterval(window.__careReportPoll);
  const started=Date.now();
  window.__careReportPoll=setInterval(()=>{
    if(!window.__lite?.ready || window.__careSnapshot?.id!==snapshotId){
      if(Date.now()-started>30000){clearInterval(window.__careReportPoll);window.__carePost({type:'error',message:'报告模型数据同步超时'});}
      return;
    }
    clearInterval(window.__careReportPoll);
    try {
      const m=window.__lite,v=m.viewer,c=v.controls;
      v.renderer.setAnimationLoop(null);v.autoRotate=false;v.flight=null;
      window.__careReset();c.enableDamping=false;c.autoRotate=false;c.enabled=false;
      m.setRegion('all');m.model.setJawOpen(.25);
      v.renderer.setPixelRatio(1);v.renderer.setSize(960,720,false);
      v.composer.setPixelRatio(1);v.composer.setSize(960,720);v.outline.setSize(960,720);
      v.camera.aspect=4/3;v.camera.zoom=1.45;v.camera.updateProjectionMatrix();
      const target=c.target.clone(),front=v.camera.position.clone().sub(target),axis=front.clone().set(0,1,0);
      for(const [view,degrees] of [['front',0],['left',60],['right',-60]]){
        const delta=front.clone().applyAxisAngle(axis,degrees*Math.PI/180);
        v.camera.position.copy(target).add(delta);c.target.copy(target);c.update();v.camera.updateMatrixWorld();v.step(0);
        const data=v.capture();
        if(!data.startsWith('data:image/png;base64,'))throw Error('PNG capture failed');
        window.__carePost({type:'capture',snapshotId,view,data,metadata:{degrees,width:v.renderer.domElement.width,height:v.renderer.domElement.height,camera:v.camera.position.toArray(),target:target.toArray(),distance:v.camera.position.distanceTo(target),zoom:v.camera.zoom}});
      }
    }catch(e){window.__carePost({type:'error',message:'报告截图失败，请重新加载模型'});}
  },50);
};
