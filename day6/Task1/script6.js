function setCookie(name, value, expiryDays) {
    var date = new Date();
    date.setDate(date.getDate() + expiryDays);
    document.cookie = name + "=" + value + ";expires=" + date.toUTCString() + ";path=/";
}

function getCookie(name) {
    var cookies = document.cookie.split("; ");
    for (var i = 0; i < cookies.length; i++) {
        var parts = cookies[i].split("=");
        if (parts[0] === name) {
            return parts[1];
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
}

function allCookieList() {
    return document.cookie;
}

function hasCookie(name) {
    return getCookie(name) !== null;
}
//===========================================================================================================================
function saveData() {
    var name = document.getElementById("username").value;
    var color = document.getElementById("color").value;
    var gender = document.querySelector("input[name='gender']:checked").value;

    setCookie("name", name, 7);
    setCookie("color", color, 7);
    setCookie("gender", gender, 7);
    setCookie("visits", 0, 7);

    location.href = "profile.html";
}
//======================================================================
function logout() {
    deleteCookie("name");
    deleteCookie("color");
    deleteCookie("gender");
    deleteCookie("visits");
    location.href = "register.html";
}
//======================================================================
var profileEl = document.getElementById("profile");
var isRegistered = hasCookie("name") && hasCookie("color") && hasCookie("gender");

// If user already registered, skip the register page
if (isRegistered && !profileEl) {
    location.href = "profile.html";
}

if (profileEl) {
    var name = getCookie("name");
    var color = getCookie("color");
    var gender = getCookie("gender");
    var visits = getCookie("visits");
    if (visits == null) visits = 0;
    visits++;
    setCookie("visits", visits, 7);

    var img = gender === "male" ? "male.jpg" : "female.jpg";

    profileEl.innerHTML =
        "<h2 style='color:" + color + "'>Welcome " + name + "</h2>" +
        "<p>Visits: " + visits + "</p>" +
        "<img src='" + img + "' width='150'>";
}
//=========================================================================
