
// Subtle attention pulse for callbar on mobile
setTimeout(()=>{
  if (window.matchMedia('(max-width:760px)').matches) {
    const bar=document.querySelector('.callbar');
    if(bar){ bar.style.boxShadow='0 -8px 30px rgba(0,0,0,.25)'; }
  }
}, 2000);
