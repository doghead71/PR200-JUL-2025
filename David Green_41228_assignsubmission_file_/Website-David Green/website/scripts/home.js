function gotoLink(link) {
    console.log(link.value);
    window.open(link.value, "_blank");
}

var navi = document.getElementById("navi");
function showMenu() {
    navi.style.right = "0";
}
function hideMenu() {
    navi.style.right = "-250px";
}