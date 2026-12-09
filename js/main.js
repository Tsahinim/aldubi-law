(function(){
  var t=document.querySelector('.menu-toggle'),n=document.querySelector('.nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}

  var ab=document.querySelector('.a11y-btn'),ap=document.querySelector('.a11y-panel');
  if(ab&&ap){
    ab.addEventListener('click',function(){var o=ap.classList.toggle('open');ab.setAttribute('aria-expanded',o?'true':'false');});
    var size=100;
    ap.addEventListener('click',function(e){
      var a=e.target.getAttribute('data-a');if(!a)return;
      if(a==='plus'&&size<140){size+=10;}
      if(a==='minus'&&size>90){size-=10;}
      if(a==='plus'||a==='minus'){document.documentElement.style.fontSize=size+'%';document.body.style.fontSize=(18*size/100)+'px';}
      if(a==='contrast'){document.body.classList.toggle('a11y-contrast');}
      if(a==='links'){document.body.classList.toggle('a11y-links');}
      if(a==='reset'){size=100;document.documentElement.style.fontSize='';document.body.style.fontSize='';document.body.classList.remove('a11y-contrast','a11y-links');}
    });
  }

  // Demo site: the form never sends anything anywhere (no backend, no third-party service).
  document.querySelectorAll('form.form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var m=f.querySelector('.form-msg');
      if(m){m.style.display='block';m.focus();}
    });
  });
})();
