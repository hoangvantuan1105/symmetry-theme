const VARIANTS = {
  solid: 'btn-solid theme-inverse cta--dark',
  outline: 'btn-outline theme-inverse cta--outline',
  light: 'btn-solid theme-inverse color-scheme-dark cta--light',
};

export function ctaButton({ text = '', href = '#', variant = 'outline' } = {}) {
  const variantClass = VARIANTS[variant] || VARIANTS.outline;
  return `<a href="${href}" class="btn cta ${variantClass}">${text}</a>`;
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
