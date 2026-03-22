const body = document.querySelector("body");

async function bg() {
  try {
    const resp = await fetch("background.html");
    const html = await resp.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const bgArea = doc.querySelector(".bg-area");
    if (bgArea) {
      // Insert the background markup into the current document
      body.insertAdjacentHTML("afterbegin", bgArea.outerHTML);
      // Apply the same initial style from the original background script
      const gridpage = document.querySelectorAll(".grid");
      let lightcolor = "rgba(255, 255, 255, 0.063)";
      let setcolor = "unset";
      let invisiblecolor = "rgba(255, 255, 255, 0.0)";
      gridpage.forEach(grid => {
        
        //START
        if ((grid.id[grid.id.length -1]) === "1" ||  (grid.id[grid.id.length -1]) === "2") {
          grid.style.backgroundColor = setcolor;
          grid.style.borderColor =lightcolor;
        } 
        // START - CENTER
        if ((grid.id[grid.id.length -1]) === "3" ||  (grid.id[grid.id.length -1]) === "4") {
          grid.style.backgroundColor = setcolor;
          grid.style.borderColor = lightcolor;
        }
        //CENTER
        if ((grid.id[grid.id.length -1]) === "4" ||  (grid.id[grid.id.length -1]) === "6") {
          grid.style.backgroundColor = setcolor;
          grid.style.borderColor =lightcolor;
        }
        //CENTER - END
        if ((grid.id[grid.id.length -1]) === "5" ||  (grid.id[grid.id.length -1]) === "6") {
          grid.style.backgroundColor = setcolor;
          grid.style.borderColor = lightcolor;
        }
        //END
        if ((grid.id[grid.id.length -1]) === "7" ||  (grid.id[grid.id.length -1]) === "8") {
          grid.style.backgroundColor = setcolor;
          grid.style.borderColor = lightcolor;
        }

      });
    }
  } catch (err) {
    console.error("Failed to load background.html:", err);
  }
}

bg();

