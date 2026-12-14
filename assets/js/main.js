// link-footer-mobile-only

document.querySelectorAll('.link-footer-mobile-only').forEach((item) => {
    item.addEventListener('click', (e) => {
        if (e.target.closest('.footer-links a')) return;

        const isOpen = item.classList.toggle('is-open');

        const icon = item.querySelector('i');

        if (icon) {
            icon.classList.toggle('fa-plus', !isOpen);
            icon.classList.toggle('fa-minus', isOpen);
        }
    })
});


// link-footer-mobile-only



// hover more product

document.querySelectorAll('.product-swatches').forEach((warp) => {
    const more = warp.querySelector('.swatch-more');
    if (!more) return;

    more.addEventListener('mouseenter', () => {
        warp.classList.add('is-expanded');
    });
    warp.addEventListener('mouseleave', () => {
        warp.classList.remove('is-expanded');
    })
})


// hover more product


