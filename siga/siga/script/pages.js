const pagesConteiner = document.createElement("div");
pagesConteiner.className = "pages-conteiner";

pagesConteiner.style.position = "relative";
pagesConteiner.style.backgroundColor = "";
pagesConteiner.style.marginTop = "1dvh";
pagesConteiner.style.border = ' red 0.5px';
pagesConteiner.style.width = 'fit-content';
conteiner.appendChild(pagesConteiner);




function criarPagina(name, x, y) {
  const title = name.title; 
  
  //Criação da pagina
  const page = document.createElement("div");
  page.className = "geral-page" /*theid*/;
  //Posicionamento inicial da pagina
  page.style.position = "relative";
  //page.style.left = x;
  //page.style.top = y;
  page.style.justifyContent = "space-between";
  page.style.zIndex = 1;

  

  // criando a linha  interativa no superior da pagina
  const uprline = document.createElement("div");
  uprline.className = "uprline";
  
  
  //uprline.id = contagem;

  // criando div de infos da pagina
  const uprInfoDiv = document.createElement("div");
  uprInfoDiv.className = "uprInfoDiv";


  // criando div de interação com pagina
  const uprInterDiv = document.createElement("div");
  uprInterDiv.className = "uprInterDiv";
  uprInterDiv.style.display = "flex";
  uprInterDiv.style.alignItems = "right";
  uprInterDiv.style.justifyContent = "right";

  //criando div para o nome da pagina
  const nomePaginaDiv = document.createElement("div");
  nomePaginaDiv.className = "nomePaginaDiv";
  



  //criando nome da pagina label
  const nomePagina = document.createElement("label");

  nomePagina.className = "nomePagina";
  nomePagina.innerHTML = title;
  nomePagina.class = "nomePagina";


  //criando botao mover
  const mover = document.createElement("div");
  mover.className = "mover";
  //      mover.id = contagem;
  mover.innerHTML = '<img class="sec-btn-img" src="img/moverpfvr.png" />';

  //criando botao fechar
  const bt_close = document.createElement("button");
  bt_close.innerHTML =
    '<img class="sec-btn-img" id="" src="img/home/closer.png" />';
  bt_close.addEventListener("mousedown", function (e) {
    //       x = x + 1;
    //       contagem = contagem - 1;
    page.remove();
    //      console.log(contagem);
    // se a página removida estava sendo arrastada, limpa referência
    if (window.draggedPage === page) window.draggedPage = null;
  });
  bt_close.className = "btn-close";

  const main_page = document.createElement("div");
  page.innerHTML = "";
  main_page.className = "main-page";

  // MOVER A PAGINA: guarda referência da página em arraste
  mover.addEventListener(
    "mousedown",
    function (e) {
      e.preventDefault();
      isDown = true;
      // referencia direta ao elemento da página que está sendo movida
      window.draggedPage = page;
      position = [
        page.offsetLeft - e.clientX,
        page.offsetTop - e.clientY,
      ];
      loc = 4;
    },
    true
  );
  const quantPage = document.getElementsByClassName("nomePagina");
  const paginaunica = Array.from(document.querySelectorAll('.nomePagina')).find(element => element.innerHTML === name.title);
//  console.log(paginaunica);
  if (paginaunica){
    const pagetodelete = paginaunica.parentElement.parentElement.parentElement.parentElement
    pagetodelete.remove();
  }else{
      pagesConteiner.appendChild(page);
      page.appendChild(uprline);
      uprline.appendChild(uprInfoDiv);
      uprline.appendChild(uprInterDiv);
      uprInterDiv.appendChild(bt_close);
      page.appendChild(main_page);
      uprInfoDiv.appendChild(nomePaginaDiv);
      nomePaginaDiv.appendChild(nomePagina);
  }
}
  


criarPagina(botaoCalend);
// removed default page creation and findparentid helper