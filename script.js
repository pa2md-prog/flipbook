
if('serviceWorker' in navigator){navigator.serviceWorker.register('./service-worker.js').catch(()=>{});}
const PAGES = ["assets/pages/page-001.jpg", "assets/pages/page-002.jpg", "assets/pages/page-003.jpg", "assets/pages/page-004.jpg", "assets/pages/page-005.jpg", "assets/pages/page-006.jpg", "assets/pages/page-007.jpg", "assets/pages/page-008.jpg", "assets/pages/page-009.jpg", "assets/pages/page-010.jpg", "assets/pages/page-011.jpg", "assets/pages/page-012.jpg", "assets/pages/page-013.jpg", "assets/pages/page-014.jpg", "assets/pages/page-015.jpg", "assets/pages/page-016.jpg", "assets/pages/page-017.jpg", "assets/pages/page-018.jpg", "assets/pages/page-019.jpg", "assets/pages/page-020.jpg", "assets/pages/page-021.jpg"];
let current = 0;
document.addEventListener('DOMContentLoaded',function(){
  const book = document.querySelector('.book');
  const indicator = document.getElementById('indicator');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const pager = document.getElementById('pager');
  function render(){
    book.innerHTML = '<div class="page-wrap"><div class="page"><img src="'+PAGES[current]+'" alt="Page"></div></div><div class="flipper" aria-hidden="true"><div class="face front"></div><div class="face back"></div><div class="shadow"></div></div>';
    indicator.textContent = (current+1) + ' / ' + PAGES.length;
    pager.max = PAGES.length; pager.value = current+1;
  }
  function flipForward(){
    if(current >= PAGES.length-1) return;
    const flipper = document.querySelector('.flipper');
    const front = flipper.querySelector('.front');
    const back = flipper.querySelector('.back');
    const shadow = flipper.querySelector('.shadow');
    front.innerHTML = '<img src="'+PAGES[current]+'" style="width:100%;height:100%;object-fit:cover">';
    back.innerHTML = '<img src="'+PAGES[current+1]+'" style="width:100%;height:100%;object-fit:cover">';
    flipper.classList.add('turning');
    flipper.style.transformOrigin = 'left center';
    requestAnimationFrame(function(){ flipper.style.transform = 'rotateY(-180deg)'; shadow.style.opacity = '0.6'; });
    setTimeout(function(){ current++; render(); },720);
  }
  function flipBackward(){
    if(current <= 0) return;
    const flipper = document.querySelector('.flipper');
    const front = flipper.querySelector('.front');
    const back = flipper.querySelector('.back');
    const shadow = flipper.querySelector('.shadow');
    front.innerHTML = '<img src="'+PAGES[current]+'" style="width:100%;height:100%;object-fit:cover">';
    back.innerHTML = '<img src="'+PAGES[current-1]+'" style="width:100%;height:100%;object-fit:cover">';
    flipper.classList.add('turning');
    flipper.style.transformOrigin = 'right center';
    flipper.style.transform = 'rotateY(-180deg)';
    requestAnimationFrame(function(){ flipper.style.transform = 'rotateY(0deg)'; shadow.style.opacity = '0.6'; });
    setTimeout(function(){ current--; render(); },720);
  }
  prev.addEventListener('click',function(){ flipBackward(); });
  next.addEventListener('click',function(){ flipForward(); });
  pager.addEventListener('input',function(e){ const v = +e.target.value - 1; current = v; render(); });
  // swipe support
  var sx = null;
  book.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, false);
  book.addEventListener('touchend', function(e){ if(sx===null) return; var dx = e.changedTouches[0].clientX - sx; if(dx < -40) flipForward(); if(dx > 40) flipBackward(); sx = null; }, false);
  // side click navigation
  book.addEventListener('click', function(e){
    const rect = book.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if(x < rect.width/2){ flipBackward(); } else { flipForward(); }
  });
  render();
});
