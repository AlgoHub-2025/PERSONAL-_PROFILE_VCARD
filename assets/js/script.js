'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials data & renderer
const testimonialsList = document.querySelector("[data-testimonials-list]");
const genderEmojiMap = {
  male: "👨‍💼",
  female: "👩‍💼",
  nonbinary: "🧑‍💻",
  other: "🌟"
};

const genderAvatarMap = {
  male: "./assets/images/avatar-1.png",
  female: "./assets/images/avatar-2.png",
  nonbinary: "./assets/images/avatar-3.png",
  other: "./assets/images/avatar-4.png"
};

const testimonialsData = [
  {
    name: "Ahmad Raza",
    gender: "male",
    role: "Lead DBA · DataVista Labs",
    message: "Younas worked with me on a database project. His logical thinking and command over SQL impressed everyone. He always makes sure his work is professional and reliable. A true team player!",
    avatar: "./assets/images/avatar-1.png",
    date: "2025-04-12"
  },
  {
    name: "Sara Khan",
    gender: "female",
    role: "Product Designer · Bloom Studio",
    message: "I collaborated with Younas on a UI/UX project. His designs were clean and user-friendly. He not only delivered on time but also added extra value with his creative suggestions.",
    avatar: "./assets/images/avatar-2.png",
    date: "2025-05-04"
  },
  {
    name: "Ayesha Siddiqui",
    gender: "female",
    role: "Lecturer · UET Mardan",
    message: "Younas helped us develop a C++ project. His coding style was clear and well-structured. He is passionate about problem-solving and never hesitates to guide his peers.",
    avatar: "./assets/images/avatar-3.png",
    date: "2025-05-22"
  },
  {
    name: "Bilal Ahmed",
    gender: "male",
    role: "Mobile Engineer · Flutter Guild",
    message: "I worked with Younas during a Flutter learning project. His dedication, consistency, and quick learning ability made the project a success. He is definitely someone I’d recommend for software development tasks.",
    avatar: "./assets/images/avatar-4.png",
    date: "2025-06-10"
  }
];

const formatDate = (isoString) => {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  return formatter.format(new Date(isoString));
};

const renderTestimonials = () => {
  if (!testimonialsList) return;
  testimonialsList.innerHTML = "";

  testimonialsData.forEach((testimonial) => {
    const emoji = genderEmojiMap[testimonial.gender] || genderEmojiMap.other;
    const li = document.createElement("li");
    li.className = "testimonials-item";

    li.innerHTML = `
      <div class="content-card" data-testimonials-item data-testimonials-gender="${testimonial.gender}">
        <figure class="testimonials-avatar-box">
          <img src="${testimonial.avatar}" alt="${testimonial.name}" width="60" data-testimonials-avatar>
        </figure>
        <div class="testimonials-body">
          <h4 class="h4 testimonials-item-title" data-testimonials-title>
            <span class="testimonial-emoji" aria-hidden="true">${emoji}</span>
            <span>${testimonial.name}</span>
          </h4>
          <p class="testimonials-meta" data-testimonials-role>${testimonial.role}</p>
          <div class="testimonials-text" data-testimonials-text>
            <p>${testimonial.message}</p>
          </div>
          <time class="testimonials-time" datetime="${testimonial.date}" data-testimonials-date>${formatDate(testimonial.date)}</time>
        </div>
      </div>
    `;

    testimonialsList.appendChild(li);
  });
};

// testimonials variables
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");
const modalRole = document.querySelector("[data-modal-role]");
const modalDate = document.querySelector("[data-modal-date]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
};

const handleTestimonialClick = (event) => {
  const card = event.currentTarget;

  const avatar = card.querySelector("[data-testimonials-avatar]");
  const name = card.querySelector("[data-testimonials-title]");
  const role = card.querySelector("[data-testimonials-role]");
  const text = card.querySelector("[data-testimonials-text]");
  const date = card.querySelector("[data-testimonials-date]");

  if (modalImg && avatar) {
    modalImg.src = avatar.src;
    modalImg.alt = avatar.alt;
  }

  if (modalTitle && name) {
    modalTitle.innerHTML = name.innerHTML;
  }

  if (modalText && text) {
    modalText.innerHTML = text.innerHTML;
  }

  if (modalRole && role) {
    modalRole.textContent = role.textContent;
  }

  if (modalDate && date) {
    modalDate.textContent = date.textContent;
    modalDate.setAttribute("datetime", date.getAttribute("datetime"));
  }

  testimonialsModalFunc();
};

const bindTestimonialsModal = () => {
  const testimonialCards = document.querySelectorAll("[data-testimonials-item]");

  testimonialCards.forEach((card) => {
    card.addEventListener("click", handleTestimonialClick);
  });
};

const refreshTestimonials = () => {
  renderTestimonials();
  bindTestimonialsModal();
};

const testimonialsForm = document.querySelector("[data-testimonials-form]");
const testimonialsInputs = document.querySelectorAll("[data-testimonials-input]");
const testimonialsSubmit = document.querySelector("[data-testimonials-submit]");

const setTestimonialsSubmitState = () => {
  if (!testimonialsForm || !testimonialsSubmit) return;
  testimonialsSubmit.disabled = !testimonialsForm.checkValidity();
};

if (testimonialsInputs.length) {
  testimonialsInputs.forEach((input) => {
    input.addEventListener("input", setTestimonialsSubmitState);
  });
}

if (testimonialsForm) {
  testimonialsForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(testimonialsForm);
    const name = (formData.get("name") || "").trim();
    const role = (formData.get("role") || "").trim();
    const gender = formData.get("gender") || "other";
    const message = (formData.get("message") || "").trim();

    if (!name || !role || !gender || !message) {
      setTestimonialsSubmitState();
      return;
    }

    const newTestimonial = {
      name,
      role,
      gender,
      message,
      avatar: genderAvatarMap[gender] || genderAvatarMap.other,
      date: new Date().toISOString().split("T")[0]
    };

    testimonialsData.unshift(newTestimonial);
    testimonialsForm.reset();
    setTestimonialsSubmitState();
    refreshTestimonials();
  });

  setTestimonialsSubmitState();
}

refreshTestimonials();

// certificate modal variables
const certModal = document.querySelector("[data-cert-modal]");
const certOverlay = document.querySelector("[data-cert-overlay]");
const certCloseBtn = document.querySelector("[data-cert-close]");
const certButtons = document.querySelectorAll("[data-cert-view]");
const certModalImg = document.querySelector("[data-cert-modal-img]");
const certModalTitle = document.querySelector("[data-cert-modal-title]");
const certModalMeta = document.querySelector("[data-cert-modal-meta]");
const certModalCaption = document.querySelector("[data-cert-modal-caption]");

const openCertModal = (trigger) => {
  if (!certModal) return;

  const { certImg, certTitle, certMeta, certCaption } = trigger.dataset;

  if (certModalImg && certImg) {
    certModalImg.src = certImg;
    certModalImg.alt = certTitle || "Certificate preview";
  }

  if (certModalTitle && certTitle) {
    certModalTitle.textContent = certTitle;
  }

  if (certModalMeta) {
    certModalMeta.textContent = certMeta || "";
  }

  if (certModalCaption) {
    certModalCaption.textContent = certCaption || "";
  }

  certModal.classList.add("active");
};

const closeCertModal = () => {
  if (!certModal) return;
  certModal.classList.remove("active");
};

if (certButtons.length) {
  certButtons.forEach((btn) => {
    btn.addEventListener("click", () => openCertModal(btn));
  });
}

if (certOverlay) {
  certOverlay.addEventListener("click", closeCertModal);
}

if (certCloseBtn) {
  certCloseBtn.addEventListener("click", closeCertModal);
}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}