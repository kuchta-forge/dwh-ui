import { environments, markets, workflowRef } from "./configuration.js";

function marketCard({ code, name }) {
  return `
    <section class="market-card" aria-labelledby="market-${code}">
      <div class="market-header">
        <svg class="flag" aria-hidden="true"><use href="./assets/flags.svg#${code}"></use></svg>
        <h3 id="market-${code}">${code.toUpperCase()} <span>${name}</span></h3>
        <label class="market-toggle">
          <input type="checkbox" class="market-checkbox" aria-label="Select all ${name} environments">
          All
        </label>
      </div>
      <div class="environment-options">
        ${environments.map((environment) => `
          <label class="environment">
            <input type="checkbox" name="${code}_${environment}" data-environment="${environment}"
              aria-label="${code.toUpperCase()} ${environment.toUpperCase()}">
            ${environment.toUpperCase()}
          </label>
        `).join("")}
      </div>
    </section>
  `;
}

export function initializeDeployment() {
  const form = document.querySelector("#deployment-form");
  const marketList = form.querySelector("#markets");
  marketList.innerHTML = markets.map(marketCard).join("");

  const marketGroups = [...marketList.querySelectorAll(".market-card")].map((card) => ({
    toggle: card.querySelector(".market-checkbox"),
    targets: [...card.querySelectorAll("[data-environment]")],
  }));
  const targets = marketGroups.flatMap((group) => group.targets);
  const count = form.querySelector("#selected-count");
  const action = form.querySelector("#deployment-action");
  const preview = document.querySelector("#preview");
  const payload = preview.querySelector("#preview-payload");
  const copyStatus = preview.querySelector("#copy-status");

  function updateSelection() {
    for (const { toggle, targets: groupTargets } of marketGroups) {
      toggle.checked = groupTargets.every((target) => target.checked);
      toggle.indeterminate = !toggle.checked && groupTargets.some((target) => target.checked);
    }

    const selected = targets.filter((target) => target.checked).length;
    count.value = `${selected} of ${targets.length} environments selected`;
    action.disabled = selected === 0;
    action.textContent = form.elements.operation.value === "plan" ? "Generate plan" : "Run validation";
    preview.hidden = true;
    copyStatus.textContent = "";
  }

  for (const { toggle, targets: groupTargets } of marketGroups) {
    toggle.addEventListener("change", () => {
      for (const target of groupTargets) target.checked = toggle.checked;
    });
  }

  form.addEventListener("change", updateSelection);

  form.querySelector(".selection-tools").addEventListener("click", (event) => {
    const selection = event.target.dataset.selection;
    if (!selection) return;

    for (const target of targets) {
      if (selection === "clear") target.checked = false;
      if (selection === "all" || selection === target.dataset.environment) target.checked = true;
    }
    updateSelection();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = targets.filter((target) => target.checked);
    if (selected.length === 0) return;

    const operation = form.querySelector('input[name="operation"]:checked');
    preview.querySelector("#preview-operation").textContent = operation.labels[0].textContent.trim();
    preview.querySelector("#preview-targets").textContent = selected.map((target) => target.getAttribute("aria-label")).join(", ");
    const inputs = Object.fromEntries(targets.map((target) => [target.name, target.checked]));
    payload.textContent = JSON.stringify({ ref: workflowRef, inputs }, null, 2);
    copyStatus.textContent = "";
    preview.hidden = false;
    preview.querySelector("#preview-title").focus();
  });

  preview.querySelector("#copy-payload").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(payload.textContent);
      copyStatus.textContent = "JSON copied to clipboard.";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(payload);
      copyStatus.textContent = "Clipboard access is unavailable. Use your keyboard to copy the selected JSON.";
    }
  });

  updateSelection();
}
