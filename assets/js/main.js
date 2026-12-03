(function(){
  var items = Array.prototype.slice.call(document.querySelectorAll('.check-item'));
  var total = items.length;
  var bar = document.getElementById('progressBar');
  var barWrap = document.getElementById('progressBarWrap');
  var text = document.getElementById('progressText');
  var doneMsg = document.getElementById('doneMsg');

  function update(){
    var done = items.filter(function(i){ return i.classList.contains('done'); }).length;
    var pct = total ? Math.round(done/total*100) : 0;
    bar.style.width = pct + '%';
    barWrap.setAttribute('aria-valuenow', done);
    text.textContent = done + ' de ' + total + ' itens';
    if(done === total){ doneMsg.classList.add('show'); }
    else { doneMsg.classList.remove('show'); }
  }
  items.forEach(function(item){
    item.addEventListener('click', function(){
      var done = item.classList.toggle('done');
      item.setAttribute('aria-pressed', done ? 'true' : 'false');
      update();
    });
  });
  update();
})();
