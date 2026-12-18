const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const copyHandleBtn = document.getElementById("copyHandleBtn");
const handleText = document.getElementById("handleText").textContent.trim();
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

document.getElementById("year").textContent = new Date().getFullYear();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

copyHandleBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(handleText);
        copyHandleBtn.textContent = "Copied!";
        setTimeout(() => {
            copyHandleBtn.textContent = "Copy";
        }, 1800);
    } catch {
        copyHandleBtn.textContent = handleText;
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("visitorName").value.trim();
    formStatus.textContent = `Thanks, ${name}! Your message is ready — you can also reach Lokesh directly at ${handleText}.`;
    contactForm.reset();
});
