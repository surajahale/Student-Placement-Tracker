const container = document.getElementById("students");
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

// Hamburger menu toggle
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Render student card
const renderStudent = (student) => {
  // Convert placement status to class-friendly format
  const statusClass = student.placement_status.replace(" ", " ");

  return `
    <div class="card">
      <div class="card-left">
        <img src="${student.personal_info.profile_image}" alt="profile" />
      </div>

      <div class="card-right">
        <h2>${student.personal_info.full_name}</h2>

        <p><b>ID:</b> ${student.student_id}</p>
        <p><b>Gender:</b> ${student.personal_info.gender}</p>
        <p><b>DOB:</b> ${student.personal_info.date_of_birth}</p>

        <h3>Academic Info</h3>
        <p>${student.academic_info.degree} - ${student.academic_info.department}</p>
        <p>CGPA: ${student.academic_info.cgpa}</p>
        <p>Graduation: ${student.academic_info.graduation_year}</p>

        <h3>Skills</h3>
        <p><b>Programming:</b> ${student.skills.programming.join(", ")}</p>
        <p><b>Databases:</b> ${student.skills.databases.join(", ")}</p>
        <p><b>Tools:</b> ${student.skills.tools.join(", ")}</p>

        <span class="status ${statusClass}">${student.placement_status}</span>
      </div>
    </div>
  `;
};

// Fetch API and render students
const getApi = async () => {
  try {
    const res = await fetch("https://placementstracker-4.onrender.com/api/students");
    const data = await res.json();

    container.innerHTML = data.map(renderStudent).join("");
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

getApi();
