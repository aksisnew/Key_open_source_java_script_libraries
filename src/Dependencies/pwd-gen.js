const $ = (id) => document.getElementById(id);

const lower = "abcdefghijklmnopqrstuvwxyz";
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const nums  = "0123456789";
const sym   = "!@#$%^&*()-_=+[]{}<>?/";

function cryptoRand(max){
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function buildCharset(){
  let set = "";
  if($("a").checked) set += lower;
  if($("b").checked) set += upper;
  if($("c").checked) set += nums;
  if($("d").checked) set += sym;
  return set || lower;
}

function generate(){
  const len = parseInt($("len").value);
  const set = buildCharset();

  const bytes = new Uint32Array(len);
  crypto.getRandomValues(bytes);

  let pass = "";
  for(let i=0;i<len;i++){
    pass += set[bytes[i] % set.length];
  }

  $("out").textContent = pass;
}

$("gen").addEventListener("click", generate);

$("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("out").textContent);
});

$("len").addEventListener("input", (e) => {
  $("lenVal").textContent = e.target.value;
});