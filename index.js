const models = window.MODELS;
const $ = (selector) => document.querySelector(selector);
const reliable = (model, threshold) => model.r2 !== null && model.r2 >= threshold;
// Scores far below zero are printed as powers of ten, not as 24 digits.
const score = (r2) => (r2 === null ? "none" : r2 < -1000 ? r2.toExponential(1) : r2.toFixed(2));

function cell(row, text, tag = "td") {
  const element = document.createElement(tag);
  element.textContent = text;
  if (tag === "th") element.scope = "row";
  row.append(element);
}

function update() {
  const threshold = Number($("#threshold").value);
  const pillar = $("#pillar").value;
  const considered = models.filter((model) => !pillar || model.pillar === pillar);
  const passing = considered.filter((model) => reliable(model, threshold));

  $("#threshold-value").textContent = threshold.toFixed(2);
  $("#passing").textContent = passing.length;
  $("#considered").textContent = considered.length;
  $("#rows").replaceChildren(
    ...passing.map((model) => {
      const row = document.createElement("tr");
      cell(row, model.name, "th");
      cell(row, model.pillar);
      cell(row, score(model.r2));
      return row;
    }),
  );
}

$("[data-count=all]").textContent = models.length;
$("[data-count=reliable]").textContent = models.filter((m) => reliable(m, 0.7)).length;
$("[data-count=unusable]").textContent = models.filter((m) => !(m.r2 >= 0)).length;

$("#pillars").replaceChildren(
  ...["Environment", "Social", "Governance"].map((pillar) => {
    const inPillar = models.filter((m) => m.pillar === pillar);
    const passing = inPillar.filter((m) => reliable(m, 0.7)).length;
    const item = document.createElement("li");
    item.innerHTML = `<span></span><meter min="0"></meter><span></span>`;
    const [name, meter, count] = item.children;
    name.textContent = pillar;
    meter.max = inPillar.length;
    meter.value = passing;
    meter.setAttribute("aria-label", `${pillar}: ${passing} of ${inPillar.length} reliable`);
    count.textContent = `${passing} of ${inPillar.length}`;
    return item;
  }),
);

const worst = models.filter((m) => m.r2 !== null).at(-1);
$("#worst").textContent = `The worst model here, “${worst.name}”, scores R² ${score(worst.r2)}. Predicting the average every time would do far better, so the app shows no forecast for it.`;

$("form").addEventListener("input", update);
$("form").addEventListener("submit", (event) => event.preventDefault());
update();
