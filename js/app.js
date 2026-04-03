(function () {
  const cfg = window.KITCHEN_CONFIG;
  const steps = cfg.steps;
  const currency = cfg.currency || "USD";

  /** @type {Record<string, string>} */
  let selections = {};
  let visibleIndex = 0;

  const el = {
    panel: document.getElementById("stepPanel"),
    progressFill: document.getElementById("progressFill"),
    stepCounter: document.getElementById("stepCounter"),
    stepTitle: document.getElementById("stepTitle"),
    runningTotal: document.getElementById("runningTotal"),
    btnBack: document.getElementById("btnBack"),
    btnNext: document.getElementById("btnNext"),
    summaryScreen: document.getElementById("summaryScreen"),
    finalTotal: document.getElementById("finalTotal"),
    summaryList: document.getElementById("summaryList"),
    btnPrintPdf: document.getElementById("btnPrintPdf"),
    btnEmail: document.getElementById("btnEmail"),
    btnRestart: document.getElementById("btnRestart"),
    printRoot: document.getElementById("printRoot"),
    printDate: document.getElementById("printDate"),
    printTotal: document.getElementById("printTotal"),
    printList: document.getElementById("printList"),
  };

  function formatMoney(n) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  }

  function getVisibleSteps() {
    return steps.filter((s) => {
      if (!s.showWhen) return true;
      const v = selections[s.showWhen.stepId];
      return v === s.showWhen.equals;
    });
  }

  function selectionKey(step, group) {
    return group ? `${step.id}.${group.id}` : step.id;
  }

  function findOption(step, group, optionId) {
    const list = group ? group.options : step.options;
    return list.find((o) => o.id === optionId);
  }

  function clearDependents(changedStepId, newValue) {
    if (changedStepId === "backsplash" && newValue !== "tile") {
      delete selections.backsplashPattern;
    }
    if (changedStepId === "flooring" && newValue !== "fl-rep") {
      delete selections.flooringMaterial;
    }
    clampVisibleIndex();
  }

  function clampVisibleIndex() {
    const vis = getVisibleSteps();
    if (visibleIndex >= vis.length) {
      visibleIndex = Math.max(0, vis.length - 1);
    }
  }

  function computeTotal() {
    let total = 0;
    const vis = getVisibleSteps();
    for (const step of vis) {
      if (step.type === "single") {
        const id = selections[step.id];
        if (!id) continue;
        const o = findOption(step, null, id);
        if (o) total += o.price;
      } else if (step.type === "groups") {
        for (const g of step.groups) {
          const id = selections[selectionKey(step, g)];
          if (!id) continue;
          const o = findOption(step, g, id);
          if (o) total += o.price;
        }
      }
    }
    return total;
  }

  function summarizeLines() {
    const lines = [];
    const vis = getVisibleSteps();
    for (const step of vis) {
      if (step.type === "single") {
        const id = selections[step.id];
        if (!id) continue;
        const o = findOption(step, null, id);
        if (!o) continue;
        lines.push({ label: step.title, value: o.label, price: o.price });
      } else if (step.type === "groups") {
        for (const g of step.groups) {
          const id = selections[selectionKey(step, g)];
          if (!id) continue;
          const o = findOption(step, g, id);
          if (!o) continue;
          lines.push({
            label: `${step.title} — ${g.label}`,
            value: o.label,
            price: o.price,
          });
        }
      }
    }
    return lines;
  }

  function currentStep() {
    const vis = getVisibleSteps();
    return vis[visibleIndex] || null;
  }

  function updateProgressUI() {
    const vis = getVisibleSteps();
    const n = vis.length;
    const step = vis[visibleIndex];
    const pct = n ? ((visibleIndex + 1) / n) * 100 : 0;
    el.progressFill.style.width = `${pct}%`;
    el.stepCounter.textContent = `Step ${visibleIndex + 1} of ${n}`;
    el.stepTitle.textContent = step ? step.title : "—";
  }

  function pulseTotal() {
    el.runningTotal.classList.remove("pulse");
    void el.runningTotal.offsetWidth;
    el.runningTotal.classList.add("pulse");
  }

  function updateTotalDisplay() {
    const t = computeTotal();
    el.runningTotal.textContent = formatMoney(t);
  }

  function renderStep() {
    const step = currentStep();
    el.panel.innerHTML = "";
    if (!step) return;

    if (step.description) {
      const p = document.createElement("p");
      p.className = "step-description";
      p.textContent = step.description;
      el.panel.appendChild(p);
    }

    const hint = document.createElement("p");
    hint.className = "step-skip-hint";
    hint.textContent =
      "Optional — Continue skips this step. Only selected options are included in the total.";
    el.panel.appendChild(hint);

    if (step.type === "single") {
      const grid = document.createElement("div");
      grid.className = "option-grid";
      grid.setAttribute("role", "listbox");
      grid.setAttribute("aria-label", step.title);
      for (const o of step.options) {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "option-tile";
        tile.setAttribute("role", "option");
        tile.setAttribute("aria-selected", selections[step.id] === o.id ? "true" : "false");
        if (selections[step.id] === o.id) tile.classList.add("is-selected");

        const thumb = document.createElement("div");
        thumb.className = "option-thumb";
        thumb.style.backgroundImage = `url(${o.img})`;

        const body = document.createElement("div");
        body.className = "option-body";
        const lab = document.createElement("span");
        lab.className = "option-label";
        lab.textContent = o.label;
        const price = document.createElement("span");
        price.className = "option-price";
        price.textContent =
          o.price === 0 ? "Included" : o.price > 0 ? `+ ${formatMoney(o.price)}` : formatMoney(o.price);
        body.appendChild(lab);
        body.appendChild(price);
        tile.appendChild(thumb);
        tile.appendChild(body);

        tile.addEventListener("click", () => {
          selections[step.id] = o.id;
          clearDependents(step.id, o.id);
          updateTotalDisplay();
          pulseTotal();
          renderStep();
          updateNav();
        });
        grid.appendChild(tile);
      }
      el.panel.appendChild(grid);
    } else if (step.type === "groups") {
      for (const g of step.groups) {
        const block = document.createElement("div");
        block.className = "group-block";
        const gl = document.createElement("p");
        gl.className = "group-label";
        gl.textContent = g.label;
        block.appendChild(gl);

        const grid = document.createElement("div");
        grid.className = "option-grid";
        for (const o of g.options) {
          const key = selectionKey(step, g);
          const tile = document.createElement("button");
          tile.type = "button";
          tile.className = "option-tile";
          if (selections[key] === o.id) tile.classList.add("is-selected");

          const thumb = document.createElement("div");
          thumb.className = "option-thumb";
          thumb.style.backgroundImage = `url(${o.img})`;

          const body = document.createElement("div");
          body.className = "option-body";
          const lab = document.createElement("span");
          lab.className = "option-label";
          lab.textContent = o.label;
          const price = document.createElement("span");
          price.className = "option-price";
          price.textContent =
            o.price === 0 ? "Included" : o.price > 0 ? `+ ${formatMoney(o.price)}` : formatMoney(o.price);
          body.appendChild(lab);
          body.appendChild(price);
          tile.appendChild(thumb);
          tile.appendChild(body);

          tile.addEventListener("click", () => {
            selections[key] = o.id;
            updateTotalDisplay();
            pulseTotal();
            renderStep();
            updateNav();
          });
          grid.appendChild(tile);
        }
        block.appendChild(grid);
        el.panel.appendChild(block);
      }
    }

    updateProgressUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateNav() {
    el.btnBack.disabled = visibleIndex <= 0;
    const vis = getVisibleSteps();
    const last = visibleIndex >= vis.length - 1;
    el.btnNext.textContent = last ? "View estimate" : "Continue";
    el.btnNext.disabled = false;
  }

  function showSummary() {
    const lines = summarizeLines();
    const total = computeTotal();
    el.finalTotal.textContent = formatMoney(total);
    el.summaryList.innerHTML = "";
    for (const row of lines) {
      const li = document.createElement("li");
      const l = document.createElement("span");
      l.className = "sum-label";
      l.textContent = `${row.label}: ${row.value}`;
      const v = document.createElement("span");
      v.className = "sum-value";
      v.textContent =
        row.price === 0 ? "—" : row.price > 0 ? `+ ${formatMoney(row.price)}` : formatMoney(row.price);
      li.appendChild(l);
      li.appendChild(v);
      el.summaryList.appendChild(li);
    }
    el.summaryScreen.hidden = false;
    document.body.style.overflow = "hidden";

    const now = new Date();
    el.printDate.textContent = now.toLocaleString();
    el.printTotal.textContent = `Estimated total: ${formatMoney(total)}`;
    el.printList.innerHTML = "";
    for (const row of lines) {
      const li = document.createElement("li");
      li.textContent = `${row.label}: ${row.value} — ${
        row.price === 0 ? "Included" : formatMoney(row.price)
      }`;
      el.printList.appendChild(li);
    }
  }

  function hideSummary() {
    el.summaryScreen.hidden = true;
    document.body.style.overflow = "";
  }

  function buildEmailBody() {
    const lines = summarizeLines();
    const total = computeTotal();
    let body = `Kitchen project estimate\n`;
    body += `Generated: ${new Date().toLocaleString()}\n\n`;
    body += `Estimated total: ${formatMoney(total)}\n\n`;
    body += `Selections:\n`;
    for (const row of lines) {
      body += `- ${row.label}: ${row.value} (${
        row.price === 0 ? "Included" : formatMoney(row.price)
      })\n`;
    }
    body += `\n—\nThis is a demo estimate for planning purposes only.`;
    return body;
  }

  el.btnNext.addEventListener("click", () => {
    const vis = getVisibleSteps();
    if (visibleIndex >= vis.length - 1) {
      showSummary();
      return;
    }
    visibleIndex += 1;
    renderStep();
    updateNav();
  });

  el.btnBack.addEventListener("click", () => {
    if (visibleIndex <= 0) return;
    visibleIndex -= 1;
    renderStep();
    updateNav();
  });

  el.btnRestart.addEventListener("click", () => {
    selections = {};
    visibleIndex = 0;
    hideSummary();
    updateTotalDisplay();
    renderStep();
    updateNav();
  });

  el.btnPrintPdf.addEventListener("click", () => {
    window.print();
  });

  el.btnEmail.addEventListener("click", () => {
    const subject = encodeURIComponent("Kitchen project estimate");
    const body = encodeURIComponent(buildEmailBody());
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });

  updateTotalDisplay();
  renderStep();
  updateNav();
})();
