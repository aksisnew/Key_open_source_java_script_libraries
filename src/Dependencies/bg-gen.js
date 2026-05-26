function rand(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function blueShade(){
  const h = rand(190, 220);
  const s = rand(60, 90);
  const l1 = rand(10, 25);
  const l2 = rand(25, 45);
  const l3 = rand(45, 65);

  return `linear-gradient(120deg,
    hsl(${h},${s}%,${l1}%),
    hsl(${h+10},${s}%,${l2}%),
    hsl(${h+20},${s}%,${l3}%)
  )`;
}

const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const bg = blueShade();
  document.body.style.background = bg;
  btn.style.background = "transparent";
  btn.style.borderColor = "rgba(120,200,255,0.6)";
  btn.style.boxShadow = "0 0 3rem rgba(80,160,255,0.35)";
});