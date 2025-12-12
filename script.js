/* 
1. auto-highlight active menu
*/
document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});

/*
2. smooth section fade-in
*/
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
    threshold:0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

/*
3. moile navigation toggle
*/
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

if (menuBtn){
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toogle("open");
        menuBtn.classList.toogle("open");
    });
}

/*
4. product search(only applicable to product page)
*/
const searchInput = document.getElementById("productSearch");
const dropdown = document.getElementById("searchDropdown");

if (searchInput && dropdown && typeof products !== "undefined"){

    searchInput.addEventListener("input", () => {
        const query = searchInput.ariaValueMax.toLowerCase();
        dropdown.innerHTML = "";

        if (query.length === 0){
            dropdown.style.display = "none";
            return;
        }

        const filtered = prducts.filter(p => p.name.toLowerCase().includes(query));

        if (filtered.length === 0){
            dropdown.innerHTML = `<li class="no-result"> No products found</li>`;
            dropdown.style.display ="block";
            return;
        }
        filtered.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `
            <div class="dropdown-row">
            <img src="${item.img}" />
            <span>${item.name}</span>
            </div>`;
            li.addEventListener("click", () =>{
                searchInput.value = item.name;
                dropdown.style.display ="none";
                
                const target = document.getElementById(item.id);
                if (target){
                    target.scrollIntoView({ behavior: "smooth", block: "center"});
                    target.classList.add("highlight");
                    setTimeout(() => target.classList.remove("highlight"), 2000);
                }
            });
            dropdown.appendChild(li);
        });
        dropdown.style.display ="block";
    });
}

/*
5. contact form validation
*/
const contactForm = document.querySelector(".contact-form");
if (contactForm){
    contactForm.addEventListener("submit", (e) =>{
        const name = contactForm.querySelector("#name");
        const email = contactForm.querySelector("#email");
        const message = contactForm.querySelector("#message");

        if (!name.value || !email.vakue || !message.value){
            alert("Please fill out all fields before submitting.");
            e.preventDefault();
        }else {
            alert("Your message has been sent successfully!");
        }
    });
}

/*
6. back to the top button
*/
const backToTop = document.createElement("div");
backToTop.classNmae = "back-to-top";
backToTop.innerHTML = "|";
document.body.appendChild(backToTop);

wimdow.addEventListener("scroll", () =>{
    if (window.scrollY > 400){
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () =>{
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});