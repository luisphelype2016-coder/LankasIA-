function analisar(){

    const texto = document.getElementById("dados").value;

    const valores = texto
        .split(",")
        .map(v => Number(v.trim()))
        .filter(v => !isNaN(v));

    if(valores.length === 0){

        alert("Digite números válidos.");
        return;

    }

    const total = valores.reduce((a,b)=>a+b,0);

    const media = total / valores.length;

    const maior = Math.max(...valores);

    const menor = Math.min(...valores);

    const crescimento = ((maior-menor)/menor*100).toFixed(1);

    // CARDS

    document.getElementById("faturamento")
        .innerText = "R$ " + total.toLocaleString();

    document.getElementById("vendas")
        .innerText = valores.length;

    document.getElementById("media")
        .innerText = "R$ " + media.toFixed(2);

    document.getElementById("crescimento")
        .innerText = crescimento + "%";

    // RESUMO IA

    let tendencia = "";

    if(media > 2000){

        tendencia = "As vendas estão em um nível MUITO ALTO.";

    }else if(media > 1000){

        tendencia = "As vendas estão em um bom crescimento.";

    }else{

        tendencia = "As vendas estão abaixo do ideal.";

    }

    document.getElementById("resultado").innerHTML = `

        <h2>Resumo Inteligente</h2>

        <p>
        Foram analisados <strong>${valores.length}</strong> registros.
        O faturamento total foi de <strong>R$ ${total.toLocaleString()}</strong>.
        O maior valor registrado foi <strong>R$ ${maior}</strong>
        e o menor foi <strong>R$ ${menor}</strong>.
        </p>

        <br>

        <p>
        A média das vendas ficou em
        <strong>R$ ${media.toFixed(2)}</strong>.
        ${tendencia}
        </p>

    `;

    // IA TEXT

    document.getElementById("iaText").innerText = `
    A IA detectou uma variação de ${crescimento}% entre os dados.
    Recomenda-se investir mais nos períodos de maior venda e criar campanhas para os períodos mais fracos.
    `;

    // CHART

    const chart = document.getElementById("chart");

    chart.innerHTML = "";

    valores.forEach((valor,index)=>{

        const bar = document.createElement("div");

        bar.classList.add("bar");

        bar.style.height = (valor / maior * 100) + "%";

        bar.innerHTML = `<span>${index+1}</span>`;

        chart.appendChild(bar);

    });

}

const formulario = document.getElementById("clienteForm");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    // VALORES
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const total = document.getElementById("totalGasto").value;

    // DATA
    const data = new Date().toLocaleDateString("pt-BR");

    // PEGAR A TABLE
    const tabela = document.getElementById("tabelaClientes");

    // CRIAR LINHA
    const novaLinha = tabela.insertRow();

    // CRIAR COLUNAS
    const colNome = novaLinha.insertCell(0);
    const colEmail = novaLinha.insertCell(1);
    const colData = novaLinha.insertCell(2);
    const colTotal = novaLinha.insertCell(3);

    // INSERIR DADOS
    colNome.innerHTML = nome;
    colEmail.innerHTML = email;
    colData.innerHTML = data;
    colTotal.innerHTML = `R$ ${Number(total).toFixed(2)}`;

    // LIMPAR FORM
    formulario.reset();

})

function salvarCliente(cliente){

    const clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    clientes.push(cliente);

    localStorage.setItem("clientes", JSON.stringify(clientes));

}







const canvas = document.getElementById("grafico");
const ctx = canvas.getContext("2d");

canvas.width = 750;
canvas.height = 400;

const dados = [80, 120, 90, 170, 140, 220, 190];
const labels = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"];

const largura = canvas.width;
const altura = canvas.height;

const padding = 50;
const espacamento = (largura - padding * 2) / (dados.length - 1);

const maxValor = Math.max(...dados);

// FUNDO
ctx.fillStyle = "#111827";
ctx.fillRect(0,0,largura,altura);

// LINHAS DO GRID
ctx.strokeStyle = "rgba(255,255,255,0.1)";
ctx.lineWidth = 1;

for(let i=0;i<5;i++){
    let y = padding + ((altura - padding*2)/4)*i;

    ctx.beginPath();
    ctx.moveTo(padding,y);
    ctx.lineTo(largura-padding,y);
    ctx.stroke();
}

// EIXO X
ctx.fillStyle = "white";
ctx.font = "14px Arial";

labels.forEach((label,index)=>{
    let x = padding + espacamento * index;
    ctx.fillText(label, x - 10, altura - 15);
});

// LINHA
ctx.beginPath();
ctx.strokeStyle = "#ff4d8d";
ctx.lineWidth = 4;

dados.forEach((valor,index)=>{

    let x = padding + espacamento * index;

    let y = altura - padding - (valor/maxValor)*(altura-padding*2);

    if(index === 0){
        ctx.moveTo(x,y);
    }else{
        ctx.lineTo(x,y);
    }
});

ctx.stroke();

// BOLINHAS
dados.forEach((valor,index)=>{

    let x = padding + espacamento * index;

    let y = altura - padding - (valor/maxValor)*(altura-padding*2);

    ctx.beginPath();
    ctx.arc(x,y,6,0,Math.PI*2);
    ctx.fillStyle = "#ff4d8d";
    ctx.fill();

    // valor
    ctx.fillStyle = "white";
    ctx.fillText(valor, x - 10, y - 15);
});