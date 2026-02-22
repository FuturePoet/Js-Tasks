//-------------------------task1---------------------------
// var celsius=prompt("Hello!Enter the temperature in Celsius:");
// function celTofar(celsius){
//     var fahrenheit=(celsius*9/5)+32;
//     return fahrenheit;
// }
// console.log("The temperature in Fahrenheit is: "+celTofar(celsius));

//-------------------------task2---------------------------

// function welcomeMsg(callback){
// var userName=prompt("Please enter your name:");
// callback(userName);
// }
// function showMsg(userName){
//     console.log("Welcome "+userName+" to our website!");
// }
// welcomeMsg(showMsg);

//-------------------------task3---------------------------

function takeArrays(){
    var arr=['apple','banana','mango','orange'];
    console.log("Before Update: "+arr);
    for(var i=0; i<arr.length; i++){
        arr[i]=arr[i].charAt(0).toUpperCase()+arr[i].slice(1);
    }
    console.log("After Update: "+arr);
}
takeArrays();
//-------------------------task4---------------------------

// function charcount(massage){
//     var massage=prompt("Enter your massage");

//     var ecount=massage.toLowerCase().split('e');
//     console.log(ecount.length-1);
// }
// charcount();

//-------------------------task5---------------------------

// function palindromeCheck(){
//     var con=confirm("Do you want to ignore case sensitivity?")
//     var massage=prompt("Enter a word to check if it is palindrome or not:");
//   if(con==true){
//     if(massage.toLowerCase().split('').reverse().join('')===massage.toLowerCase() )
//     console.log("The word is a palindrome")
//     else
//     console.log("The word is not a palindrome")
// }
// else{
//     if(massage.split('').reverse().join('')===massage )
//     console.log("The word is a palindrome")
//     else
//     console.log("The word is not a palindrome")
// }
// }
// palindromeCheck()