
let darkmode = localStorage.getItem('darkmode')

const darkModeToggle = document.getElementById('dark-mode-toggle')

const enableDarkmode = () => {
  document.body.classList.add('darkmode')
  localStorage.setItem('darkmode', 'active')
}

const disableDarkmode = () => {
  document.body.classList.remove('darkmode')
  localStorage.removeItem('darkmode', null)
}

if(darkmode === 'active') {
  enableDarkmode();
}

darkModeToggle.addEventListener('click', () => {
  darkmode = localStorage.getItem('darkmode');
  darkmode !== 'active' ? enableDarkmode() : disableDarkmode();
})