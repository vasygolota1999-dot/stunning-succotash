const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "lightblue";
ctx.fillRect(0, 0, 400, 300);

ctx.fillStyle = "red";
ctx.beginPath();
ctx.arc(200, 150, 60, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = "black";
ctx.font = "20px Arial";
ctx.fillText("Canvas Example", 120, 30);
