const results = {
  "256": [
    {
      "common": 40.5203,
      "recovered": 50.9679,
      "time": 11.97,
      "overall": 56.23
    },
    {
      "common": 68.7372,
      "recovered": 86.4602,
      "time": 12.05,
      "overall": 79.49
    }
  ],
  "1024": [
    {
      "common": 52.204,
      "recovered": 65.6641,
      "time": 47.72,
      "overall": 65.87
    },
    {
      "common": 74.1959,
      "recovered": 93.3262,
      "time": 48.05,
      "overall": 83.95
    }
  ],
  "4096": [
    {
      "common": 61.8284,
      "recovered": 77.77,
      "time": 190.76,
      "overall": 73.81
    },
    {
      "common": 76.2962,
      "recovered": 95.9625,
      "time": 192.07,
      "overall": 85.67
    }
  ]
};
const methods = {
  atpg: {
    setup: "Four balanced scan chains, 1,160 cells per chain. Tessent generated 569 patterns, then compaction reduced the set to 563. Independent grading preserved all fault classifications.",
    steps: [
      ["Target fault", "Choose a stuck-at fault", "Tessent solves for an input and scan state that activates a modeled stuck-at-0 or stuck-at-1 fault."],
      ["Shift in", "Load the tester pattern", "Scan enable selects the scan path. Stimulus from the pattern file shifts into four chains."],
      ["Capture", "Clock the functional logic", "With scan enable deasserted, the capture edge samples the circuit response in scan cells."],
      ["Compare", "Unload and grade the response", "Compare scan-out against the expected bits. Fresh fault simulation produces the per-fault detection map."]
    ]
  },
  lbist: {
    setup: "Four EDT/LBIST chains, one OCC capture pulse, a 40 ns test clock, and the same hardware PRPG seed. Sweep 256, 1,024, and 4,096 patterns with zero or 32 test points.",
    steps: [
      ["Seed PRPG", "Program the self-test controller", "Enter test mode and load the pseudo-random generator state. The test runs through scan states produced on chip."],
      ["Shift in", "Distribute the generated bits", "The decompressor distributes PRPG bits across the four chains while scan is enabled."],
      ["Capture", "Pulse the on-chip clock controller", "The on-chip clock controller (OCC) triggers capture. The tested configuration can enable 12 observe points and 20 control points."],
      ["Check MISR", "Read the compacted signature", "The MISR accumulates scan responses. Flush and read the signature, then compare it with the expected fault-free value."]
    ]
  }
};
const evidence = [
  ["Freeze design","Mapped netlist","Freeze a common design reference","Start from the same mapped ARINC 429 controller. Preserve the input hash while building the two test architectures.","4,640 functional flip-flops"],
  ["Run simulations","Tool logs and signatures","Run the test flows","In the 4-FF pilot, replay 32 LBIST patterns in Questa and check that an injected stuck-at fault changes the MISR. On the controller, replay all 256 LBIST patterns for each configuration and grade all three budgets in Tessent.","Zero signature miscompares in fault-free 256-pattern replays"],
  ["Read fault maps","Per-fault records","Extract direct detections","Read fault type, polarity, hierarchical pin and classification. Resolve Tessent equivalence records to their representatives and use directly simulated detections for the paired metric.","Seven fault maps: one ATPG and six LBIST"],
  ["Match core pins","Shared fault set","Align fault identities","Normalize renamed instances, align hierarchy and pin names, and match stuck-at polarity. Exclude scan-only inputs and external scan buffers.","134,118 paired core faults"],
  ["Compare results","Coverage and timing","Measure detections recovered","Intersect the LBIST direct detections with the manufacturing direct detections. Divide by the number of manufacturing direct detections in the shared set.","106,626 manufacturing direct detections in the denominator"]
];
const stages = document.querySelector("#stages");
const play = document.querySelector("#play");
let mode = "atpg", step = 0, timer;
const text = (selector, value) => { document.querySelector(selector).textContent = value; };
const togglePressed = (selector, key, current) => {
  document.querySelectorAll(selector).forEach(button => button.setAttribute("aria-pressed", String(button.dataset[key] === current)));
};
function selectStep(index) {
  step = index;
  togglePressed("[data-step]", "step", String(index));
  const [label, title, copy] = methods[mode].steps[index];
  text("#step-tag", label);
  text("#step-title", title);
  text("#step-copy", copy);
}
function stopFlow() {
  clearInterval(timer);
  timer = undefined;
  play.textContent = "Play flow";
}
function setMode(next) {
  stopFlow();
  mode = next;
  togglePressed("[data-mode]", "mode", mode);
  stages.replaceChildren();
  methods[mode].steps.forEach(([label], index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.dataset.step = index;
    button.textContent = label;
    button.addEventListener("click", () => { stopFlow(); selectStep(index); });
    item.append(button);
    stages.append(item);
  });
  text("#setup-copy", methods[mode].setup);
  selectStep(0);
}
document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => setMode(button.dataset.mode)));
play.addEventListener("click", () => {
  if (timer) { stopFlow(); return; }
  selectStep(0);
  play.textContent = "Pause flow";
  timer = setInterval(() => step === 3 ? stopFlow() : selectStep(step + 1), 1450);
});
setMode(mode);

function showEvidence(index) {
  togglePressed("[data-evidence]", "evidence", String(index));
  const [, artifact, title, copy, stat] = evidence[index];
  text("#artifact", artifact);
  text("#data-title", title);
  text("#data-copy", copy);
  text("#data-stat", stat);
  const panel = document.querySelector("#pipeline-detail");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) panel.animate([{opacity:.5,transform:"translateY(5px)"},{opacity:1,transform:"none"}],230);
}
evidence.forEach(([label], index) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.dataset.evidence = index;
  button.textContent = label;
  button.addEventListener("click", () => showEvidence(index));
  item.append(button);
  document.querySelector("#pipeline").append(item);
});
showEvidence(0);

let budget = "256";
const metric = document.querySelector("#metric");
const labels = ["No test points", "32 test points"];
const metricDefinitions = {
  recovered: "Of the 106,626 shared faults directly detected by manufacturing ATPG, how many does LBIST also detect directly?",
  common: "Of all 134,118 matched core faults, how many does LBIST detect directly?"
};
const percent = value => value.toFixed(2) + "%";
function drawResults() {
  togglePressed("[data-budget]", "budget", budget);
  text("#metric-definition", metricDefinitions[metric.value]);
  const chart = document.querySelector("#chart");
  chart.replaceChildren();
  results[budget].forEach((row, index) => {
    const value = row[metric.value];
    const group = document.createElement("div");
    group.className = "bar-group";
    group.innerHTML = '<div class="bar-label"><span></span><strong></strong></div><div class="bar-track"><div class="bar-fill"></div></div>';
    group.querySelector("span").textContent = labels[index];
    group.querySelector("strong").textContent = percent(value);
    const bar = group.querySelector(".bar-fill");
    bar.style.setProperty("--coverage", value + "%");
    chart.append(group);
  });
  text("#timing", budget === "256" ? "Controller start to completion in Questa: 12.000 ms without test points and 12.082 ms with 32 test points." :
    "Estimated scan, capture and flush duration: " + results[budget].map(row => row.time.toFixed(2) + " ms").join(" without test points and ") + " with 32 test points.");
}
document.querySelectorAll("[data-budget]").forEach(button => button.addEventListener("click", () => { budget = button.dataset.budget; drawResults(); }));
metric.addEventListener("change", drawResults);
for (const [count, rows] of Object.entries(results)) rows.forEach((row, index) => {
  const tr = document.createElement("tr");
  for (const value of [Number(count).toLocaleString("en-US"), String(index * 32), percent(row.common), percent(row.recovered), percent(row.overall)]) {
    tr.insertCell().textContent = value;
  }
  document.querySelector("#result-rows").append(tr);
});
drawResults();
