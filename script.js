(function () {
  function onDomReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback, { once: true });
    } else {
      callback();
    }
  }

  function getSystemPrefersDark() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}

    var themeToggleBtn = document.getElementById("themeToggleBtn");
    if (themeToggleBtn) {
      themeToggleBtn.textContent =
        theme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (e) {}
    var theme = saved || (getSystemPrefersDark() ? "dark" : "light");
    applyTheme(theme);
    var btn = document.getElementById("themeToggleBtn");
    if (btn)
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  function playBackgroundMusic() {
    var audio = document.createElement("audio");
    audio.src = "Astral.mp3";
    audio.loop = true;
    audio.volume = 0.3;
    audio.autoplay = true;
    audio.style.display = "none";
    document.body.appendChild(audio);

    function tryPlay() {
      audio.play().catch(function () {});
      document.removeEventListener("click", tryPlay);
      document.removeEventListener("keydown", tryPlay);
    }
    audio.addEventListener("error", function () {
      console.warn(
        "Audio file not found. Please add Astral.mp3 to your project folder."
      );
    });
    document.addEventListener("click", tryPlay);
    document.addEventListener("keydown", tryPlay);
  }

  function updateGreeting() {
    var greetingEl = document.getElementById("greeting");
    if (!greetingEl) return;
    
    var now = new Date();
    var hour = now.getHours();
    var greeting = "";
    
    if (hour < 12) {
      greeting = "Good Morning";
    } else if (hour < 17) {
      greeting = "Good Afternoon";
    } else {
      greeting = "Good Evening";
    }
    
    greetingEl.textContent = greeting;
  }

  function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validateName(name) {
    return name.trim().length >= 2;
  }

  function validateMessage(message) {
    return message.trim().length >= 10;
  }

  function showError(fieldId, errorId, message) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    
    if (field && error) {
      field.style.borderColor = "#ff4757";
      error.textContent = message;
      error.classList.add("show");
    }
  }

  function clearError(fieldId, errorId) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    
    if (field && error) {
      field.style.borderColor = "";
      error.classList.remove("show");
    }
  }

  function validateForm() {
    var name = document.getElementById("contactName").value;
    var email = document.getElementById("contactEmail").value;
    var message = document.getElementById("contactMessage").value;
    var isValid = true;

    clearError("contactName", "nameError");
    clearError("contactEmail", "emailError");
    clearError("contactMessage", "messageError");

    if (!validateName(name)) {
      showError("contactName", "nameError", "Enter your name (at least 2 characters)");
      isValid = false;
    }

    if (!email) {
      showError("contactEmail", "emailError", "Enter your email address");
      isValid = false;
    } else if (!validateEmail(email)) {
      showError("contactEmail", "emailError", "Enter a valid email address");
      isValid = false;
    }

    if (!validateMessage(message)) {
      showError("contactMessage", "messageError", "Enter your message (at least 10 characters)");
      isValid = false;
    }

    return isValid;
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    var submitBtn = document.getElementById("contactSubmit");
    var successMsg = document.getElementById("contactSuccess");
    var form = document.getElementById("contactFormElement");
    
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    var formData = new FormData(form);
    var data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    setTimeout(function() {
      successMsg.classList.add("show");
      
      form.reset();
      
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
      
      setTimeout(function() {
        successMsg.classList.remove("show");
      }, 5000);
      
      console.log("Contact form submission:", data);
      
    }, 1500);
  }

  onDomReady(function init() {
    var flipBtn = document.getElementById("flipBtn");
    var backBtn = document.getElementById("backBtn");
    var contactBackBtn = document.getElementById("contactBackBtn");
    var themeToggleBtn = document.getElementById("themeToggleBtn");
    var contactToggleBtn = document.getElementById("contactToggleBtn");
    var card = document.getElementById("card");
    var contactFormElement = document.getElementById("contactFormElement");

    initTheme();
    playBackgroundMusic();
    updateGreeting();

    setInterval(updateGreeting, 60000);

    if (flipBtn) {
      flipBtn.addEventListener("click", function () {
        card.classList.add("flipped");

        setTimeout(function () {
          var funFacts = document.querySelector(".fun-facts");
          if (funFacts) {
            funFacts.classList.add("animate");
          }
        }, 300);
      });
    }

    if (backBtn) {
      backBtn.addEventListener("click", function () {
        card.classList.remove("flipped");

        var funFacts = document.querySelector(".fun-facts");
        if (funFacts) {
          funFacts.classList.remove("animate");
        }
      });
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        var current =
          document.documentElement.getAttribute("data-theme") || "dark";
        var next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        themeToggleBtn.setAttribute(
          "aria-pressed",
          next === "dark" ? "true" : "false"
        );
      });
    }

    if (contactToggleBtn) {
      contactToggleBtn.addEventListener("click", function () {
        var isContactMode = card.classList.contains("contact-mode");
        
        if (isContactMode) {
          card.classList.remove("flipped", "contact-mode");
          contactToggleBtn.textContent = "Contact";
          contactToggleBtn.classList.remove("active");
          contactToggleBtn.style.background = "";
          contactToggleBtn.style.borderColor = "";
        } else {
          card.classList.add("flipped", "contact-mode");
          contactToggleBtn.textContent = "Profile";
          contactToggleBtn.classList.add("active");
          contactToggleBtn.style.background = "linear-gradient(135deg, #ff4757, #ff6b6b)";
          contactToggleBtn.style.borderColor = "#ff4757";
        }
      });
    }

    if (contactBackBtn) {
      contactBackBtn.addEventListener("click", function () {
        card.classList.remove("flipped", "contact-mode");
        contactToggleBtn.textContent = "Contact";
        contactToggleBtn.classList.remove("active");
        contactToggleBtn.style.background = "";
        contactToggleBtn.style.borderColor = "";
      });
    }

    if (contactFormElement) {
      contactFormElement.addEventListener("submit", handleFormSubmit);
    }
  });
})();
