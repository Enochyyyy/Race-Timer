window.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("/results");
    const data = await res.json();

    const sorted = data.sort((a, b) => parseFloat(a.time) - parseFloat(b.time));

    const list = document.getElementById("resultsList");
    sorted.forEach((runner, index) => {
      const li = document.createElement("li");
      li.textContent = `#${index + 1}: Bib ${runner.bib} - Time: ${runner.time}s`;
      list.appendChild(li);
    });

    if (sorted.length === 0) {
      list.innerHTML = "<li>No results submitted yet.</li>";
    }
  } catch (err) {
    alert("Failed to load results. Please try again later.");
  }
});
