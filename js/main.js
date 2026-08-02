(function(){
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var mini = document.getElementById('minihead');

  function onScroll(){
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;

    mini.classList.toggle('show', y > vh * 0.85);

    if(!reduced){
      var heroBg = document.getElementById('heroBg');
      if(heroBg) heroBg.style.transform = 'translateY(' + (y * 0.18) + 'px)';

      document.querySelectorAll('.photo-plate').forEach(function(plate){
        var rect = plate.getBoundingClientRect();
        var bg = plate.querySelector('.bg');
        if(!bg) return;
        var offset = rect.top * 0.12;
        bg.style.transform = 'translateY(' + offset + 'px)';
      });
    }
    requestTick = false;
  }

  var requestTick = false;
  window.addEventListener('scroll', function(){
    if(!requestTick){ requestTick = true; requestAnimationFrame(onScroll); }
  }, {passive:true});
  onScroll();

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('in'); });
  }, {threshold:0.18});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  function initSlideshow(container, intervalMs){
    if(!container || reduced) return;
    var slides = container.querySelectorAll('.slide');
    if(slides.length < 2) return;
    var i = 0;
    setInterval(function(){
      slides[i].classList.remove('active');
      i = (i + 1) % slides.length;
      slides[i].classList.add('active');
    }, intervalMs);
  }
  initSlideshow(document.getElementById('handwerkBg'), 5000);
  initSlideshow(document.getElementById('herkunftBg'), 5000);
  initSlideshow(document.getElementById('heroQuotes'), 4500);

  function initHeroVideoCrossfade(){
    var vids = [document.getElementById('heroVid1'), document.getElementById('heroVid3'), document.getElementById('heroVid2')];
    if(!vids[0] || !vids[1] || !vids[2] || reduced) return;
    var i = 0;

    function playCurrent(){
      var v = vids[i];
      v.currentTime = 0;
      var p = v.play();
      if(p && p.catch) p.catch(function(){});
    }

    function advance(){
      var next = (i + 1) % vids.length;
      vids[next].currentTime = 0;
      var p = vids[next].play();
      if(p && p.catch) p.catch(function(){});
      vids[next].classList.add('active');
      vids[i].classList.remove('active');
      i = next;
    }

    vids.forEach(function(v){ v.addEventListener('ended', advance); });
    playCurrent();
  }
  initHeroVideoCrossfade();
})();
