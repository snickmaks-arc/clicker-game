let count = 0;
let power = 1;
let auto = 0;

function update() {
    document.getElementById("count").innerText = count;
}

document.getElementById("btn").onclick = function() {
    count = count + power;
    save();
    update();

    let el = document.getElementById("count");
    el.style.transform = "scale(1.3)";

    setTimeout(() => {
        el.style.transform = "scale(1)";
    }, 100);
};

document.getElementById("rebtn").onclick = function() {
    count = 0;
    update();
    save();
};

document.getElementById("minbtn").onclick = function() {
    if (count > 0) {
        count = count - 1;
        update();
        save();
    }
};

document.getElementById("shop").onclick = function() {
  if (count >= 5) {
    count = count - 5;
    auto = auto + 1;
    save();
    update();
  }
};

setInterval(function() {
  count = count + auto;
  update();
  save();
}, 1000);

function save() {
  localStorage.setItem("count", count);
  localStorage.setItem("power", power);
  localStorage.setItem("auto", auto);
}

window.onload = function() {
  count = Number(localStorage.getItem("count")) || 0;
  power = Number(localStorage.getItem("power")) || 1;
  auto = Number(localStorage.getItem("auto")) || 0;

  update();
};