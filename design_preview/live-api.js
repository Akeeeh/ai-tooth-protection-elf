// A single transport worker handles request timeouts across page navigation.
if (typeof window === 'undefined') {
  self.onmessage = async ({data:{id,path,options}}) => {
    const base = new URL(self.location.href);
    base.port = '8000';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch(new URL('/api/' + path, base), {
        ...options, signal:controller.signal, cache:'no-store'
      });
      if (!response.ok) throw Error('HTTP ' + response.status);
      self.postMessage({id, record:await response.json()});
    } catch(error) {
      self.postMessage({id, error:error.message});
    } finally {
      clearTimeout(timer);
    }
  };
} else {
  const D = window.Stage4Demo;
  let worker, sequence = 0;
  const pending = new Map();
  function request(path, options = {}) {
    return new Promise((resolve,reject) => {
      if (!worker) {
        worker = new Worker(import.meta.url, {type:'module'});
        worker.onmessage = ({data:{id,record,error}}) => {
          const task = pending.get(id);
          pending.delete(id);
          if (error) task.reject(Error(error));
          else task.resolve(record);
        };
        worker.onerror = () => {
          worker.terminate();
          worker = null;
          for (const task of pending.values()) task.reject(Error('接口不可用'));
          pending.clear();
        };
      }
      const id = ++sequence;
      pending.set(id, {resolve,reject});
      worker.postMessage({id,path,options});
    });
  }

  function toHtmlRecord(raw) {
    const {memberId, deviceId, dentition, teeth} = raw;
    const id = raw.id ?? raw.recordId;
    const detectionTime = raw.detectionTime ?? raw.time;
    const isDemo = raw.isDemo ?? raw.demo;
    const inventory = [...D.inventory[dentition]];
    const date = new Date(detectionTime);
    if (!teeth || Object.keys(teeth).length !== inventory.length ||
        !Number.isFinite(date.getTime()) || typeof isDemo !== 'boolean' ||
        (raw.demo !== undefined && raw.demo !== isDemo) ||
        (raw.recordId !== undefined && raw.recordId !== id)) throw Error('无效的检测记录');
    const values = inventory.map(fdi => teeth[fdi]);
    const toothStates = inventory.map((fdi, i) => {
      const coverageRate = values[i];
      const observedStatus = coverageRate === null ? 'unobserved' : 'observed';
      const severity = D.band(coverageRate);
      return {fdi, coverageRate, observedStatus, severity, observation: observedStatus,
        demoBand: severity, observedAt: coverageRate === null ? null : detectionTime};
    });
    const record = {id, recordId:id, memberId, deviceId, dentition, detectionTime,
      date:window.Stage5Data.dayKey(date), time:date.toTimeString().slice(0,5),
      isDemo, demo:isDemo, inventory, values, teeth, toothStates,
      mode:typeof raw.mode === 'string' ? raw.mode : '日常清洁', ...D.metrics(values)};
    if (!D.valid(record)) throw Error('检测记录校验失败');
    return record;
  }

  async function fetchLatest(memberId, dentition, deviceId = 'v6-demo') {
    const params = new URLSearchParams({member_id:memberId, device_id:deviceId, dentition});
    const row = toHtmlRecord(await request('latest?' + params));
    if (row.memberId !== memberId || row.deviceId !== deviceId || row.dentition !== dentition)
      throw Error('记录归属不匹配');
    return row;
  }

  async function saveRecord(row) {
    if (!D.valid(row)) throw Error('草稿校验失败');
    const {id, memberId, deviceId, dentition, detectionTime, mode, isDemo, coverageRate,
      severity, observedStatus} = row;
    const teeth = Object.fromEntries(row.inventory.map((fdi,i) => [fdi,row.values[i]]));
    const body = JSON.stringify({id, recordId:id, memberId, deviceId, dentition,
      time:detectionTime, detectionTime, mode, isDemo, demo:isDemo, teeth,
      coverageRate, severity, observedStatus});
    const saved = toHtmlRecord(await request('records', {method:'POST',
      headers:{'Content-Type':'application/json'}, body}));
    if (saved.memberId !== memberId || saved.deviceId !== deviceId ||
        saved.dentition !== dentition || saved.isDemo !== isDemo) throw Error('保存响应不匹配');
    return saved;
  }

  window.LiveApi = {
    toHtmlRecord, fetchLatest, saveRecord,
    status:() => request('status'),
    listRecords:(memberId, dentition) => request('records?' + new URLSearchParams(
      dentition ? {member_id:memberId, dentition} : {member_id:memberId})),
    brushCalendar:(memberId) => request('brush/calendar?' + new URLSearchParams({member_id:memberId})),
    brushStart:(memberId) => request('brush/start', {method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({member_id:memberId, device_id:'v6-demo'})}),
    brushEnd:(memberId, sessionId) => request('brush/end', {method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({member_id:memberId, device_id:'v6-demo', session_id:sessionId || undefined})})
  };
}
