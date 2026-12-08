const sitePages = [
  { title: "Home", url: "index.html", terms: ["home", "london earth day", "start"] },
  { title: "Environment Information", url: "environment-information.html", terms: ["environment", "climate", "recycling", "waste", "travel", "energy", "water", "biodiversity", "green spaces"] },
  { title: "Community", url: "community.html", terms: ["community", "people", "volunteer", "clean up", "neighbours", "events"] },
  { title: "New projects", url: "new-projects.html", terms: ["project", "projects", "clean-up", "repair", "ideas"] },
  { title: "The glossary", url: "glossary.html", terms: ["glossary", "definition", "carbon footprint", "compost", "renewable", "sustainability"] },
  { title: "Donation", url: "donation.html", terms: ["donation", "donate", "give", "support"] },
  { title: "About us", url: "about-us.html", terms: ["about", "purpose", "mission"] },
  { title: "Contact", url: "contact.html", terms: ["contact", "message", "email", "idea"] }
];

document.querySelectorAll(".search").forEach((form) => {
  const input = form.querySelector('input[type="search"]');
  const status = form.querySelector(".search-status");

  if (!input || !status) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim().toLowerCase();

    if (!query) {
      status.textContent = "Enter a search term.";
      status.classList.remove("visually-hidden");
      return;
    }

    const page = sitePages.find((candidate) =>
      candidate.title.toLowerCase().includes(query) ||
      candidate.terms.some((term) => term.includes(query) || query.includes(term))
    );

    if (!page) {
      status.textContent = "No matching page found. Try a topic such as climate or projects.";
      status.classList.remove("visually-hidden");
      return;
    }

    window.location.href = page.url;
  });

  input.addEventListener("input", () => {
    status.textContent = "";
    status.classList.add("visually-hidden");
  });
});

const contactDetailsForm = document.querySelector("#contact-details-form");

if (contactDetailsForm) {
  contactDetailsForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = contactDetailsForm.querySelector(".contact-details-status");
    if (status) {
      status.textContent = "Thank you - your contact details have been entered for this demo.";
    }
  });
}

const feedbackForm = document.querySelector("#feedback-form");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!feedbackForm.checkValidity()) {
      const status = feedbackForm.querySelector(".feedback-status");
      if (status) {
        status.textContent = "Please complete the category, star rating and feedback message.";
      }
      feedbackForm.reportValidity();
      return;
    }

    const formData = new FormData(feedbackForm);
    const rating = formData.get("rating");
    const status = feedbackForm.querySelector(".feedback-status");

    if (status) {
      status.textContent = `Thank you - your ${rating}-star feedback has been recorded for this demo.`;
    }

    feedbackForm.reset();
  });
}

document.querySelectorAll(".fund-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".fund-button").forEach((option) => {
      option.setAttribute("aria-pressed", "false");
    });

    button.setAttribute("aria-pressed", "true");
    const amount = button.dataset.amount;
    const status = document.querySelector(".fund-status");
    if (status) {
      status.textContent = `${amount} selected — this is an example fund for community environmental work.`;
    }
  });
});