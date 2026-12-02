
class AnnouncementBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
     <div class="container-fluid d-flex align-items-center justify-content-between announcement-bar-inner bg-dark text-white py-2">
         <div class="announcement-bar-left">
             <ul class="d-flex list-unstyled m-0 p-0 gap-2">
               <li>
                  <a href="#" class="annoucement-bar-social-link">
                  <svg aria-hidden="true" class="icon icon-facebook" width="16" height="16" viewBox="2 2 16 16" focusable="false" role="presentation"><path fill="currentColor" d="M18 10.049C18 5.603 14.419 2 10 2c-4.419 0-8 3.603-8 8.049C2 14.067 4.925 17.396 8.75 18v-5.624H6.719v-2.328h2.03V8.275c0-2.017 1.195-3.132 3.023-3.132.874 0 1.79.158 1.79.158v1.98h-1.009c-.994 0-1.303.621-1.303 1.258v1.51h2.219l-.355 2.326H11.25V18c3.825-.604 6.75-3.933 6.75-7.951Z"></path></svg>
                  </a>
               </li>
               <li>
                <a href="#" class="annoucement-bar-social-link">
               <svg class="icon" width="16" height="16" viewBox="0 0 48 34" aria-hidden="true" focusable="false" role="presentation"><path d="m19.044 23.27-.001-13.582 12.968 6.814-12.967 6.768ZM47.52 7.334s-.47-3.33-1.908-4.798C43.787.61 41.74.601 40.803.49 34.086 0 24.01 0 24.01 0h-.02S13.914 0 7.197.49C6.258.6 4.213.61 2.387 2.535.947 4.003.48 7.334.48 7.334S0 11.247 0 15.158v3.668c0 3.912.48 7.823.48 7.823s.468 3.331 1.906 4.798c1.827 1.926 4.226 1.866 5.294 2.067C11.52 33.885 24 34 24 34s10.086-.015 16.803-.505c.938-.113 2.984-.122 4.809-2.048 1.439-1.467 1.908-4.798 1.908-4.798s.48-3.91.48-7.823v-3.668c0-3.911-.48-7.824-.48-7.824Z" fill="currentColor" fill-rule="evenodd"></path></svg>
                  </a>
               </li>
               <li>
                <a href="#" class="annoucement-bar-social-link">
                <svg class="icon" width="16" height="16" viewBox="0 0 48 48" aria-hidden="true" focusable="false" role="presentation"><path d="M24 0c-6.518 0-7.335.028-9.895.144-2.555.117-4.3.523-5.826 1.116-1.578.613-2.917 1.434-4.25 2.768C2.693 5.362 1.872 6.701 1.26 8.28.667 9.806.26 11.55.144 14.105.028 16.665 0 17.482 0 24s.028 7.335.144 9.895c.117 2.555.523 4.3 1.116 5.826.613 1.578 1.434 2.917 2.768 4.25 1.334 1.335 2.673 2.156 4.251 2.77 1.527.592 3.271.998 5.826 1.115 2.56.116 3.377.144 9.895.144s7.335-.028 9.895-.144c2.555-.117 4.3-.523 5.826-1.116 1.578-.613 2.917-1.434 4.25-2.768 1.335-1.334 2.156-2.673 2.77-4.251.592-1.527.998-3.271 1.115-5.826.116-2.56.144-3.377.144-9.895s-.028-7.335-.144-9.895c-.117-2.555-.523-4.3-1.116-5.826-.613-1.578-1.434-2.917-2.768-4.25-1.334-1.335-2.673-2.156-4.251-2.769-1.527-.593-3.271-1-5.826-1.116C31.335.028 30.518 0 24 0Zm0 4.324c6.408 0 7.167.025 9.698.14 2.34.107 3.61.498 4.457.827 1.12.435 1.92.955 2.759 1.795.84.84 1.36 1.64 1.795 2.76.33.845.72 2.116.827 4.456.115 2.53.14 3.29.14 9.698s-.025 7.167-.14 9.698c-.107 2.34-.498 3.61-.827 4.457-.435 1.12-.955 1.92-1.795 2.759-.84.84-1.64 1.36-2.76 1.795-.845.33-2.116.72-4.456.827-2.53.115-3.29.14-9.698.14-6.409 0-7.168-.025-9.698-.14-2.34-.107-3.61-.498-4.457-.827-1.12-.435-1.92-.955-2.759-1.795-.84-.84-1.36-1.64-1.795-2.76-.33-.845-.72-2.116-.827-4.456-.115-2.53-.14-3.29-.14-9.698s.025-7.167.14-9.698c.107-2.34.498-3.61.827-4.457.435-1.12.955-1.92 1.795-2.759.84-.84 1.64-1.36 2.76-1.795.845-.33 2.116-.72 4.456-.827 2.53-.115 3.29-.14 9.698-.14Zm0 7.352c-6.807 0-12.324 5.517-12.324 12.324 0 6.807 5.517 12.324 12.324 12.324 6.807 0 12.324-5.517 12.324-12.324 0-6.807-5.517-12.324-12.324-12.324ZM24 32a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm15.691-20.811a2.88 2.88 0 1 1-5.76 0 2.88 2.88 0 0 1 5.76 0Z" fill="currentColor" fill-rule="evenodd"></path></svg>
                  </a>
               </li>

             </ul>
         </div> 
        <div class="announcement-bar-middle">
          <div class="announcement-slider  text-white">
  <div class="announcement-item is-active">
    <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap">
      <span>Up to 50% off.</span>
      <a href="#" title="Shop Now" class="text-white text-decoration-underline">
        Shop Now
      </a>
      <countdown-timer end-date="2026-12-03T16:31:00+07:00"></countdown-timer>
    </div>
  </div>

  <div class="announcement-item">
    <span>Our favorite bomber jacket is back</span>
  </div>

  <div class="announcement-item">
    <span>Free shipping on all orders over $150</span>
  </div>
</div>
        </div>
        <div class="announcement-bar-right">
           <div class="header-localization">
  <details class="loc-dropdown">
    <summary class="loc-dropdown__trigger">
      <span class="loc-dropdown__current">United States (USD $)</span>
      <svg
        class="loc-dropdown__chevron"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true"
      >
        <path d="m6 15 6-6 6 6"></path>
      </svg>
    </summary>

    <ul class="loc-dropdown__menu" role="listbox">
      <li class="loc-dropdown__item">
        <a href="?country=AU" class="loc-dropdown__link">
          <span>Australia</span>
          <span class="loc-dropdown__currency">(AUD $)</span>
        </a>
      </li>
      <li class="loc-dropdown__item is-active">
        <a href="?country=AT" class="loc-dropdown__link">
          <span>Austria</span>
          <span class="loc-dropdown__currency">(EUR €)</span>
        </a>
      </li>
      <li class="loc-dropdown__item">
        <a href="?country=BE" class="loc-dropdown__link">
          <span>Belgium</span>
          <span class="loc-dropdown__currency">(EUR €)</span>
        </a>
      </li>
      <li class="loc-dropdown__item">
        <a href="?country=CA" class="loc-dropdown__link">
          <span>Canada</span>
          <span class="loc-dropdown__currency">(CAD $)</span>
        </a>
      </li>
      <li class="loc-dropdown__item">
        <a href="?country=CZ" class="loc-dropdown__link">
          <span>Czechia</span>
          <span class="loc-dropdown__currency">(CZK Kč)</span>
        </a>
      </li>
      <li class="loc-dropdown__item">
        <a href="?country=DK" class="loc-dropdown__link">
          <span>Denmark</span>
          <span class="loc-dropdown__currency">(DKK kr.)</span>
        </a>
      </li>
      <li class="loc-dropdown__item">
        <a href="?country=FI" class="loc-dropdown__link">
          <span>Finland</span>
          <span class="loc-dropdown__currency">(EUR €)</span>
        </a>
      </li>
    </ul>
  </details>
</div>
        </div>

     </div>
      
   `

    // Đồng bộ chiều cao bar vào biến CSS để site-header dính ngay bên dưới
    const setHeight = () =>
      document.documentElement.style.setProperty('--announcement-h', `${this.offsetHeight}px`);
    setHeight();
    this.resizeObserver = new ResizeObserver(setHeight);
    this.resizeObserver.observe(this);
  }

  disconnectedCallback() {
    this.resizeObserver?.disconnect();
    document.documentElement.style.setProperty('--announcement-h', '0px');
  }

}
customElements.define('announcement-bar', AnnouncementBar);

// fade up effect

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".announcement-slider");
  if (!slider) return;

  const items = Array.from(slider.querySelectorAll(".announcement-item"));
  if (items.length <= 1) return;

  let currentIndex = items.findIndex((el) => el.classList.contains("is-active"));
  if (currentIndex === -1) currentIndex = 0;

  const showSlide = (nextIndex) => {
    currentIndex = (nextIndex + items.length) % items.length;

    items.forEach((item, idx) => {
      const active = idx === currentIndex;
      item.classList.toggle("is-active", active);

      if (active) {
        item.style.animation = "none";
        item.offsetHeight;
        item.style.animation = "";
      }
    });
  };

  setInterval(() => {
    showSlide(currentIndex + 1);
  }, 4000);
});