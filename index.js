
function setColor(name) {
    document.body.style.backgroundColor = name;
}

function randomColor  () {
  const red = Math.round(Math.random() * 255);
  const green = Math.round(Math.random() * 255);
  const yellow = Math.round(Math.random() * 255);

  let changeColor = `rgb(${red},${green},${yellow})`;
  document.body.style.backgroundColor = changeColor;
 
};
