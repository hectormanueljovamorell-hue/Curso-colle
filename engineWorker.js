// engineWorker.js — carga Stockfish.js (asm.js, funciona en cualquier navegador)
try {
  importScripts('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');
  // En un Worker, stockfish.js instala su propio onmessage automáticamente.
  // Fallback por si esta build no lo hace:
  if (typeof onmessage !== 'function' && typeof STOCKFISH === 'function') {
    var engine = STOCKFISH();
    engine.onmessage = function (line) { self.postMessage(line); };
    self.onmessage = function (e) { engine.postMessage(e.data); };
  }
} catch (err) {
  self.postMessage('error ' + err.message);
}
