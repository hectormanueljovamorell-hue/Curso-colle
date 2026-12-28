let engine=null;
self.onmessage=async e=>{
  const msg=e.data;
  if(typeof msg==='string'&&msg==='uci'){
    try{
      importScripts('https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js');
      engine=new Stockfish();
      engine.onmessage=line=>self.postMessage(line);
      engine.postMessage('uci');
      engine.postMessage('setoption name Hash value 32');
    }catch(err){
      self.postMessage('info string Motor no disponible: '+err.message);
    }
    return;
  }
  if(engine){engine.postMessage(msg)}
};
