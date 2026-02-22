// // ---------------------------------task1-------------------------------------------

const students = {
    name: "John Doe",
    age: 20,
    grades: {
        math: 90,
        science: 85,
        literature: 88
    },
    contactInfo: {
        email: "johndoe@example.com",
        phone: "123-456-7890",
        addreess: {
            city: "cairo",
            zip: "5666"
        }
    }
};

function displayStudentInfo(obj, indent) {
    indent = indent || "";
    for (var key in obj) {
        if (typeof obj[key] === "object" && obj[key] !== null) {
            console.log(indent + key + ":");
            displayStudentInfo(obj[key], indent + "   ");
        } else {
            console.log(indent + key + ": " + obj[key]);
        }
    }
}

displayStudentInfo(students);
// // // --------------------------task2-----------------------

// const library = {
//     books: [
//         {
//             title: "c++",
//             author: "Bjarne Stroustrup",
//             year: 1985
//         },
//         {
//             title: "Java",
//              author: "James Gosling",
//                 year: 1995
//         },
//         {
//             title: "Python",
//             author: "Guido van Rossum",
//             year: 1991
//         }
//     ]
//     }
// function displaybooksTitles(library) {    
// for (var i=0;i<library.books.length;i++){
//     console.log(library.books[i].title);
// }
// }
// displaybooksTitles(library);

// // -------------------------task3------------------

// function add(num1,num2){
// return num1+num2
// }
// function multiply(num1,num2){
// return num1*num2
// }
// const substract=(num1,num2)=>num1-num2
// const devide=(num1,num2)=>num1/num2

// function applyOperation(num1,num2,operation){

// return operation(num1,num2)
// }
// console.log(applyOperation(2,3,substract))

// // ---------------------task4-----------------------

// function processArray(arr, callback) {
//     const result = [];
//     for (let i = 0; i < arr.length; i++) {
//         result.push(callback(arr[i]));
//     }
//     return result;
// }

// function power(num) {
//     return Math.pow(num, 2);
// };

// console.log(processArray([1, 2, 3, 4, 5], power));

// // // ----------------------Task5---------------------
// function getTwoRandomNames(names) {
// 	if (names.length < 2) {
// 		return [];
// 	}

// 	var index1 = Math.floor(Math.random() * names.length);
// 	var index2 = Math.floor(Math.random() * names.length);

// 	while (index1 === index2) {
// 		index2 = Math.floor(Math.random() * names.length);
// 	}

// 	return [names[index1], names[index2]];
// }

// var persons = ["ahmed", "islam", "sandra", "Fatma", "Ali"];
// var result = getTwoRandomNames(persons);

// console.log(result);
// // ---------------------------------------------------------------------------------------