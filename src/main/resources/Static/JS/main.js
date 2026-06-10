const toTopEl = document.querySelector('#to-top');

toTopEl.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const scrollFill = document.querySelector('.scroll-fill');

window.addEventListener('scroll', () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const percent = (scrollTop / documentHeight) * 100;

    scrollFill.style.width = `${percent}%`;

});