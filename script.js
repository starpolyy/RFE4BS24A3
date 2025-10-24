document.querySelectorAll('.image').forEach(image => {
    image.addEventListener('click', () => {
        const clickedColor = 'rgb(106, 90, 205)'; // lilás escuro
        const defaultColor = 'rgb(220, 214, 247)'; // lilás claro

        // Pega a cor atual computada
        const currentColor = getComputedStyle(image).backgroundColor;

        if (currentColor === clickedColor) {
            image.style.backgroundColor = defaultColor;
        } else {
            image.style.backgroundColor = clickedColor;
        }
    });
});
