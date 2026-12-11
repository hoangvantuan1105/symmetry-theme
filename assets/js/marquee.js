class infiniteMarquee extends HTMLElement {
    connectedCallback() {
        this.speed = Number(this.getAttribute('speed')) || 50;
        this.isReverse = this.hasAttribute('reverse');
        this.pauseOnHover = this.hasAttribute('pause-on-hover');
        this.isPaused = false;
        this.pos = 0;

        const items = Array.from(this.children);
        if (!items.length) return;
        this.track = document.createElement('div');
        this.track.style.display = 'flex';
        this.track.style.width = 'max-content';
        this.style.willChange = 'transform';

        const group1 = document.createElement('div');
        group1.style.display = 'flex';
        group1.style.flexShrink = '0';
        items.forEach(item => group1.appendChild(item));

        const group2 = group1.cloneNode(true);

        this.track.append(group1, group2);
        this.appendChild(this.track);
        this.style.display = 'block';
        this.style.overflow = 'hidden';

        if (this.pauseOnHover) {
            this.addEventListener('mouseenter', () => (this.isPaused = true));
            this.addEventListener('mouseleave', () => (this.isPaused = false))
        }

        this.lastTime = performance.now();
        this.animate = this.animate.bind(this);
        this.rafId = requestAnimationFrame(this.animate);

    }
    animate(now) {
        const deltaTime = (now - this.lastTime) / 1000;
        this.lastTime = now;

        if (!this.isPaused) {
            const halfWidth = this.track.scrollWidth / 2;

            if (halfWidth > 0) {
                this.pos += (this.isReverse ? -1 : 1) * this.speed * deltaTime;
                if (this.pos >= halfWidth) this.pos -= halfWidth;
                if (this.pos < 0) this.pos += halfWidth;
                this.track.style.transform = `translate3d(${-this.pos}px,0,0)`;
            }
        }
        this.rafId = requestAnimationFrame(this.animate);
    }
    disconnecteCallback() {
        cancelAnimationFrame(this.rafId);

    }
}

customElements.define('infinite-marquee', infiniteMarquee);