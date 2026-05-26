const blob = document.getElementById("blob");
const glow = document.getElementById("glow");

document.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;

  blob.style.left = x + "px";
  blob.style.top = y + "px";

  glow.style.left = (x + 40) + "px";
  glow.style.top = (y + 40) + "px";

  document.body.style.background = `
    radial-gradient(circle at ${x}px ${y}px,
      rgba(120,200,255,0.25),
      rgba(10,20,40,0.95) 60%,
      #050814 100%)
  `;
});