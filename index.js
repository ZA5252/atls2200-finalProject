const form = document.querySelector('.phone-panel');
const digits = document.querySelectorAll('.digit');

//box digit changer thing
digits.forEach((box) => {
    let startTime = null;

    //click down
    box.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        box.setPointerCapture(event.pointerId);
        startTime = performance.now();
    });

    //click release
    box.addEventListener('pointerup', (event) => {
        if (startTime === null) return;
        const seconds = (performance.now() - startTime) / 1000;
        startTime = null;
        box.releasePointerCapture(event.pointerId);

        box.value = Math.min(Math.round(seconds), 9);
    });
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.location.href = 'index.html';
});