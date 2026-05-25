function converter() {
  const valor = parseFloat(document.getElementById("valor").value);
  const tipo = document.getElementById("tipo").value;

  if (!valor) {
    alert("Digite um valor!");
    return;
  }

  let resultado;
  let texto;

  if (tipo === "BRL-USD") {
    resultado = valor / 4.95;
    texto = `${valor} BRL = ${resultado.toFixed(2)} USD`;
  } else {
    resultado = valor * 4.95;
    texto = `${valor} USD = ${resultado.toFixed(2)} BRL`;
  }

  document.getElementById("resultado").innerText = texto;
}