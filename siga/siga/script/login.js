const conteiner = document.createElement("div");
conteiner.id = "conteiner";
conteiner.className = "conteiner";
conteiner.style.height = '100dvh';
conteiner.style.display = 'flex';
conteiner.style.justifyContent = "center";
body.appendChild(conteiner);


//conteiner.style.justifyContent = "top";
//conteiner.style.alignItems = "end";
//Center Login Index

const logincenterdiv = document.createElement('div');
logincenterdiv.className = "logincenterdiv"
logincenterdiv.style.display = "flex";
logincenterdiv.style.position = "relative";
logincenterdiv.style.flexDirection = 'column';
logincenterdiv.style.justifySelf = "center"
logincenterdiv.style.alignSelf = "center";
logincenterdiv.style.height = '50dvh';
//logincenterdiv.style.top = '25dvh';
logincenterdiv.style.border = "lightblue solid 1px";
logincenterdiv.style.boxShadow = "-1px 10px 4.0dvb rgba(10, 46, 48, 0.35)";

conteiner.appendChild(logincenterdiv);

//div logo
const loginlogodiv = logincenterdiv.style.display = "flex";
logincenterdiv.style.position = "relative";

const loginlogoimagarea = document.createElement('div');
const loginlogoimag= document.createElement('img');


const loginInputDiv = document.createElement("div");
// PARTE INTERNA - INPUTS 
const loginUserInputArea = document.createElement("div");
const loginUserLableArea =  document.createElement("div");
const loginUserLable =  document.createElement("label");

const loginPWInputArea = document.createElement("div");
const loginPWLable =  document.createElement("label");
const loginPWInput = document.createElement("input");
const LoginButton = document.createElement("button")



/*
div1
div2
div3
div4*/