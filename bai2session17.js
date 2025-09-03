    let btnToggle = document.querySelector(".toggleButton");
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    btnToggle.style.marginTop = "20px";
    btnToggle.style.padding = "10px";
    let a = document.querySelector("p");
    a.style.fontSize = "18px";
    btnToggle.onclick = function () {
      if (document.body.style.backgroundColor === "black") {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        btnToggle.style.backgroundColor = "";
        btnToggle.style.color = "";
      } else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        btnToggle.style.backgroundColor = "white";
        btnToggle.style.color = "black";
      }
    };