// One window, three states of it.
var shots = document.querySelectorAll('.show [data-shot]');
var picks = document.querySelectorAll('.show .filters button');
for (var i = 0; i < picks.length; i++) {
  picks[i].addEventListener('click', function (e) {
    var want = e.currentTarget.dataset.shot;
    for (var j = 0; j < picks.length; j++)
      picks[j].setAttribute('aria-pressed', picks[j].dataset.shot === want);
    for (var k = 0; k < shots.length; k++)
      if (shots[k].tagName !== 'BUTTON') shots[k].classList.toggle('on', shots[k].dataset.shot === want);
  });
}
