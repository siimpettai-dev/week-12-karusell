const images = [
    'images (4).jpg',
    'images 5.jpg',
    'images 6.jpg',
    'images7.jpg'
];

const targetImage = document.getElementById('cv-foto');
let i = 1;

if (targetImage) {
    targetImage.addEventListener('click', () => {
        targetImage.style.opacity = '0';

        setTimeout(() => {
            targetImage.src = 'images/' + images[i];
            i++;

            if (i >= images.length) {
                i = 0;
            }

            targetImage.style.opacity = '1';
        }, 200);
    });
}