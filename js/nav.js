/* Chapter-to-topic mapping */
var CHAPTERS = {
  1:['01','02','03','04','05','06'],
  2:['07','08','09','10','11'],
  3:['12','13','14','15'],
  4:['16','17','18'],
  5:['19','20','21','22'],
  6:['23','24','25','26']
};

/* Safe localStorage wrappers (private browsing may throw) */
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }

/* Toggle reveal/hide answer */
function tog(btn){
  var box=btn.nextElementSibling;
  if(box.classList.contains('on')){
    box.classList.remove('on');
    btn.textContent='\u25B7 Reveal Answer';
    btn.setAttribute('aria-expanded','false');
  } else {
    box.classList.add('on');
    btn.textContent='\u25BC Hide Answer';
    btn.setAttribute('aria-expanded','true');
  }
}

/* Save problem checkboxes and auto-compute topic completion */
function up(){
  var checks=document.querySelectorAll('input[type="checkbox"][id^="p"]');
  var total=checks.length, done=0;
  checks.forEach(function(cb){
    lsSet(cb.id, cb.checked?'1':'0');
    if(cb.checked) done++;
  });
  var topic=document.body.dataset.topic;
  if(topic){
    lsSet('c'+topic.slice(1),(total>0&&done===total)?'1':'0');
  }
  updateSidebarProgress();
}

/* Restore checkbox state from localStorage on page load */
function restoreCheckboxes(){
  var checks=document.querySelectorAll('input[type="checkbox"][id^="p"]');
  var total=checks.length, done=0;
  checks.forEach(function(cb){
    if(lsGet(cb.id)==='1') cb.checked=true;
    if(cb.checked) done++;
  });
  var topic=document.body.dataset.topic;
  if(topic){
    lsSet('c'+topic.slice(1),(total>0&&done===total)?'1':'0');
  }
  updateSidebarProgress();
}

/* Update sidebar checkmarks, chapter counters, landing card states, and progress bar */
function updateSidebarProgress(){
  /* Topic checkmarks in sidebar */
  document.querySelectorAll('.ni').forEach(function(link){
    var href=link.getAttribute('href');
    if(!href) return;
    var m=href.match(/t(\d+)\.html/);
    if(m){
      if(lsGet('c'+m[1])==='1') link.classList.add('done');
      else link.classList.remove('done');
    }
  });

  /* Chapter counters in sidebar */
  var phls=document.querySelectorAll('.phl');
  for(var ch=1;ch<=6;ch++){
    var topics=CHAPTERS[ch];
    var done=topics.filter(function(t){return lsGet('c'+t)==='1';}).length;
    var el=phls[ch-1];
    if(!el) continue;
    var counter=el.querySelector('.ch-count');
    if(!counter){
      counter=document.createElement('span');
      counter.className='ch-count';
      el.appendChild(counter);
    }
    counter.textContent=done+'/'+topics.length;
  }

  /* Landing page card completion indicators */
  document.querySelectorAll('.card').forEach(function(card){
    var href=card.getAttribute('href');
    if(!href) return;
    var tm=href.match(/t(\d+)\.html/);
    if(tm){
      if(lsGet('c'+tm[1])==='1') card.classList.add('card-done');
      else card.classList.remove('card-done');
    }
  });

  /* Overall progress bar */
  var totalDone=0;
  for(var i=1;i<=26;i++){
    var key='c'+(i<10?'0'+i:''+i);
    if(lsGet(key)==='1') totalDone++;
  }
  var pf=document.getElementById('pf');
  var pc=document.getElementById('pc');
  var sptr=document.querySelector('.sptr');
  if(pf) pf.style.width=(totalDone/26*100)+'%';
  if(pc) pc.textContent=totalDone+' / 26';
  if(sptr) sptr.setAttribute('aria-valuenow',totalDone);
}

/* Active sidebar highlighting */
function initActiveNav(){
  var topic=document.body.dataset.topic;
  var chapter=document.body.dataset.chapter;
  if(topic){
    var link=document.querySelector('.ni[href="'+topic+'.html"]');
    if(link) link.classList.add('active');
  }
  if(chapter){
    var phls=document.querySelectorAll('.phl');
    var idx=parseInt(chapter)-1;
    if(phls[idx]) phls[idx].classList.add('active-phase');
  }
}

/* Background panel open/close persistence + MathJax re-render */
function initBackgroundPanels(){
  document.querySelectorAll('.bg-panel').forEach(function(d){
    var key='bg-'+d.id;
    if(lsGet(key)==='1') d.open=true;
    d.addEventListener('toggle',function(){
      lsSet(key,d.open?'1':'0');
      if(d.open && window.MathJax && MathJax.typesetPromise){
        MathJax.typesetPromise([d]);
      }
    });
  });
}

/* Smooth scroll for local anchor links */
function initSmoothScroll(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var target=document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth'});
      }
    });
  });
}

/* Collapsible sidebar */
function toggleSidebar(){
  document.body.classList.toggle('sb-collapsed');
  lsSet('sb-collapsed',document.body.classList.contains('sb-collapsed')?'1':'0');
}

/* Initialize on DOM ready */
document.addEventListener('DOMContentLoaded',function(){
  if(lsGet('sb-collapsed')==='1') document.body.classList.add('sb-collapsed');
  restoreCheckboxes();
  initActiveNav();
  initBackgroundPanels();
  initSmoothScroll();
});
