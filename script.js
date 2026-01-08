function downloadResume() {
  const link = document.createElement("a");
  link.href = "./assets/Krima resume.pdf";
  link.download = "Krima_Prajapati_Resume.pdf";
  link.click();
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}
