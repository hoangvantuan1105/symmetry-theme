class ProductSlide extends HTMLElement {
  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;

    this.imgList = this.querySelector('.image-list');
    this.images = Array.from(this.querySelectorAll('.product-img-link img'));
    this.swatches = Array.from(this.querySelectorAll('.swatch-item'));
    this.currentIndex = 0;

    this.querySelector('.img-nav-prev')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.stepImage(-1);
    });

    this.querySelector('.img-nav-next')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.stepImage(1);
    });

    this.swatches.forEach((swatch) => {
      swatch.addEventListener('click', (e) => {
        e.preventDefault();
        this.selectSwatch(swatch);
      });
    });
  }

  stepImage(direction) {
    if (!this.imgList || this.images.length < 2) return;

    if (!this.imgList.classList.contains('is-sliding') && this.imgList.matches(':hover')) {
      this.currentIndex = 1;
    }

    this.currentIndex = (this.currentIndex + direction + this.images.length) % this.images.length;
    this.images.forEach((img, index) => {
      img.classList.toggle('is-active', index === this.currentIndex);
    });
    this.imgList.classList.add('is-sliding');
  }

  selectSwatch(activeSwatch) {
    this.swatches.forEach((btn) => btn.classList.remove('is-active'));
    activeSwatch.classList.add('is-active');

    const newSrc = activeSwatch.dataset.img;

    if (newSrc && this.images[0] && this.imgList) {
      this.images[0].src = newSrc;
      if (activeSwatch.dataset.imgSecondary && this.images[1]) {
        this.images[1].src = activeSwatch.dataset.imgSecondary;
      }
      this.currentIndex = 0;
      this.imgList.classList.remove('is-sliding');
      this.images.forEach((img) => img.classList.remove('is-active'));
    }
  }
}


  customElements.define('product-card-slide', ProductSlide);
