class InfiniteMarquee extends HTMLElement {
  connectedCallback() {
    if (this._initialized) return;

    this.track = this.querySelector('[data-marquee-track]');
    this.sourceGroup = this.track?.querySelector('[data-marquee-group]');
    if (!this.track || !this.sourceGroup) return;

    this.speed = Number(this.getAttribute('speed')) || 50;
    this.isReverse = this.hasAttribute('reverse');
    this.isPaused = false;
    this.pos = 0;
    this.loopWidth = 0;

    this.sourceGroup.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));

    if (this.track.querySelectorAll(':scope > [data-marquee-group]').length < 2) {
      this.track.appendChild(this._cloneGroup());
    }

    if (this.hasAttribute('pause-on-hover')) {
      this.addEventListener('mouseenter', () => (this.isPaused = true));
      this.addEventListener('mouseleave', () => (this.isPaused = false));
    }

    this._initialized = true;
    this._updateSize();

    this.ro = new ResizeObserver(() => this._updateSize());
    this.ro.observe(this);
    this.ro.observe(this.sourceGroup);

    this.lastTime = null;
    this._animate = this._animate.bind(this);
    this.rafId = requestAnimationFrame(this._animate);
  }

  _updateSize() {
    const containerWidth = this.clientWidth;
    const groups = this.track.querySelectorAll(':scope > [data-marquee-group]');
    if (containerWidth <= 0 || groups.length < 2) return;

    const shift = groups[1].getBoundingClientRect().left - groups[0].getBoundingClientRect().left;
    if (shift <= 0) return;

    const needed = Math.min(20, Math.max(2, Math.ceil(containerWidth / shift) + 1));
    for (let i = groups.length; i < needed; i++) {
      this.track.appendChild(this._cloneGroup());
    }

    this.loopWidth = shift;
  }

  _cloneGroup() {
    const clone = this.sourceGroup.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    clone.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
    clone.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
    return clone;
  }

  _animate(now) {
    if (this.lastTime === null) this.lastTime = now;
    const dt = Math.min(Math.max((now - this.lastTime) / 1000, 0), 0.05);
    this.lastTime = now;

    if (!this.isPaused && this.loopWidth > 0) {
      const dir = this.isReverse ? -1 : 1;
      this.pos = ((this.pos + dir * this.speed * dt) % this.loopWidth + this.loopWidth) % this.loopWidth;
      this.track.style.transform = `translate3d(${-this.pos}px, 0, 0)`;
    }
    this.rafId = requestAnimationFrame(this._animate);
  }

  disconnectedCallback() {
    cancelAnimationFrame(this.rafId);
    this.ro?.disconnect();
  }
}

  customElements.define('infinite-marquee', InfiniteMarquee);
