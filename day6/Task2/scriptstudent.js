function getUsers() {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);
    xhr.send();

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var users = JSON.parse(xhr.responseText);
            var table = document.getElementById("table");

            for (var i = 0; i < users.length; i++) {
                table.innerHTML +=
                    "<tr>" +
                    "<td>" + users[i].id + "</td>" +
                    "<td>" + users[i].name + "</td>" +
                    "<td>" + users[i].email + "</td>" +
                    "<td><button onclick='getDetails(" + users[i].id + ")'>View</button></td>" +
                    "</tr>";
            }
        }
    };
}

function getDetails(id) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/users/" + id, true);
    xhr.send();

    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            var u = JSON.parse(xhr.responseText);
            document.getElementById("details").innerHTML =
                "<h3>User Details</h3>" +
                "<p>Name: " + u.name + "</p>" +
                "<p>Email: " + u.email + "</p>" +
                "<p>Website: " + u.website + "</p>" +
                "<p>Street: " + u.address.street + "</p>";
        }
    };
}