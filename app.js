// this function updates the name and role on the card

function updateProfile() {
  // get what the user typed
  var newName = document.getElementById("nameInput").value;
  var newRole = document.getElementById("roleInput").value;

  // simple check so the boxes are not empty
  if (newName === "" || newRole === "") {
    document.getElementById("message").textContent = "Please fill in both boxes.";
    document.getElementById("message").style.color = "red";
    return;
  }

  // put the new text on the card
  document.getElementById("nameText").textContent = newName;
  document.getElementById("roleText").textContent = newRole;

  document.getElementById("message").textContent = "Profile updated!";
  document.getElementById("message").style.color = "green";
}

// this gets some people from a free api and shows their names
async function getUsers() {
  try {
    var response = await fetch("https://jsonplaceholder.typicode.com/users");
    var users = await response.json();

    var list = document.getElementById("userList");

    // loop through and add each name to the list
    for (var i = 0; i < users.length; i++) {
      var item = document.createElement("li");
      item.textContent = users[i].name;
      list.appendChild(item);
    }
  } catch (error) {
    console.log("Something went wrong: " + error);
  }
}

// run it when the page loads
getUsers();
