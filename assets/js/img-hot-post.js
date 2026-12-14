class ImageHotspot extends HTMLElement {
    constructor() {
        super();
        this.btn = this.querySelector('.action-hot-post');
        this.handleToggle = this.handleToggle.bind(this);
        this.handleOutsideClick = this.handleOutsideClick.bind(this);
        this.handleKeydown = this.handleKeydown.bind(this);
    }

    connectedCallback() {
        if (!this.btn) return;
        this.btn.addEventListener('click', this.handleToggle);
        document.addEventListener('click', this.handleOutsideClick);
        document.addEventListener('keydown', this.handleKeydown);
    }

    disconnectedCallback() {
        if (!this.btn) return;
        this.btn.removeEventListener('click', this.handleToggle);
        document.removeEventListener('click', this.handleOutsideClick);
        document.removeEventListener('keydown', this.handleKeydown);
    }

    handleToggle(e) {
        e.stopPropagation();
        const isOpen = this.classList.contains('is-open');

        document.querySelectorAll('image-hotspot.is-open').forEach((item) => {
            if (item !== this) item.close();
        });

        isOpen ? this.close() : this.open();
    }

    handleOutsideClick(e) {
        if (!this.contains(e.target) && this.classList.contains('is-open')) {
            this.close();
        }
    }

    handleKeydown(e) {
        if (e.key === 'Escape' && this.classList.contains('is-open')) {
            this.close();
        }
    }

    open() {
        this.classList.add('is-open');
        this.btn.setAttribute('aria-expanded', 'true');
    }

    close() {
        this.classList.remove('is-open');
        this.btn.setAttribute('aria-expanded', 'false');
    }
}

customElements.define('image-hotspot', ImageHotspot);