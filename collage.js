const container = document.getElementById("students");

const renderCollege = (college) => {
  const name = college.name || "College Name";
  const id = college.college_id || "N/A";
  const location = college.location
    ? `${college.location.city}, ${college.location.state}`
    : "N/A";

  const departments = Array.isArray(college.departments)
    ? college.departments.map(d => `<span class="badge">${d}</span>`).join("")
    : "N/A";

  return `
    <div class="card fade-in">
      <h2>${name}</h2>
      <p><b>ID:</b> ${id}</p>
      <p><b>Location:</b> ${location}</p>

      <div class="departments">
        ${departments}
      </div>
    </div>
  `;
};

const getApi = async () => {
  try {
    const res = await fetch("https://placementstracker-4.onrender.com/api/colleges");
    const data = await res.json();
    container.innerHTML = data.map(renderCollege).join("");
  } catch (err) {
    container.innerHTML = "<p style='color:red'>Failed to load data</p>";
    console.error(err);
  }
};

getApi();
