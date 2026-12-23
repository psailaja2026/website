/* ==========================================================================
   P Sailaja & Associates — Knowledge Bank Interactive Calculators
   Illustrative client-side calculators (no server required)
   ========================================================================== */

(function () {
  "use strict";

  const inr = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const inrDec = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });

  function num(id) {
    const el = document.getElementById(id);
    if (!el) return 0;
    const val = parseFloat(el.value);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  // ---------- Tab Switching ----------
  const tabs = document.querySelectorAll(".calc-tab");
  const panels = document.querySelectorAll(".calc-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      panels.forEach((p) => {
        p.classList.toggle("active", p.id === `panel-${target}`);
      });
    });
  });

  // ---------- 1. GST Calculator ----------
  function calcGST() {
    const amount = num("gst-amount");
    const rate = num("gst-rate");
    const mode = document.getElementById("gst-mode").value;
    const supply = document.getElementById("gst-supply").value;

    let baseAmount = 0;
    let gstAmount = 0;
    let totalAmount = 0;

    if (mode === "exclusive") {
      baseAmount = amount;
      gstAmount = (amount * rate) / 100;
      totalAmount = amount + gstAmount;
    } else {
      baseAmount = amount / (1 + rate / 100);
      gstAmount = amount - baseAmount;
      totalAmount = amount;
    }

    setText("gst-total-out", inrDec.format(totalAmount));
    setText("gst-base-out", inrDec.format(baseAmount));
    setText("gst-tax-out", inrDec.format(gstAmount));

    const splitLabel = document.getElementById("gst-split-label");
    const splitVal = document.getElementById("gst-split-out");
    if (supply === "intra") {
      splitLabel.textContent = `CGST (${rate / 2}%) + SGST (${rate / 2}%)`;
      splitVal.textContent = `${inrDec.format(gstAmount / 2)} + ${inrDec.format(gstAmount / 2)}`;
    } else {
      splitLabel.textContent = `IGST (${rate}%)`;
      splitVal.textContent = inrDec.format(gstAmount);
    }
  }

  ["gst-amount", "gst-rate", "gst-mode", "gst-supply"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calcGST);
    if (el) el.addEventListener("change", calcGST);
  });

  // ---------- 2. Income Tax Estimator (FY 2026-27 New Tax Regime) ----------
  function computeNewRegimeBaseTax(taxable) {
    let tax = 0;
    const slabs = [
      [400000, 0.0],
      [400000, 0.05],
      [400000, 0.1],
      [400000, 0.15],
      [400000, 0.2],
      [400000, 0.25],
      [Infinity, 0.3],
    ];
    let remaining = Math.max(0, taxable);
    for (const [band, rate] of slabs) {
      const slice = Math.min(remaining, band);
      tax += slice * rate;
      remaining -= slice;
      if (remaining <= 0) break;
    }
    return tax;
  }

  function calcTax() {
    const gross = num("tax-gross");
    const type = document.getElementById("tax-type").value;
    const stdDed = type === "salaried" ? Math.min(75000, gross) : 0;
    const taxable = Math.max(0, gross - stdDed);

    const slabTax = computeNewRegimeBaseTax(taxable);
    let rebate = 0;
    let marginalRelief = 0;
    let taxAfterRebate = slabTax;

    if (taxable <= 1200000) {
      rebate = Math.min(slabTax, 60000);
      taxAfterRebate = Math.max(0, slabTax - rebate);
    } else {
      const excessOver12L = taxable - 1200000;
      if (slabTax > excessOver12L) {
        marginalRelief = slabTax - excessOver12L;
        taxAfterRebate = excessOver12L;
      }
    }

    const cess = taxAfterRebate * 0.04;
    const totalTax = taxAfterRebate + cess;
    const effRate = gross > 0 ? (totalTax / gross) * 100 : 0;

    setText("tax-total-out", inr.format(totalTax));
    setText("tax-std-out", inr.format(stdDed));
    setText("tax-taxable-out", inr.format(taxable));
    setText("tax-slab-out", inr.format(slabTax));
    setText("tax-rebate-out", inr.format(rebate + marginalRelief));
    setText("tax-cess-out", inr.format(cess));
    setText("tax-eff-out", `${effRate.toFixed(2)}%`);
  }

  ["tax-gross", "tax-type"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calcTax);
    if (el) el.addEventListener("change", calcTax);
  });

  // ---------- 3. Loan / EMI Calculator ----------
  function calcEMI() {
    const principal = num("emi-principal");
    const annualRate = num("emi-rate");
    const years = num("emi-years");
    const n = Math.round(years * 12);
    const r = annualRate / 12 / 100;

    let emi = 0;
    let totalPay = 0;
    let totalInt = 0;

    if (principal > 0 && n > 0) {
      if (r === 0) {
        emi = principal / n;
      } else {
        const factor = Math.pow(1 + r, n);
        emi = (principal * r * factor) / (factor - 1);
      }
      totalPay = emi * n;
      totalInt = totalPay - principal;
    }

    setText("emi-monthly-out", inr.format(emi));
    setText("emi-principal-out", inr.format(principal));
    setText("emi-interest-out", inr.format(totalInt));
    setText("emi-total-out", inr.format(totalPay));
  }

  ["emi-principal", "emi-rate", "emi-years"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calcEMI);
  });

  // ---------- 4. HRA Exemption Calculator ----------
  function calcHRA() {
    const basic = num("hra-basic");
    const hraReceived = num("hra-received");
    const rentPaid = num("hra-rent");
    const isMetro = document.getElementById("hra-metro").value === "yes";

    const rule1 = hraReceived;
    const rule2 = Math.max(0, rentPaid - basic * 0.1);
    const rule3 = basic * (isMetro ? 0.5 : 0.4);
    const exempt = Math.min(rule1, rule2, rule3);
    const taxable = Math.max(0, hraReceived - exempt);

    setText("hra-exempt-out", inr.format(exempt));
    setText("hra-rule1-out", inr.format(rule1));
    setText("hra-rule2-out", inr.format(rule2));
    setText("hra-rule3-out", inr.format(rule3));
    setText("hra-taxable-out", inr.format(taxable));
  }

  ["hra-basic", "hra-received", "hra-rent", "hra-metro"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calcHRA);
    if (el) el.addEventListener("change", calcHRA);
  });

  // ---------- 5. Net Worth Calculator ----------
  function calcNetWorth() {
    const assets =
      num("nw-cash") + num("nw-inv") + num("nw-prop") + num("nw-other-a");
    const liabilities = num("nw-loans") + num("nw-other-l");
    const netWorth = assets - liabilities;

    setText("nw-total-out", inr.format(netWorth));
    setText("nw-assets-out", inr.format(assets));
    setText("nw-liab-out", inr.format(liabilities));
  }

  [
    "nw-cash",
    "nw-inv",
    "nw-prop",
    "nw-other-a",
    "nw-loans",
    "nw-other-l",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calcNetWorth);
  });

  // ---------- Initialize all calculators on load ----------
  if (document.getElementById("gst-amount")) calcGST();
  if (document.getElementById("tax-gross")) calcTax();
  if (document.getElementById("emi-principal")) calcEMI();
  if (document.getElementById("hra-basic")) calcHRA();
  if (document.getElementById("nw-cash")) calcNetWorth();
})();
