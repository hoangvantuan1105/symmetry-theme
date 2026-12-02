

class HeroVideo extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.render();
    this.watchVisibility();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  render() {

    const content = document.createElement('div');
    content.className = 'hv-content';
    content.append(...this.childNodes);  

    const video = document.createElement('video');
    video.className = 'hv-video';
    video.src = this.getAttribute('src') || '';
    if (this.hasAttribute('poster')) video.poster = this.getAttribute('poster');
    video.muted = true;       
    video.loop = true;
    video.playsInline = true;   
    video.preload = 'metadata';
    video.setAttribute('aria-hidden', 'true');


    const overlay = document.createElement('div');
    overlay.className = 'hv-overlay';


    this.append(video, overlay, content);
    this.video = video;
  }

  watchVisibility() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;    

    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.video.play().catch(() => {});   
      } else {
        this.video.pause();
      }
    }, { threshold: 0.1 });

    this.observer.observe(this);
  }
}

if (!customElements.get('hero-video')) customElements.define('hero-video', HeroVideo);
