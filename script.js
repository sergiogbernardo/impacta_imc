// pegando os elementos da pagina pelo id
var form = document.getElementById("form-imc");
var divResultado = document.getElementById("resultado");

// quando clicar em calcular
form.addEventListener("submit", function (e) {
  e.preventDefault(); // pra nao recarregar a pagina

  var peso = parseFloat(document.getElementById("peso").value);
  var altura = parseFloat(document.getElementById("altura").value);

  // validacao basica
  if (altura <= 0 || peso <= 0) {
    alert("Peso e altura precisam ser maiores que zero.");
    return;
  }

  // formula do imc: peso por altura ao quadrado
  var imc = peso / (altura * altura);
  var categoria = classificar(imc);

  // mostra o resultado na tela
  divResultado.className = "resultado " + categoria.classe;
  divResultado.innerHTML =
    "<p>Seu IMC é:</p>" +
    "<p class='valor'>" + imc.toFixed(1) + " kg/m²</p>" +
    "<p class='categoria'>" + categoria.nome + "</p>";

  divResultado.classList.remove("escondido");
});

// regras IMC
function classificar(imc) {
  if (imc < 18.5) {
    return { nome: "Magreza", classe: "magreza" };
  }
  if (imc < 24.9) {
    return { nome: "Normal", classe: "normal" };
  }
  if (imc <= 30) {
    return { nome: "Sobrepeso", classe: "sobrepeso" };
  }
  return { nome: "Obesidade", classe: "obesidade" };
}
