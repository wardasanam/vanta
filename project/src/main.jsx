import './style.css';

const context = document.createElement('canvas').getContext('webgl2', {antialias:true,powerPreference:'high-performance'});
if (context) {
  context.getExtension('WEBGL_lose_context')?.loseContext();
  import('./studio.jsx');
} else {
  const views = ['Sneaker wall','Search','RIFT 08','Shopping bag'];
  const root = document.getElementById('root');
  root.innerHTML = `<main class="preview">
    <header><h1>VANTA</h1><a href="https://github.com/wardasanam/vanta">GitHub ↗</a></header>
    <p>Showroom preview · Enable WebGL 2 to explore the interactive store.</p>
    <nav aria-label="Screenshot gallery"></nav>
    <img alt="Sneaker wall">
  </main>`;
  const image = root.querySelector('img');
  const nav = root.querySelector('nav');
  views.forEach((name,i)=>{
    const button=document.createElement('button');
    button.textContent=name;
    button.onclick=()=>{
      image.src='./vanta'+(i?'-'+(i+1):'')+'.jpg';
      image.alt='VANTA screenshot — '+name;
      for(const item of nav.children)item.setAttribute('aria-pressed',String(item===button));
    };
    nav.append(button);
  });
  nav.firstChild.click();
}
