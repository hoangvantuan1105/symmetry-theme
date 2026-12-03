const VARIANTS = {
  solid: 'btn-dark',
  outline: 'btn-outline-dark',
  light: 'btn-light',
};

export function ctaButton({ text = '', href = '#', variant = 'outline' } = {}) {
  const variantClass = VARIANTS[variant] || VARIANTS.outline;
  return `<a href="${href}" class="btn rounded-1 px-4 py-2 ${variantClass}">${text}</a>`;
}

class CtaButton extends HTMLElement {
  connectedCallback() {
    if (this.rendered) return;
    this.rendered = true;
    this.innerHTML = ctaButton({
      text: this.textContent.trim(),
      href: this.getAttribute('href') || '#',
      variant: this.getAttribute('variant') || 'outline',
    });
  }
}

if (!customElements.get('cta-button')) customElements.define('cta-button', CtaButton);
