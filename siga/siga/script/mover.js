// VARIÁVEIS GLOBAIS PARA MOVIMENTAÇÃO DAS JANELAS
// INDICA SE O BOTÃO ESTÁ SENDO PRESSIONADO
var isDown = false;
// POSIÇÃO DO CLICK
var position = [];
// POSIÇÃO DO MOUSE
var mousePosition;
//DETECTA QUAL BOTÃO FOI MOVIDO
var loc;
// MOVIMENTO DO MOUSE
document.addEventListener(
  "mousemove",
  function (e) {
      e.preventDefault();
      if (isDown) {
        mousePosition = {
          x: e.clientX,
          y: e.clientY,
       };
        const tela = document.getElementById("conteiner");
        const telaH = tela.offsetHeight;
        
        if (
          window.innerWidth > mousePosition.x == true &&
          mousePosition.x >= 1 == true &&
          mousePosition.y >= 1 == true && mousePosition.y <= telaH - 1 === true
        ) {                if (loc == 4 && window.draggedPage) {
            window.draggedPage.style.left =
              mousePosition.x + position[0] + "px";
            window.draggedPage.style.top =
              mousePosition.y + position[1] + "px";
            
          }
        } else {
          isDown = false;
        }
    }
  },
  true
);
// DETECTOR DA PARADA
document.addEventListener(
  "mouseup",
  function () {
    isDown = false;
    loc = 0;
    // limpa referência de arraste
    if (window.draggedPage) window.draggedPage = null;
    //Jquery
  },
  true
);

/*const cl = document.getElementById("calendario");
        const agd = document.getElementById("btn-agenda");
        cl.style.opacity = "0";
        agd.addEventListener("click", function () {
          if (cl.style.opacity == "100") {
            cl.style.opacity = "0";
            agd.style.backgroundColor = "#a0ff97d2";
          }
          else
          {

            cl.style.opacity = "100";
            agd.style.backgroundColor = "whitesmoke";

          }
        });*/