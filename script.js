const btn = document.querySelector('.container button')
const popupMenu = document.querySelector('.popup-menu')
const crossIcon = document.querySelector('.popup-menu span')

btn.addEventListener('click', () => {
    popupMenu.classList.add('open')
})

crossIcon.addEventListener('click', () => {
    popupMenu.classList.remove('open')
})