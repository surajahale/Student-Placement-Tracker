const container = document.getElementById("companies");

// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("show"));

// Render a company card
const renderCompany = (company) => {
  const name = company.name || company.company_name || "N/A";
  const id = company.company_id || company.companie_id || "N/A";
  const industry = company.industry || "N/A";
  const location = company.location || "Unknown";

  // Placeholder image if not available
  const img = company.company_image 
              ? company.company_image 
              : `https://via.placeholder.com/80?text=${name.charAt(0)}`;

  // Badge color based on industry
  const industryClass = industry.toLowerCase().includes("product") ? "product" : "IT";

  return `
    <div class="card fade">
      <img src="${img}" alt="${name}">
      <h3>${name}</h3>
      <p><b>ID:</b> ${id}</p>
      <p><b>Location:</b> ${location}</p>
      <span class="industry-badge ${industryClass}">${industry}</span>
    </div>
  `;
};

// Fetch companies API
const getCompanies = async () => {
  try {
    // Replace this with your dynamic API
    const res = await fetch("https://placementstracker-4.onrender.com/api/companies"); 
    const data = await res.json();

    container.innerHTML = data.map(renderCompany).join("");
  } catch (error) {
    console.error("Error fetching companies:", error);
    container.innerHTML = "<p>Failed to load company data.</p>";
  }
};

// Initialize
getCompanies();
