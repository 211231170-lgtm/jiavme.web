const b=document.querySelector('.menu-btn'),n=document.getElementById('menu');
b.addEventListener('click',()=>{const o=n.classList.toggle('buka-menu');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')});
