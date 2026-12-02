class CountdownTimer extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <span class="announcement-countdown-timer d-inline-flex align-items-center gap-1 rounded-1 ms-2">
        <span class="countdown-timer-value fw-medium js-h">00</span>
        <span class="countdown-timer-item">H</span>
        <span class="countdown-timer-value fw-medium js-m">00</span>
        <span class="countdown-timer-item">M</span>
        <span class="countdown-timer-value fw-medium js-s">00</span>
        <span class="countdown-timer-item">S</span>
      </span>
    `;

    this.hEl = this.querySelector(".js-h");
    this.mEl = this.querySelector(".js-m");
    this.sEl = this.querySelector(".js-s");

    const endAttr = this.getAttribute("end-date");
    const parsed = endAttr ? Date.parse(endAttr) : NaN;
    const duration = Number(this.getAttribute("duration")) || 3600;
    this.endTime = Number.isNaN(parsed) ? Date.now() + duration * 1000 : parsed;

    this.timerId = setInterval(() => this.tick(), 1000);
    this.tick();
  }

  disconnectedCallback() {
    clearInterval(this.timerId);
  }

  pad(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  tick() {
    const diffMs = Math.max(0, this.endTime - Date.now());
    const totalSec = Math.floor(diffMs / 1000);

    this.hEl.textContent = this.pad(Math.floor(totalSec / 3600));
    this.mEl.textContent = this.pad(Math.floor((totalSec % 3600) / 60));
    this.sEl.textContent = this.pad(totalSec % 60);

    if (diffMs <= 0) {
      clearInterval(this.timerId);
    }
  }
}

customElements.define("countdown-timer", CountdownTimer);