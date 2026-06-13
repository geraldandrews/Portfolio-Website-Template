// Navbar
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const pageLink = document.querySelectorAll('#page');
const homeImg = document.querySelector('.logo');
const hamburger = document.getElementById('hamburger');
const dropDown = document.querySelector('.dropdown');
const subMenu = document.querySelector('.sub-menu');
const menuLinks = document.querySelector('.menu-links');

menuBtn.addEventListener('click', () => {
    if (navLinks.classList.contains('show-links')) {
        navLinks.classList.remove('show-links');
        navLinks.classList.remove('extend-navbar');
        menuBtn.classList.remove('close');
    } else {
        navLinks.classList.add('show-links');
        menuBtn.classList.add('close');
    }

    event.preventDefault()
});

pageLink.forEach(link => link.addEventListener('click', closeMenu));

function closeMenu() {
    navLinks.classList.remove('show-links');
    subMenu.classList.remove('show-dropdown');
    navLinks.classList.remove('extend-navbar');
    menuBtn.classList.remove('close');
}

dropDown.addEventListener('click', () => {
    if (subMenu.classList.contains('show-dropdown')) {
        subMenu.classList.remove('show-dropdown');
        navLinks.classList.remove('extend-navbar');
        menuLinks.classList.add('active');
    } else {
        subMenu.classList.add('show-dropdown');
        navLinks.classList.add('extend-navbar');
        menuLinks.classList.remove('active');
    }
});

document.addEventListener('click', (event) => {
    const linksContainer = document.querySelector('nav-links');
    if(!navLinks.contains(event.target)) {
        navLinks.classList.remove('extend-navbar');
        subMenu.classList.remove('show-dropdown');
    } 
});

// Tabs
const tabs = document.querySelectorAll('[data-tab-target');
const tabContents = document.querySelectorAll('[data-tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.tabTarget)
        tabContents.forEach(tabContent => {
            tabContent.classList.remove('active')
        })
        tabs.forEach(tab => {
            tab.classList.remove('active')
        })
        tab.classList.add('active')
        target.classList.add('active')
    });
});

