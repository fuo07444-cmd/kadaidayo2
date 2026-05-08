const kuji = new Array(4);
kuji[0] = "<h1 style='color:green'>大吉</h1>";
kuji[1] = "<h2>中吉</h2>";
kuji[2] = "<h3>小吉</h3>";
kuji[3] = "<h4 style='color:red'>凶</h4>";

const uranauBtn = document.getElementById("uranau");
const hideBtn = document.getElementById("hideBtn");
const myArea = document.getElementById("myArea");

// 占うボタン
uranauBtn.onclick = () => {
    const num = Math.floor(kuji.length * Math.random());
    myArea.innerHTML = kuji[num];
    myArea.style.textAlign = "left";
    myArea.style.backgroundImage = "url(images/back.jpg)";

    // 占ったら表示状態に戻す
    myArea.style.visibility = "visible";
    hideBtn.innerText = "隠す";

    // ★ 占い結果に応じて［占う］ボタンの色を変える
    if (num === 0) {              // 大吉
        uranauBtn.style.backgroundColor = "green";
        uranauBtn.style.color = "white";
    } else if (num === 1) {       // 中吉
        uranauBtn.style.backgroundColor = "white";
        uranauBtn.style.color = "black";
    } else if (num === 2) {       // 小吉
        uranauBtn.style.backgroundColor = "white";
        uranauBtn.style.color = "black";
    } else {                      // 凶
        uranauBtn.style.backgroundColor = "red";
        uranauBtn.style.color = "white";
    }
};

// 隠す／表示するボタン（トグル）
hideBtn.onclick = () => {
    if (myArea.style.visibility === "hidden") {
        // 表示する
        myArea.style.visibility = "visible";
        hideBtn.innerText = "隠す";
    } else {
        // 隠す
        myArea.style.visibility = "hidden";
        hideBtn.innerText = "表示する";
    }
};
