// ================= Slideshow =================
var images=["image1.png","image2.png","image3.png","image4.png"];
var currentIndex = 0;
var slideImage = document.getElementById("slideImage");

function showImage() {
  slideImage.src = images[currentIndex];
}

function nextImage(){
    currentIndex++;
    if(currentIndex>=images.length){
        currentIndex=0;
    }
    showImage();
}

function prevImage(){
    currentIndex--;
    if(currentIndex<0){
        currentIndex=images.length-1;
    }
    showImage();
}

var slideInterval;
function play(){
 slideInterval = setInterval(nextImage, 2000);
}

function stop() {
  clearInterval(slideInterval); 
}

// ================= Traffic =================
var red = document.getElementById("div1");
var yellow = document.getElementById("div2");
var green = document.getElementById("div3");
var btn = document.querySelector("section:nth-of-type(4) button");

var timer;
var state = 0; 

function startTraffic() {
   timer = setInterval(function () {
    red.style.backgroundColor = "gray";
    yellow.style.backgroundColor = "gray";
    green.style.backgroundColor = "gray";

    if (state === 0) {
        red.style.backgroundColor = "red";
        state = 1;
    } 
    else if (state === 1) {
        yellow.style.backgroundColor = "yellow";
        state = 2;
    } 
    else {
        green.style.backgroundColor = "green";
        state = 0;
    }
  }, 1000);
}

function stopTraffic() {
    clearInterval(timer);
}

btn.onclick = function () {
    stopTraffic();
};
startTraffic();

// ================= Race =================
const circles=[
 document.getElementById("ddiv1"),
 document.getElementById("ddiv2"),
 document.getElementById("ddiv3"),
 document.getElementById("ddiv4"),
 document.getElementById("ddiv5"),
 document.getElementById("ddiv6")
];

const State=[
 document.getElementById("ready"),
 document.getElementById("steady"),
 document.getElementById("Go"),
 document.getElementById("ready1"),
 document.getElementById("steady1"),
 document.getElementById("Go1")
];

var start = 0; 

function resetcolors(){
    circles.forEach(circle => {
        circle.style.backgroundColor="gray";
    });
}

function resetText(){
    State.forEach(text=>{
        text.textContent="";
    });
}

function readygo() {
 timer = setInterval(function () {
    resetcolors();
    resetText();
    switch(start){
        case 0:
            circles[0].style.backgroundColor="red";
            State[0].textContent='Ready';
            start++; break;
        case 1:
            circles[1].style.backgroundColor="yellow";
            State[1].textContent='Steady';
            start++; break;
        case 2:
            circles[2].style.backgroundColor="green";
            State[2].textContent='GO';
            start++; break;
        case 3:
            circles[3].style.backgroundColor="red";
            State[3].textContent='Ready';
            start++; break;
        case 4:
            circles[4].style.backgroundColor="yellow";
            State[4].textContent='Steady';
            start++; break;
        case 5:
            circles[5].style.backgroundColor="green";
            State[5].textContent='GO';
            start=0; break;
    }
 }, 1000);
}

readygo();

// ================= Event Object =================
document.addEventListener("keydown", function(event) {
    console.log("Key pressed:", event.key);
    console.log("Key code:", event.keyCode);
});

// ================= Message =================
var message='Hello if you are reading this message I want to say that you are so beatifull person keep smilling(^O^)';
var displayWindow;
var index = 0;

document.getElementById("show").addEventListener("click", function() {
    setTimeout(function() {
        displayWindow = window.open('', '_blank', 'width=400,height=300');
        displayWindow.document.write('<div id="displayElement"></div>');
        var displayElement = displayWindow.document.getElementById("displayElement");

        var interval = setInterval(function() {
            if (index < message.length) {
                displayElement.innerHTML += message.charAt(index);
                index++;
            } else {
                clearInterval(interval);
setInterval(function(){ displayWindow.close() },2000)
            }
        }, 100);
    }, 1000);
});