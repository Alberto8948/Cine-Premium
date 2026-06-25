/* ==========================
   BANCO DE DADOS DE FILMES
========================== */

const filmes = [

{
id:1,
nome:"Avatar",
ano:2009,
genero:"Ficção Científica",
classificacao:"12",
duracao:"162 min",
descricao:"Jake Sully embarca em uma jornada pelo planeta Pandora.",
preco:30,
poster:"https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
},

{
id:2,
nome:"Titanic",
ano:1997,
genero:"Drama",
classificacao:"12",
duracao:"195 min",
descricao:"Um romance épico a bordo do navio Titanic.",
preco:25,
poster:"https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
},

{
id:3,
nome:"Vingadores: Ultimato",
ano:2019,
genero:"Ação",
classificacao:"12",
duracao:"181 min",
descricao:"Os heróis restantes enfrentam Thanos.",
preco:35,
poster:"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
},

{
id:4,
nome:"Batman",
ano:2022,
genero:"Ação",
classificacao:"14",
duracao:"176 min",
descricao:"Bruce Wayne investiga crimes em Gotham.",
preco:32,
poster:"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
},

{
id:5,
nome:"Interestelar",
ano:2014,
genero:"Ficção Científica",
classificacao:"10",
duracao:"169 min",
descricao:"Uma missão espacial para salvar a humanidade.",
preco:29,
poster:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
},

{
id:6,
nome:"Jurassic Park",
ano:1993,
genero:"Aventura",
classificacao:"12",
duracao:"127 min",
descricao:"Dinossauros ganham vida em um parque temático.",
preco:24,
poster:"https://picsum.photos/400/600?random=6"
},

{
id:7,
nome:"Harry Potter",
ano:2001,
genero:"Fantasia",
classificacao:"Livre",
duracao:"152 min",
descricao:"O jovem bruxo inicia sua jornada em Hogwarts.",
preco:28,
poster:"https://picsum.photos/400/600?random=7"
},

{
id:8,
nome:"Star Wars",
ano:1977,
genero:"Ficção Científica",
classificacao:"Livre",
duracao:"121 min",
descricao:"Uma aventura épica na galáxia.",
preco:30,
poster:"https://picsum.photos/400/600?random=8"
},

{
id:9,
nome:"Toy Story",
ano:1995,
genero:"Animação",
classificacao:"Livre",
duracao:"81 min",
descricao:"Os brinquedos ganham vida quando ninguém está olhando.",
preco:20,
poster:"https://picsum.photos/400/600?random=9"
},

{
id:10,
nome:"Shrek",
ano:2001,
genero:"Animação",
classificacao:"Livre",
duracao:"90 min",
descricao:"Um ogro vive aventuras inesperadas.",
preco:22,
poster:"https://picsum.photos/400/600?random=10"
}

];

/* ==========================
GERAR FILMES ATÉ 100
========================== */

const nomesExtras = [

"Frozen",
"Rei Leão",
"Deadpool",
"Pantera Negra",
"Matrix",
"Gladiador",
"Top Gun",
"Missão Impossível",
"Homem-Aranha",
"Transformers",
"Duna",
"Coringa",
"Aquaman",
"Thor",
"Capitã Marvel",
"Homem de Ferro",
"Hulk",
"Venom",
"John Wick",
"Sonic",
"Mulan",
"Moana",
"Encanto",
"Aladdin",
"Up",
"Carros",
"Monstros S.A",
"Divertida Mente",
"Procurando Nemo",
"Ratatouille"

];

while(filmes.length < 100){

const id = filmes.length + 1;

const nome =
nomesExtras[
Math.floor(
Math.random() * nomesExtras.length
)
] + " " + id;

filmes.push({

id,

nome,

ano:
1990 +
Math.floor(Math.random()*35),

genero:[
"Ação",
"Drama",
"Comédia",
"Terror",
"Aventura",
"Ficção Científica",
"Animação"
][Math.floor(Math.random()*7)],

classificacao:[
"Livre",
"10",
"12",
"14",
"16",
"18"
][Math.floor(Math.random()*6)],

duracao:
(80 + Math.floor(Math.random()*100))
+ " min",

descricao:
"Uma grande produção cinematográfica cheia de aventura, emoção e entretenimento.",

preco:
20 + Math.floor(Math.random()*25),

poster:
`https://picsum.photos/400/600?random=${id}`

});

}

/* ==========================
ELEMENTOS
========================== */

const moviesContainer =
document.getElementById("moviesContainer");

const searchInput =
document.getElementById("searchInput");

const genreFilter =
document.getElementById("genreFilter");

const priceFilter =
document.getElementById("priceFilter");

const sortFilter =
document.getElementById("sortFilter");

const carouselTrack =
document.getElementById("carouselTrack");

/* ==========================
FAVORITOS
========================== */

let favoritos =
JSON.parse(
localStorage.getItem("favoritos")
) || [];

/* ==========================
RENDERIZAR FILMES
========================== */

function renderMovies(lista){

moviesContainer.innerHTML = "";

lista.forEach(filme => {

const fav =
favoritos.includes(filme.id);

const card =
document.createElement("div");

card.className = "movie-card";

card.innerHTML = `

<img src="${filme.poster}">

<div class="movie-info">

<h3>${filme.nome}</h3>

<p>${filme.genero}</p>

<p>${filme.ano}</p>

<p>${filme.duracao}</p>

<div class="movie-price">
R$ ${filme.preco}
</div>

<div class="movie-buttons">

<button
class="buy-btn"
onclick="abrirCompra(${filme.id})">

Comprar

</button>

<button
class="favorite-btn"
onclick="toggleFavorite(${filme.id})">

${fav ? "❤️" : "🤍"}

</button>

</div>

</div>

`;

moviesContainer.appendChild(card);

});

}

/* ==========================
FAVORITAR
========================== */

function toggleFavorite(id){

if(favoritos.includes(id)){

favoritos =
favoritos.filter(
item => item !== id
);

}else{

favoritos.push(id);

}

localStorage.setItem(
"favoritos",
JSON.stringify(favoritos)
);

document.getElementById(
"favCount"
).innerText =
favoritos.length;

renderMovies(filmes);

}

/* ==========================
PESQUISA
========================== */

searchInput.addEventListener(
"input",
filtrarFilmes
);

/* ==========================
FILTROS
========================== */

genreFilter.addEventListener(
"change",
filtrarFilmes
);

priceFilter.addEventListener(
"change",
filtrarFilmes
);

sortFilter.addEventListener(
"change",
filtrarFilmes
);

function filtrarFilmes(){

let lista = [...filmes];

const busca =
searchInput.value.toLowerCase();

if(busca){

lista = lista.filter(f =>
f.nome.toLowerCase()
.includes(busca)
);

}

if(genreFilter.value){

lista = lista.filter(f =>
f.genero === genreFilter.value
);

}

if(priceFilter.value){

lista = lista.filter(f =>
f.preco <= Number(priceFilter.value)
);

}

if(sortFilter.value === "name"){

lista.sort((a,b)=>
a.nome.localeCompare(b.nome)
);

}

if(sortFilter.value === "price"){

lista.sort((a,b)=>
a.preco - b.preco
);

}

renderMovies(lista);

}

/* ==========================
CARROSSEL DE DESTAQUES
========================== */

function renderCarousel(){

carouselTrack.innerHTML = "";

filmes
.slice(0,10)
.forEach(filme=>{

const card =
document.createElement("div");

card.className =
"carousel-card";

card.innerHTML =

`<img src="${filme.poster}">`;

carouselTrack.appendChild(card);

});

}

/* ==========================
INICIAR
========================== */

document.getElementById(
"favCount"
).innerText =
favoritos.length;

renderMovies(filmes);

renderCarousel();

/* ==========================
MODAL COMPRA
========================== */

const purchaseModal =
document.getElementById("purchaseModal");

const seatsModal =
document.getElementById("seatsModal");

const paymentModal =
document.getElementById("paymentModal");

const ticketModal =
document.getElementById("ticketModal");

let filmeSelecionado = null;
let assentosSelecionados = [];
let assentosOcupados = [];

const ticketPrice =
document.getElementById("ticketPrice");

const purchaseMovieName =
document.getElementById("purchaseMovieName");

/* ==========================
ABRIR COMPRA
========================== */

function abrirCompra(id){

const filme =
filmes.find(f=>f.id===id);

filmeSelecionado = filme;

purchaseMovieName.innerText =
filme.nome;

ticketPrice.innerText =
`R$ ${filme.preco}`;

purchaseModal.style.display =
"flex";

}

/* ==========================
FECHAR MODAIS
========================== */

document
.querySelector(".closePurchase")
.onclick = () =>
purchaseModal.style.display="none";

document
.querySelector(".closeSeats")
.onclick = () =>
seatsModal.style.display="none";

window.onclick = (e)=>{

if(e.target === purchaseModal)
purchaseModal.style.display="none";

if(e.target === seatsModal)
seatsModal.style.display="none";

if(e.target === paymentModal)
paymentModal.style.display="none";

};

/* ==========================
BOTÃO SELECIONAR ASSENTOS
========================== */

document
.getElementById("selectSeatsBtn")
.addEventListener("click",()=>{

purchaseModal.style.display =
"none";

gerarSalaCinema();

seatsModal.style.display =
"flex";

});

/* ==========================
GERAR SALA
========================== */

function gerarSalaCinema(){

const seatGrid =
document.getElementById("seatGrid");

seatGrid.innerHTML = "";

assentosSelecionados = [];

assentosOcupados = [];

while(assentosOcupados.length < 20){

const numero =
Math.floor(Math.random()*100)+1;

if(!assentosOcupados.includes(numero)){

assentosOcupados.push(numero);

}

}

for(let i=1;i<=100;i++){

const seat =
document.createElement("div");

seat.classList.add("seat");

seat.dataset.numero = i;

if(assentosOcupados.includes(i)){

seat.classList.add("occupied");

}else{

seat.classList.add("available");

seat.addEventListener(
"click",
selecionarAssento
);

}

seat.innerHTML = i;

seatGrid.appendChild(seat);

}

atualizarResumoAssentos();

}

/* ==========================
SELECIONAR ASSENTO
========================== */

function selecionarAssento(){

const numero =
Number(this.dataset.numero);

if(
assentosSelecionados.includes(numero)
){

assentosSelecionados =
assentosSelecionados.filter(
a => a !== numero
);

this.classList.remove("selected");
this.classList.add("available");

}else{

assentosSelecionados.push(numero);

this.classList.remove("available");
this.classList.add("selected");

}

atualizarResumoAssentos();

}

/* ==========================
RESUMO ASSENTOS
========================== */

function atualizarResumoAssentos(){

document.getElementById(
"selectedSeats"
).innerText =
assentosSelecionados.join(", ");

document.getElementById(
"seatCount"
).innerText =
assentosSelecionados.length;

const total =
assentosSelecionados.length *
filmeSelecionado.preco;

document.getElementById(
"seatTotal"
).innerText =
total.toFixed(2);

}

/* ==========================
CONTINUAR PAGAMENTO
========================== */

document
.getElementById("continuePayment")
.addEventListener("click",()=>{

if(
assentosSelecionados.length===0
){

alert(
"Selecione pelo menos um assento."
);

return;

}

seatsModal.style.display =
"none";

paymentModal.style.display =
"flex";

iniciarTimerPix();

});

/* ==========================
SELEÇÃO DE MÉTODO
========================== */

const botoesPagamento =
document.querySelectorAll(
".paymentBtn"
);

const pixArea =
document.getElementById("pixArea");

const cardArea =
document.getElementById("cardArea");

cardArea.style.display =
"none";

botoesPagamento.forEach(btn=>{

btn.addEventListener("click",()=>{

botoesPagamento.forEach(
b=>b.classList.remove("active")
);

btn.classList.add("active");

const metodo =
btn.dataset.method;

if(metodo==="pix"){

pixArea.style.display =
"flex";

cardArea.style.display =
"none";

}else{

pixArea.style.display =
"none";

cardArea.style.display =
"flex";

}

});

});

/* ==========================
TIMER PIX
========================== */

let pixTimer;

function iniciarTimerPix(){

clearInterval(pixTimer);

let tempo = 600;

pixTimer =
setInterval(()=>{

const min =
Math.floor(tempo/60);

const seg =
tempo%60;

document.getElementById(
"timer"
).innerText =

`${String(min)
.padStart(2,"0")}:${String(seg)
.padStart(2,"0")}`;

tempo--;

if(tempo < 0){

clearInterval(pixTimer);

document.getElementById(
"timer"
).innerText =
"EXPIRADO";

}

},1000);

}

/* ==========================
MÁSCARAS CARTÃO
========================== */

const cardNumber =
document.getElementById(
"cardNumber"
);

cardNumber.addEventListener(
"input",
e=>{

let valor =
e.target.value
.replace(/\D/g,"")
.substring(0,16);

valor =
valor.replace(
/(\d{4})(?=\d)/g,
"$1 "
);

e.target.value = valor;

});

const cardDate =
document.getElementById(
"cardDate"
);

cardDate.addEventListener(
"input",
e=>{

let valor =
e.target.value
.replace(/\D/g,"")
.substring(0,4);

if(valor.length>2){

valor =
valor.slice(0,2)
+
"/"
+
valor.slice(2);

}

e.target.value =
valor;

});

const cardCVV =
document.getElementById(
"cardCVV"
);

cardCVV.addEventListener(
"input",
e=>{

e.target.value =
e.target.value
.replace(/\D/g,"")
.substring(0,3);

});

/* ==========================
PIX PAGAMENTO
========================== */

document
.getElementById("simulatePix")
.addEventListener(
"click",
()=>{

const btn =
document.getElementById(
"simulatePix"
);

btn.innerText =
"Processando...";

setTimeout(()=>{

btn.innerText =
"Pagamento Aprovado";

alert(
"Pagamento aprovado com sucesso!"
);

gerarIngresso();

},2500);

});

/* ==========================
CARTÃO PAGAMENTO
========================== */

document
.getElementById("finishCard")
.addEventListener(
"click",
()=>{

const nome =
document.getElementById(
"cardName"
).value;

const numero =
document.getElementById(
"cardNumber"
).value;

if(
nome==="" ||
numero.length < 19
){

alert(
"Preencha os dados do cartão."
);

return;

}

const btn =
document.getElementById(
"finishCard"
);

btn.innerText =
"Analisando pagamento...";

setTimeout(()=>{

btn.innerText =
"Pagamento Aprovado";

alert(
"Compra aprovada!"
);

gerarIngresso();

},2500);

});

/* ==========================
INGRESSO DIGITAL
========================== */

function gerarCodigoPedido(){

return "CP" +
Date.now() +
Math.floor(Math.random()*9999);

}

function gerarSala(){

return Math.floor(
Math.random()*10
)+1;

}

/* ==========================
GERAR INGRESSO
========================== */

function gerarIngresso(){

paymentModal.style.display =
"none";

ticketModal.style.display =
"flex";

const horario =
document.getElementById(
"sessionTime"
).value;

const total =
assentosSelecionados.length *
filmeSelecionado.preco;

const pedido =
gerarCodigoPedido();

const sala =
gerarSala();

const qrFake =
`
████████████
██ ▄▄▄▄▄ ██
██ ███ █ ██
██ ▀▀▀ █ ██
████████████
`;

const ticket = {

pedido,
filme:filmeSelecionado.nome,
sala,
horario,
assentos:assentosSelecionados,
valor:total,
data:new Date().toLocaleString()

};

salvarHistorico(ticket);

document.getElementById(
"ticketContent"
).innerHTML =

`
<h3>${filmeSelecionado.nome}</h3>

<hr><br>

<p>
<b>Pedido:</b>
${pedido}
</p>

<p>
<b>Sala:</b>
${sala}
</p>

<p>
<b>Horário:</b>
${horario}
</p>

<p>
<b>Assentos:</b>
${assentosSelecionados.join(", ")}
</p>

<p>
<b>Quantidade:</b>
${assentosSelecionados.length}
</p>

<p>
<b>Valor Pago:</b>
R$ ${total.toFixed(2)}
</p>

<p>
<b>Data:</b>
${new Date().toLocaleString()}
</p>

<br>

<pre style="
font-size:12px;
background:#111;
padding:15px;
border-radius:10px;
overflow:auto;
">
${qrFake}
</pre>

`;

}

/* ==========================
LOCAL STORAGE
========================== */

function salvarHistorico(ticket){

let historico =

JSON.parse(
localStorage.getItem(
"historicoIngressos"
)
) || [];

historico.push(ticket);

localStorage.setItem(

"historicoIngressos",

JSON.stringify(historico)

);

}

/* ==========================
VER HISTÓRICO
========================== */

function listarHistorico(){

const historico =

JSON.parse(
localStorage.getItem(
"historicoIngressos"
)
) || [];

console.table(historico);

}

/* ==========================
DOWNLOAD PDF
========================== */

document
.getElementById(
"downloadPDF"
)
.addEventListener(
"click",
baixarIngressoPDF
);

function baixarIngressoPDF(){

const conteudo =

document.getElementById(
"ticketContent"
).innerText;

const janela =
window.open(
"",
"_blank"
);

janela.document.write(`

<html>

<head>

<title>
Ingresso Digital
</title>

<style>

body{
font-family:Arial;
padding:30px;
}

h1{
text-align:center;
}

.ticket{
border:2px dashed #000;
padding:20px;
border-radius:10px;
}

</style>

</head>

<body>

<h1>
Cine Premium
</h1>

<div class="ticket">

<pre>

${conteudo}

</pre>

</div>

<script>

window.onload = function(){

window.print();

};

</script>

</body>

</html>

`);

janela.document.close();

}

/* ==========================
BOTÃO IMPRIMIR
========================== */

window.addEventListener(
"beforeprint",
()=>{

console.log(
"Imprimindo ingresso..."
);

});

/* ==========================
COPIAR PIX
========================== */

const pixCode =
document.getElementById(
"pixCode"
);

pixCode.addEventListener(
"click",
()=>{

pixCode.select();

document.execCommand(
"copy"
);

alert(
"PIX copiado!"
);

});

/* ==========================
BOTÃO FAVORITOS
========================== */

document
.getElementById(
"favoritesBtn"
)
.addEventListener(
"click",
()=>{

const lista = filmes.filter(

f => favoritos.includes(f.id)

);

if(lista.length===0){

alert(
"Nenhum favorito."
);

return;

}

renderMovies(lista);

});

/* ==========================
BOTÃO HERO
========================== */

const heroBtn =
document.querySelector(
".hero-btn"
);

heroBtn.addEventListener(
"click",
()=>{

document
.getElementById(
"filmes"
)
.scrollIntoView({

behavior:"smooth"

});

});

/* ==========================
CARROSSEL AUTO
========================== */

setInterval(()=>{

carouselTrack.scrollBy({

left:300,

behavior:"smooth"

});

if(

carouselTrack.scrollLeft +

carouselTrack.clientWidth >=

carouselTrack.scrollWidth

){

carouselTrack.scrollTo({

left:0,

behavior:"smooth"

});

}

},4000);

/* ==========================
BOTÕES DO CARROSSEL
========================== */

const leftBtn =
document.querySelector(
".carousel-btn.left"
);

const rightBtn =
document.querySelector(
".carousel-btn.right"
);

leftBtn.addEventListener(
"click",
()=>{

carouselTrack.scrollBy({

left:-400,

behavior:"smooth"

});

});

rightBtn.addEventListener(
"click",
()=>{

carouselTrack.scrollBy({

left:400,

behavior:"smooth"

});

});

/* ==========================
FECHAR INGRESSO
========================== */

ticketModal.addEventListener(
"click",
e=>{

if(e.target===ticketModal){

ticketModal.style.display=
"none";

}

});

/* ==========================
MENSAGEM DE BOAS-VINDAS
========================== */

setTimeout(()=>{

console.log(
"%c🎬 Bem-vindo ao Cine Premium",
"color:gold;font-size:18px;font-weight:bold;"
);

},1000);

/* ==========================
ESTATÍSTICAS
========================== */

console.log(
"Filmes cadastrados:",
filmes.length
);

console.log(
"Favoritos:",
favoritos.length
);

/* ==========================
SISTEMA FINALIZADO
========================== */

console.log(
"✅ Cine Premium carregado com sucesso!"
);