function twoParams(a, b) {
    if (arguments.length !== 2) {
        throw "Function accepts only 2 parameters";
    }
    if (typeof a !== "number" || typeof b !== "number" ) {
        throw "Only numbers allowed";
    }
    return a + b;
}

function runC1() {
    try {
        var aValue = document.getElementById("c1a").value.trim();
        var bValue = document.getElementById("c1b").value.trim();

        if (aValue === "" || bValue === "") {
            throw "Please enter values for both numbers";
        }

        var a = Number(aValue);
        var b = Number(bValue);

        if (isNaN(a) || isNaN(b)) {
            throw "Please enter valid numbers";
        }

        var result = twoParams(a, b);
        document.getElementById("c1Result").innerHTML = "Result = " + result;
    } catch (e) {
        document.getElementById("c1Result").innerHTML = e;
    }
}

function addNumbers() {
    if (arguments.length === 0) {
        throw "No parameters passed";
    }

    var sum = 0;
    for (var i = 0; i < arguments.length; i++) {
        if (typeof arguments[i] !== "number") {
            throw "Only numbers allowed";
        }
        sum += arguments[i];
    }
    return sum;
}

function runC2() {
    try {
        var input = document.getElementById("c2").value;
        if (input === "") {
            throw "Please enter numbers";
        }

        var arr = input.split(",");
        var nums = [];

        for (var i = 0; i < arr.length; i++) {
            var n = Number(arr[i]);
            if (isNaN(n)) {
                throw "Only numbers allowed";
            }
            nums.push(n);
        }

        var result = addNumbers.apply(null, nums);
        document.getElementById("c2Result").innerHTML = "Number = " + result;
    } catch (e) {
        document.getElementById("c2Result").innerHTML = e;
    }
}
