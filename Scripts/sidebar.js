let asideBar = document.getElementById('aside');
function openSidebar() {
    asideBar.classList.add('show')
}
function closeSidebar() {
    asideBar.classList.remove('show')
}

function showSubmenu(p) {
    p.nextElementSibling.classList.add("showSubmenu")
}
function closeSubmenu(button) {
    button.parentElement.classList.remove("showSubmenu")
}
function showSubmenu2(p) {
    p.nextElementSibling.classList.add("showSubmenu")
}
function closeSubmenu2(button) {
    button.parentElement.classList.remove("showSubmenu")
}