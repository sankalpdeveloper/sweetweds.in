/* Sweet Events home: runs in <head>, before the first paint.
   Lighter devices (few cores, little memory, data saver) get the .lite class here rather than in home.js, which
   runs after the page has painted: there the falling petals and the mandala showed for a moment and then
   vanished. home.css keeps the look and drops the constant motion for .lite. */
(function () {
  var n = navigator, c = n.connection || {};
  if ((n.hardwareConcurrency || 8) <= 4 || (n.deviceMemory || 8) <= 4 || c.saveData) {
    document.documentElement.classList.add('lite');
  }
})();
