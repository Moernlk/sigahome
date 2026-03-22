      /*
         Painel de controle (class comand-center-index || align-self: self-start) centralizado no topo da tela.
         ele tem divs(class cnt, id area-btn-NomeDaFunção|| position absolute).
         Cada div tem um botao principal (class btn-NomeDaFunção, id btn-NomeDaFunção).
         eles tem uma imagem(class prg-btn-img) e um nome (class popup-informations html).
         Cada botao tem botoes secundarios que abrem paginas especificas().
       */

      //Conteiner main
      const conteiner = document.createElement("div");
      conteiner.id = "conteiner";
      conteiner.className = "conteiner";
      //conteiner.style.justifyContent = "top";
      //conteiner.style.alignItems = "end";
      body.appendChild(conteiner);
      //Comand Center Index
      const comandCenterIndex = document.createElement("div");
      comandCenterIndex.className = "comand-center-index";
      //comandCenterIndex.style.alignSelf = "self-start";
     // comandCenterIndex.style.justifyContent = "center";
     // comandCenterIndex.style.alignItems = "center";
     
      conteiner.appendChild(comandCenterIndex);

      const leftComand = document.createElement("div");
      leftComand.className = "leftComand";

      leftComand.style.position = "relative";
      leftComand.style.width = "min-content";
      leftComand.style.height = "min-content";
      const centerComand = document.createElement("div");
      centerComand.className = "centerComand";
      centerComand.style.position = "relative";
      centerComand.style.flexDirection = "row";
      centerComand.style.alignContent = "center";
      centerComand.style.justifyContent = "center";
      centerComand.style.width = "min-content";
      centerComand.style.height = "min-content";
      const rightComand = document.createElement("div");
      rightComand.className = "rightComand";

      rightComand.style.position = "relative";
      rightComand.style.width = "min-content";
      rightComand.style.height = "min-content";

      comandCenterIndex.appendChild(leftComand);

      comandCenterIndex.appendChild(centerComand);
      comandCenterIndex.appendChild(rightComand);

      const btnindexdiv = document.createElement("div");
      btnindexdiv.className = "btnindexdiv";
      const btnindex = document.createElement("button");
      btnindex.className = "btnindex";

      function ButtonIndex(indexBttn, sub1, sub2, sub3, sub4) {
        // Create the button index
        //Area Buttons Index
        const areaIndexButton = document.createElement("div");
        areaIndexButton.className = "cnt";
        areaIndexButton.id = "area-btn-index";
        areaIndexButton.style.position = "relative";
        areaIndexButton.style.left = indexBttn.x;
        areaIndexButton.style.top = indexBttn.y;
        
        if(indexBttn.side == "1"){leftComand.appendChild(areaIndexButton); };
        if(indexBttn.side == "2"){centerComand.appendChild(areaIndexButton);};
        if(indexBttn.side == "3"){rightComand.appendChild(areaIndexButton);};
        //Botao Principal
        const indexButton = document.createElement("button");
        indexButton.className = "btn-index";
        indexButton.id = "sb";
        areaIndexButton.appendChild(indexButton);
        // Set button position


        // Redirect to index page on double click
        if (indexBttn.redirect.toString().includes("criarPagina")) {
          indexButton.setAttribute("onclick", indexBttn.redirect); 
        } 
        else
        {
          indexButton.ondbclick = function () {
            window.open(indexBttn.redirect, "_blank");
          };
        }


          // Enable dragging on mouse down
        /* indexButton.addEventListener(
          "mousedown",
          function (e) {
            e.preventDefault();
            isDown = true;
            // referencia direta ao elemento da página que está sendo movida
            window.draggedPage = areaIndexButton;
            position = [
              areaIndexButton.offsetLeft - e.clientX,
              areaIndexButton.offsetTop - e.clientY,
            ];
            indexBttn.position = { x: areaIndexButton.style.left, y: areaIndexButton.style.top};
            loc = 4;
          },
          true
        );*/

        // Div Image Button Index
        const divIndexButtonImg = document.createElement("div");
        divIndexButtonImg.className = "div-btn-img";
        indexButton.appendChild(divIndexButtonImg);
        // Image Button Index
        const indexButtonImg = document.createElement("img");
        indexButtonImg.className = "btn-img";
        indexButtonImg.src = indexBttn.img;
        divIndexButtonImg.appendChild(indexButtonImg);

        // Popup Informations Area Button Index
        const popupInformationsArea = document.createElement("div");
        popupInformationsArea.className = "popup-informations-area";
        indexButton.appendChild(popupInformationsArea);
        // Popup Informations Button Index
        const popupInformationsIndexBtn = document.createElement("div");
        popupInformationsIndexBtn.className = "popup-informations";
        popupInformationsIndexBtn.id = "idx-btn";
        popupInformationsArea.appendChild(popupInformationsIndexBtn);
        const popupTextIndexBtn = document.createTextNode(indexBttn.title);
        popupInformationsIndexBtn.appendChild(popupTextIndexBtn);

        /*
        
        cada ButtonIndex tem um div IndexsubButtonsArea (class="agd-btns-area" id="agenda-sec-btn")
        dentro do cnt
        cabem quatro subbotoes (class="btns-agd" id="btn-secd|NO SO NE SE| OR |N O S E|")
        with onclick "CriarPagina(div|Name|)"
        
        */

        // Area dos Sub botoes em cada botao index
        const indexSubButtonsArea = document.createElement("div");
        indexSubButtonsArea.className = "index-btns-area";
        indexSubButtonsArea.id = "index-secd-btns";
        areaIndexButton.appendChild(indexSubButtonsArea);



        // Criação de subbotoes com filtro de quantidade no atributo sbt do obj.
        if (indexBttn.sbt != undefined) {
          for (let i = 1; i <= indexBttn.sbt; i++) {
            console.log(indexBttn.title, i);

            //relacionando as variaveis da função aos nomes do objetos.
            const sbtnome = "sub" + i;
           
            //Div de cada sbotao
            const subButtonDiv = document.createElement("div");
            subButtonDiv.className = "sub-btn-div";
            indexSubButtonsArea.appendChild(subButtonDiv);
            //o botao
            const subButton = document.createElement("button");
            subButton.className = "btns-idx";
            subButton.id = "btn-secd" + i;
            subButtonDiv.appendChild(subButton);
            //div da imagem do sbotao
            const indexSubButtonsDivImg = document.createElement("div");
            subButton.appendChild(indexSubButtonsDivImg);
            //imagem do sbotao
            const indexSubButtonImg = document.createElement("img");
            indexSubButtonImg.className = "sec-btn-img";
            indexSubButtonImg.src = eval(sbtnome).img;
            indexSubButtonsDivImg.appendChild(indexSubButtonImg);

            //popup informations dos sbotoes

            const popupInformationsArea = document.createElement("div");
            popupInformationsArea.className = "popup-informations-area";
            subButtonDiv.appendChild(popupInformationsArea);

            const popupInformationsSubBtn = document.createElement("div");
            popupInformationsSubBtn.className = "popup-informations";
            popupInformationsSubBtn.id = sbtnome;

            popupInformationsArea.appendChild(popupInformationsSubBtn);
            popupInformationsArea.style.top = "0dvh";
            const popupTextSubBtn = document.createTextNode(eval(sbtnome).title);
            popupInformationsSubBtn.appendChild(popupTextSubBtn);

            //link de redirecionamento do sbotao
            if (eval(sbtnome).redirect.toString().includes("criarPagina")) {
              subButton.setAttribute("onclick", eval(sbtnome).redirect); 
            } 
            else
            {
              if(eval(sbtnome).redirect != ""){
                subButton.onclick = function () {
                  window.open(eval(sbtnome).redirect, "_blank");
                };
              }
            }
          }
        }
      }
      ButtonIndex(botaoMatr);
      ButtonIndex(botaoAgenda,botaoProvas, botaoCalend, botaoTarefas, botaotime);
      ButtonIndex(botaoProgresso, botaoNotas, botaoFaltas, botaoHistorico, botaoMaterias);
      ButtonIndex(botaoTarefas, botaotime, botaoCalend); 
      ButtonIndex(botaoRecursos, botaoBiblio, botaoSecret, botaoextraC);
      ButtonIndex(botaoUser, botaoConfig, botaoSair); 

   
