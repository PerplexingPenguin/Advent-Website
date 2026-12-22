const firebaseConfig = {
  apiKey: "AIzaSyD-2zR6OdA8W3xfGfbEm2qmUtCCIoHkSh4",
  authDomain: "my-tree-c8836.firebaseapp.com",
  databaseURL: "https://my-tree-c8836-default-rtdb.firebaseio.com",
  projectId: "my-tree-c8836",
  storageBucket: "my-tree-c8836.firebasestorage.app",
  messagingSenderId: "967105663907",
  appId: "1:967105663907:web:6414dfc8b33dab9ffe8016"
};

firebaseConfig.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangBtn = document.getElementById("hangBtn");
const cancelBtn = document.getElementById("cancelBtn");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeBtn = document.getElementById("closeBtn");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
  const image = document.createElement("img");
  image.src = gift.picture;
  image.className = "gift";
  image.style.left = gift.x + "%";
  image.style.top = gift.y + "%";

  image.addEventListener("click", function () {
    readGift.src = gift.picture;
    readMessage.textContent = gift.message;
    readName.textContent = "from " + gift.name;
    readBox.showModal;
  });

  tree.appendChild(image);

  giftCount++;
  count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot) {
  showGift(snapshot.val());
});

hangBtn.addEventListener("click", function () {
  placing = true;
  tree.classList.add("placing");
  hint.hidden = false;
  hangBtn.hidden = true;
  cancelBtn.hidden = false;
});

function stopPlacing() {
  placing = false;
  tree.classList.remove("placing");
  hint.hidden = true;
  hangBtn.hidden = false;
  cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
  if (!placing) return;

  const box = tree.getBoundingClientRect();
  tapX = Math.round((event.clientX - box.left) / box.width * 100);
  tapY = Math.round((event.clientY - box.top) / box.height * 100);

  stopPlacing();

  writeBox.showModal();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const picture = form.querySelector("input[name='gift']:checked").value;

  notebook.push({
    name: nameInput.value.trim(),
    message: messageInput.value.trim(),
    picture: picture,
    x: tapX,
    y: tapY
  });

  messageInput.value = "";
  writeBox.close();
});

formCancel.addEventListener("click", function () {
  writeBox.close();
});

closeBtn.addEventListener("click", function () {
  readBox.close();
});
