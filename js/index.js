// Write custom JavaScript here.
// You may ignore this file and delete if if JavaScript is not required for your challenge.
const dropdown = document.getElementById('dropdown')
const dropdownToggle = document.querySelector('.dropdown__toggle')
const dropdownMenu = document.getElementById('dropdownMenu')
const dropdownItems = document.querySelectorAll('.dropdown__menu__item')

dropdownToggle.addEventListener('click', toggleDropdown)

function toggleDropdown() {
  const isExpanded = dropdownToggle.getAttribute('aria-expanded') === 'true'

  if (isExpanded) {
    closeDropdown()
  } else {
    openDropdown()
  }
}

function closeDropdown() {
  dropdownMenu.classList.remove('opacity-100', 'translate-y-[4px]', 'pointer-events-auto')
  dropdownMenu.classList.add('opacity-0', 'translate-y-[-10px]', 'pointer-events-none')
  dropdownToggle.setAttribute('aria-expanded', 'false')
}

function openDropdown() {
  dropdownMenu.classList.remove('opacity-0', 'translate-y-[-10px]', 'pointer-events-none')
  dropdownMenu.classList.add('opacity-100', 'translate-y-[4px]', 'pointer-events-auto')
  dropdownToggle.setAttribute('aria-expanded', 'true')
}

dropdownItems.forEach(item => {
  item.addEventListener('click', () => {
    selectItem(item)
  })
  
  // Select item with keyboard
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault()
      selectItem(item)
    }
  })
})

function selectItem(item) {
  dropdownItems.forEach(i => {
    i.classList.remove('bg-[#f9fafb]')
    i.setAttribute('aria-selected', 'false')
    hideSelectedIcon(i)
  })
  item.classList.add('bg-[#f9fafb]')
  item.setAttribute('aria-selected', 'true')
  showSelectedIcon(item)

  closeDropdown()
}

function hideSelectedIcon(item) {
  const selectedIcon = item.querySelector('.dropdown__menu__item__selected-icon')
  selectedIcon.classList.add('hidden')
  selectedIcon.setAttribute('aria-hidden', 'true')
}

function showSelectedIcon(item) {
  const selectedIcon = item.querySelector('.dropdown__menu__item__selected-icon')
  selectedIcon.classList.remove('hidden')
  selectedIcon.setAttribute('aria-hidden', 'false')
}

// Close dropdown when click outside
document.addEventListener('click', e => {
  if (!dropdown.contains(e.target)) {
    closeDropdown()
  }
})
