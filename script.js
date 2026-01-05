const startGift = document.getElementById("startGift");
const tree = document.getElementById("tree");
const openGift = document.getElementById("openGift");
const sister = document.getElementById("sister");
const text = document.getElementById("text");

startGift.onclick = () => {
  startGift.style.display = "none";
  tree.style.display = "block";
  tree.play();
};

tree.onended = () => {
  openGift.style.display = "block";

  setTimeout(() => {
    openGift.style.display = "none";
    sister.style.display = "block";
    text.style.display = "block";
  }, 1200);
};
