const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}<>?/";

function cryptoChar(){
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return charset[arr[0] % charset.length];
}

function makePassword(len){
  let out = "";
  for(let i=0;i<len;i++){
    out += cryptoChar();
  }
  return out;
}

function generateAll(){
  const lengths = [8, 12, 16, 20, 24, 32];

  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  lengths.forEach(len => {
    const div = document.createElement("div");
    div.className = "out";
    div.textContent = `(${len}) ${makePassword(len)}`;
    grid.appendChild(div);
  });
}