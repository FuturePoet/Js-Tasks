var tagInput=document.getElementById("tagInput");
var classInput=document.getElementById("classInput");
var idInput=document.getElementById("idInput");
var nameInput=document.getElementById("nameInput");
var changeBtn=document.getElementById("showBtn");

showBtn.onclick=function(){
    var tagValue=tagInput.value
    var classValue=classInput.value
    var idValue=idInput.value
    var nameValue=nameInput.value
    var tagElements=document.getElementsByTagName(tagValue);    
    var ClassElements=document.getElementsByClassName(classValue);
    var idExists = document.getElementById(idValue) ? "True" : "False";
    var nameElements=document.getElementsByName(nameValue);
    document.getElementById("output").innerHTML="Tag Count: " + tagElements.length + "<br>Class Count: " + ClassElements.length + "<br>ID Exists: " + idExists + "<br>Name Count: " + nameElements.length;
}
//-----------------------------------------------------------
var darkMode=document.getElementById("darkModeBtn");
darkMode.onclick=function(){
    document.body.classList.toggle("darkModeBtn");
}