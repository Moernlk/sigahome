class BaseButtonIndex {

  constructor(title, redirect, img, side, sbt, x, y) {
    this.title = title;
    this.x = x;
    this.y = y;
    this.redirect = redirect ?? undefined;
    this.img = img ?? null;
    this.side = side ?? undefined;
    this.sbt = sbt ?? null;
    
    this.position = { x: this.x ?? undefined, y: this.y  ?? undefined};
  }
}
let topbuttonY = '6dvh';

let botaoMatr = new BaseButtonIndex((title = "Matricula"),(redirect = "criarPagina(botaoMatr)"),(img = "img/comand-center/home/matricula.png"),(side = "1"),(sbt = 0));

//BOTAO USER
let botaoUser = new BaseButtonIndex((title = "User Profile"),(redirect = ""),(img = "img/comand-center/home/user.png"),(side = "3"),(sbt = 2));

let botaoConfig = new BaseButtonIndex((title = "Pessoal"),(redirect = "criarPagina(botaoConfig)"),(img = "img/comand-center/home/noticias.png"));
let botaoSair = new BaseButtonIndex((title = "Logout"),(redirect = "login.html"),(img = "img/comand-center/home/closer.png"));

//BOTAO AGENDA
let botaoAgenda = new BaseButtonIndex((title = "Agenda"),(redirect = ""),(img = "img/comand-center/agenda/agenda.png"),(side = "2"),(sbt = 4));

let botaoCalend = new BaseButtonIndex((title = "Calendário"),(redirect ="criarPagina(botaoCalend)"),(img = "img/comand-center/agenda/calendario.png"));
let botaoProvas = new BaseButtonIndex((title = "Provas"),(redirect = "criarPagina(botaoProvas)"),(img = "img/comand-center/agenda/provas.png"));
let botaoTarefas = new BaseButtonIndex((title = "Taréfas"),(redirect = "criarPagina(botaoTarefas)"),(img = "img/comand-center/agenda/editar-calendario.png"));
let botaotime = new BaseButtonIndex((title = "Horários"),(redirect = "criarPagina(botaotime)"),(img = "img/comand-center/agenda/horarios.png"));

//BOTAO PROGRESSO
let botaoProgresso = new BaseButtonIndex((title = "Progresso"),(redirect = ""),(img = "img/comand-center/progresso/progress.png"),(side = "2"),(sbt = 4));



let botaoNotas = new BaseButtonIndex((title = "Notas"),(redirect = "criarPagina(botaoNotas)"),(img = "img/comand-center/progresso/10.png"));
let botaoFaltas = new BaseButtonIndex((title = "Faltas"),(redirect = "criarPagina(botaoFaltas)"),(img = "img/comand-center/progresso/faltas.png"));
let botaoHistorico = new BaseButtonIndex((title = "Histórico"),(redirect = "criarPagina(botaoHistorico)"),(img = "img/comand-center/progresso/historico.png"));
let botaoMaterias = new BaseButtonIndex((title = "Matérias"),(redirect = "criarPagina(botaoMaterias)"),(img = "img/comand-center/progresso/materias.png"));


//BORAO RECURSOS
let botaoRecursos = new BaseButtonIndex((title = "Recursos"), (redirect = ""), (img = "img/comand-center/recursos/recursos.png"), (side = "2"),(sbt = 3));



let botaoBiblio = new BaseButtonIndex((title = "Biblioteca"),(redirect = "criarPagina(botaoBiblio)"),(img = "img/comand-center/recursos/library.png"));
let botaoSecret = new BaseButtonIndex((title = "Secretaria"),(redirect = "criarPagina(botaoSecret)"),(img = "img/comand-center/recursos/secretaria.png"));
let botaoextraC = new BaseButtonIndex((title = "Extra Curriculares"),(redirect = "criarPagina(botaoextraC)"),(img = "img/comand-center/recursos/extraCurricular1.png"));





