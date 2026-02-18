const $ =document;

function getElementByClass (elem) {
    return $.querySelector(`.${elem}`);
}

function getAllElementByClass (elem) {
    return $.querySelectorAll(elem);
}


const desktop_login = getElementByClass('desktop-menu-container .login');
const desktop_singUp = getElementByClass('desktop-menu-container .signup');
const desktop_registration = [desktop_login, desktop_singUp];
const mobile_login = getElementByClass('mobile-menu-container .login');
const mobile_signUp = getElementByClass('mobile-menu-container .signup');
const mobile_registration = [mobile_login, mobile_signUp]
const start_btn = getElementByClass('start-btn');
const learn_btn = getElementByClass('learn-btn');
const action_btns = [start_btn, learn_btn];
const desktop_menu_items = getAllElementByClass('.desktop-menu .item-label');
const mobile_menu_items = getAllElementByClass('.mobile-menu-container .item-label');
const open_mobile_menu = getElementByClass('open-mobile-menu');
const close_mobile_menu = getElementByClass('close-mobile-menu');
const mobile_menu_container = getElementByClass('mobile-menu-container');

// open and close mobile menu container
open_mobile_menu.addEventListener('click', ()=> {
    mobile_menu_container.classList.remove('hidden');
    open_mobile_menu.classList.add('hidden');
    close_mobile_menu.classList.remove('hidden')
    
})

close_mobile_menu.addEventListener('click', ()=> {
    mobile_menu_container.classList.add('hidden');
    close_mobile_menu.classList.add('hidden');
    open_mobile_menu.classList.remove('hidden')
    
})

// open and close inner menus in mobile-menu-container
mobile_menu_items.forEach(item => {    
    item.addEventListener('click', ()=> {
        mobile_menu_items.forEach(item_inner_menu => {
            item_inner_menu.nextElementSibling.classList.add('hidden');
            item_inner_menu.lastElementChild.classList.remove('rotate-180')
        })
        item.nextElementSibling.classList.remove('hidden');
        item.lastElementChild.classList.add('rotate-180')
    })
})

// toggle between login and sign_up button
mobile_registration.forEach(btn => {
    btn.addEventListener('mouseover', ()=> {
        mobile_registration.forEach(item => {
            item.classList.remove('active-registration-btn-mobile')
        })
        btn.classList.add('active-registration-btn-mobile')
    })
})

// open and close inner menus in desktop-menu-container
desktop_menu_items.forEach(item => {    
    item.addEventListener('click', ()=> {
        if(item.nextElementSibling.classList.contains('hidden')) {
            desktop_menu_items.forEach(item_inner_menu => {
                item_inner_menu.nextElementSibling.classList.add('hidden');
                item_inner_menu.lastElementChild.classList.remove('rotate-180')
            })
            item.nextElementSibling.classList.remove('hidden');
            item.lastElementChild.classList.add('rotate-180');
        }
        else {
            item.nextElementSibling.classList.add('hidden');
            item.lastElementChild.classList.remove('rotate-180');
        }
    })
})
// toggle between login and sign_up button for desktop
desktop_registration.forEach(btn => {
    btn.addEventListener('mouseover', ()=> {
        desktop_registration.forEach(item => {
            item.classList.remove('active-registration-btn-desktop')
        })
        btn.classList.add('active-registration-btn-desktop')
    })
})

// toggle between start and learn button 
start_btn.addEventListener('mouseover', ()=> {
    start_btn.classList.add('active-action-btn');
    start_btn.classList.remove('not-active-action-btn')
    learn_btn.classList.add('not-active-action-btn');
    learn_btn.classList.remove('active-action-btn')
})
learn_btn.addEventListener('mouseover', ()=> {
    start_btn.classList.add('not-active-action-btn');
    start_btn.classList.remove('active-action-btn');
    learn_btn.classList.add('active-action-btn');
    learn_btn.classList.remove('not-active-action-btn')
})








