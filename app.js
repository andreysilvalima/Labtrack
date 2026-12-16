"use strict";

// LabTrack: controle simples de equipamentos de laboratório.
// Os dados ficam no localStorage do navegador, sem servidor.

const CHAVE = "labtrack-equipamentos";

const exemplos = [
  { id: 1, tipo: "Roteador", modelo: "Roteador dual band (exemplo)", serie: "SN-EX-001", status: "Aguardando teste", observacao: "Reset de fábrica feito" },
  { id: 2, tipo: "ONT", modelo: "ONT GPON (exemplo)", serie: "SN-EX-002", status: "Em restauração", observacao: "Atualizando firmware" },
  { id: 3, tipo: "Câmera", modelo: "Câmera IP (exemplo)", serie: "SN-EX-003", status: "Aprovado", observacao: "Imagem e rede testadas" },
];

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(salvo) ? salvo : [...exemplos];
  } catch {
    return [...exemplos];
  }
}

let equipamentos = carregar();

const $ = (id) => document.getElementById(id);

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(equipamentos));
}

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

function filtrar() {
  const termo = $("busca").value.trim().toLowerCase();
  const status = $("filtro-status").value;
  return equipamentos.filter((item) => {
    const combinaTexto =
      !termo ||
      item.modelo.toLowerCase().includes(termo) ||
      item.serie.toLowerCase().includes(termo);
    const combinaStatus = !status || item.status === status;
    return combinaTexto && combinaStatus;
  });
}

function atualizarResumo() {
  $("total").textContent = equipamentos.length;
  $("aguardando").textContent = equipamentos.filter((i) => i.status === "Aguardando teste").length;
  $("restaurando").textContent = equipamentos.filter((i) => i.status === "Em restauração").length;
  $("aprovados").textContent = equipamentos.filter((i) => i.status === "Aprovado").length;
}

function renderizar() {
  const visiveis = filtrar();
  $("vazio").hidden = visiveis.length > 0;
  $("lista").innerHTML = visiveis
    .map(
      (item) => `
      <article class="item">
        <div class="info">
          <strong>${escapar(item.tipo)} — ${escapar(item.modelo)}</strong>
          <span>Série ${escapar(item.serie)}${item.observacao ? " · " + escapar(item.observacao) : ""}</span>
        </div>
        <span class="etiqueta">${escapar(item.status)}</span>
        <select data-status="${item.id}" aria-label="Mudar status de ${escapar(item.modelo)}">
          ${["Aguardando teste", "Em restauração", "Aprovado", "Reprovado"]
            .map((s) => `<option value="${s}" ${s === item.status ? "selected" : ""}>${s}</option>`)
            .join("")}
        </select>
        <button class="excluir" type="button" data-excluir="${item.id}">Excluir</button>
      </article>`
    )
    .join("");
  atualizarResumo();
}

$("formulario").addEventListener("submit", (evento) => {
  evento.preventDefault();
  equipamentos.unshift({
    id: Date.now(),
    tipo: $("tipo").value,
    modelo: $("modelo").value.trim(),
    serie: $("serie").value.trim(),
    status: $("status").value,
    observacao: $("observacao").value.trim(),
  });
  salvar();
  evento.target.reset();
  renderizar();
});

$("lista").addEventListener("change", (evento) => {
  const id = Number(evento.target.dataset.status);
  if (!id) return;
  const item = equipamentos.find((i) => i.id === id);
  if (item) {
    item.status = evento.target.value;
    salvar();
    renderizar();
  }
});

$("lista").addEventListener("click", (evento) => {
  const id = Number(evento.target.dataset.excluir);
  if (!id) return;
  equipamentos = equipamentos.filter((i) => i.id !== id);
  salvar();
  renderizar();
});

$("busca").addEventListener("input", renderizar);
$("filtro-status").addEventListener("change", renderizar);

$("exportar").addEventListener("click", () => {
  const linhas = [
    ["tipo", "modelo", "serie", "status", "observacao"],
    ...equipamentos.map((i) => [i.tipo, i.modelo, i.serie, i.status, i.observacao]),
  ];
  const csv = linhas
    .map((linha) => linha.map((campo) => `"${String(campo ?? "").replaceAll('"', '""')}"`).join(";"))
    .join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "labtrack-equipamentos.csv";
  link.click();
  URL.revokeObjectURL(url);
});

renderizar();
