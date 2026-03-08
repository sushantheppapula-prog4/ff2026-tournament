document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let name = document.querySelector('input[placeholder="Player Name"]').value;
let uid = document.querySelector('input[placeholder="Free Fire UID"]').value;
let team = document.querySelector('input[placeholder="Team Name"]').value;
let phone = document.querySelector('input[placeholder="Phone Number"]').value;
let email = document.querySelector('input[placeholder="Email"]').value;

let player = {
name:name,
uid:uid,
team:team,
phone:phone,
email:email
};

let players = JSON.parse(localStorage.getItem("players")) || [];

players.push(player);

localStorage.setItem("players", JSON.stringify(players));

alert("Registration saved!");

});