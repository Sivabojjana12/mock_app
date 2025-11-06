// app.js - clean version, fixed template literals
document.addEventListener("DOMContentLoaded", () => {
  const USE_MOCK = true;

  const MOCK_RESPONSE = {
    patients: [
      {
        id: "jessica-taylor",
        firstName: "Jessica",
        lastName: "Taylor",
        age: 32,
        gender: "Female",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
        vitals: { bloodPressure: "120/80", heartRate: 72, weight: 64 },
        bpHistory: [
          { year: 2020, systolic: 118, diastolic: 76 },
          { year: 2021, systolic: 122, diastolic: 80 },
          { year: 2022, systolic: 126, diastolic: 82 }
        ],
        notes: "Healthy condition. Routine checkup advised."
      }
    ]
  };

  function el(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    const e = el(id);
    if (e) e.textContent = text;
  }

  function setSrc(id, src) {
    const e = el(id);
    if (e) e.src = src;
  }

  let bpChart = null;

  function renderBpChart(history) {
    const canvas = el("bpChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const labels = history.map(r => r.year);
    const systolic = history.map(r => r.systolic);
    const diastolic = history.map(r => r.diastolic);

    if (bpChart) bpChart.destroy();

    bpChart = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          { label: "Systolic", data: systolic, tension: 0.3, borderWidth: 2 },
          { label: "Diastolic", data: diastolic, tension: 0.3, borderWidth: 2 }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: "top" } },
        scales: { y: { beginAtZero: false } }
      }
    });
  }

  function renderPatient(p) {
    if (!p) {
      setText("patient-name", "Jessica Taylor (not found)");
      setText("patient-meta", "No data");
      setText("notes", "No notes available");
      return;
    }

    setText("patient-name", `${p.firstName} ${p.lastName}`);
    setText("patient-meta", `${p.age} yrs · ${p.gender} · ID: ${p.id}`);
    setSrc("patient-photo", p.photo || "");
    setText("bp-current", (p.vitals && p.vitals.bloodPressure) || "—");
    setText("hr-current", (p.vitals && p.vitals.heartRate) || "—");
    setText("wt-current", (p.vitals && p.vitals.weight) || "—");
    setText("notes", p.notes || "No notes available");
    renderBpChart(p.bpHistory || []);
  }

  function init() {
    if (USE_MOCK) {
      renderPatient(MOCK_RESPONSE.patients[0]);
      return;
    }

    // production: fetch real API - update API_BASE accordingly
    fetch("https://api.example.com/patients")
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then(data => {
        const list = data.patients || data;
        const jess = (Array.isArray(list) ? list : [])
          .find(p => (`${p.firstName} ${p.lastName}`.toLowerCase()).includes("jessica taylor"));
        renderPatient(jess);
      })
      .catch(err => {
        console.error("Error fetching patients:", err);
        setText("patient-name", "Error loading data");
        setText("notes", err.message);
      });
  }

  init();
});
