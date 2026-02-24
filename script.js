// Centralized translation dictionary
const translations = {
  en: {
    nav_brand: "AgroFarm",
    nav_home: "Home",
    nav_register_owner: "Register as Owner",
    nav_farmer_login: "Farmer Login",
    nav_view_tools: "View Tools/Vehicles/Labour",
    nav_book_now: "Book Now",
    nav_contact: "Contact",
    hero_tagline: "Connecting Farmers with Tools, Vehicles, and Labour",
    btn_register: "Register",
    btn_login: "Login",
    btn_book: "Book",
    contact_heading: "Contact Us",
    contact_info: "Email: contact@agrofarm.com | Phone: +91 12345 67890",
    register_heading: "Register Your Item",
    label_owner_name: "Owner Name",
    label_mobile: "Mobile",
    label_category: "Category",
    label_item_name: "Item Name",
    label_price: "Price per day/hour",
    label_availability: "Availability",
    select_option: "Choose...",
    option_vehicle: "Vehicle",
    option_tool: "Tool",
    option_labour: "Labour",
    option_yes: "Yes",
    option_no: "No",
    btn_submit: "Submit",
    dashboard_heading: "Available Tools, Vehicles, and Labour",
    booking_heading: "Booking Confirmation",
  },
  te: {
    nav_brand: "అగ్రోఫార్మ్",
    nav_home: "హోమ్",
    nav_register_owner: "మాలికగా నమోదు చేసుకోండి",
    nav_farmer_login: "వ్యవసాయికి లాగిన్",
    nav_view_tools: "పరికరాలు/వాహనాలు/శ్రమ చూడండి",
    nav_book_now: "ఇప్పుడు బుక్ చేయండి",
    nav_contact: "సంప్రదించండి",
    hero_tagline: "వ్యవసాయులను పరికరాలు, వాహనాలు మరియు శ్రమతో కలుపుతుంది",
    btn_register: "నమోదు",
    btn_login: "లాగిన్",
    btn_book: "బుక్ చేయండి",
    contact_heading: "మమ్మల్ని సంప్రదించండి",
    contact_info: "ఇమెయిల్: contact@agrofarm.com | ఫోన్: +91 12345 67890",
    register_heading: "మీ వస్తువును నమోదు చేయండి",
    label_owner_name: "మాలిక పేరు",
    label_mobile: "మొబైల్",
    label_category: "వర్గం",
    label_item_name: "వస్తువు పేరు",
    label_price: "రోజు/గంటకు ధర",
    label_availability: "లభ్యత",
    select_option: "ఎంచుకోండి...",
    option_vehicle: "వాహనం",
    option_tool: "పరికరం",
    option_labour: "శ్రమ",
    option_yes: "అవును",
    option_no: "కాదు",
    btn_submit: "సమర్పించు",
    dashboard_heading: "లభ్యమైన పరికరాలు, వాహనాలు మరియు శ్రమ",
  },
  hi: {
    nav_brand: "एग्रोफार्म",
    nav_home: "होम",
    nav_register_owner: "मालिक के रूप में पंजीकरण करें",
    nav_farmer_login: "किसान लॉगिन",
    nav_view_tools: "उपकरण/वाहन/श्रम देखें",
    nav_book_now: "अभी बुक करें",
    nav_contact: "संपर्क करें",
    hero_tagline: "किसानों को उपकरणों, वाहनों और श्रम से जोड़ना",
    btn_register: "रजिस्टर करें",
    btn_login: "लॉगिन",
    btn_book: "बुक करें",
    contact_heading: "संपर्क करें",
    contact_info: "ईमेल: contact@agrofarm.com | फोन: +91 12345 67890",
    register_heading: "अपनी वस्तु पंजीकृत करें",
    label_owner_name: "मालिक का नाम",
    label_mobile: "मोबाइल",
    label_category: "श्रेणी",
    label_item_name: "वस्तु का नाम",
    label_price: "दिन/घंटे की कीमत",
    label_availability: "उपलब्धता",
    select_option: "चुनें...",
    option_vehicle: "वाहन",
    option_tool: "उपकरण",
    option_labour: "श्रम",
    option_yes: "हाँ",
    option_no: "नहीं",
    btn_submit: "सबमिट करें",
    dashboard_heading: "उपलब्ध उपकरण, वाहन और श्रम",
  }
};

// Function to update all elements with data-translate attribute
function updateTranslations(lang) {
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
  }

  // Load and display booking details
  const bookingDetails = document.getElementById('bookingDetails');
  if (bookingDetails) {
    const selectedItem = JSON.parse(localStorage.getItem('selectedItem'));
    if (selectedItem) {
      bookingDetails.innerHTML = `
        <h4>${selectedItem.itemName}</h4>
        <p><strong>Type:</strong> ${selectedItem.category}</p>
        <p><strong>Price:</strong> ₹${selectedItem.price} per day/hour</p>
        <p><strong>Availability:</strong> ${selectedItem.availability === 'yes' ? 'Available' : 'Not Available'}</p>
        <p><strong>Owner Contact:</strong> ${selectedItem.mobile}</p>
        <button id="confirmBooking" class="btn btn-success">Confirm Booking</button>
      `;

      document.getElementById('confirmBooking').addEventListener('click', () => {
        alert('Booking confirmed! The owner will contact you soon.');
        localStorage.removeItem('selectedItem');
        window.location.href = 'farmer-dashboard.html';
      });
    } else {
      bookingDetails.innerHTML = '<p>No booking details found.</p>';
    }
  }
});
}

// Save selected language to localStorage
function setLanguage(lang) {
  localStorage.setItem('agroLang', lang);
  updateTranslations(lang);
}

// Load language from localStorage or default to English
function loadLanguage() {
  const lang = localStorage.getItem('agroLang') || 'en';
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.value = lang;
  }
  updateTranslations(lang);
}

// Event listener for language select dropdown
document.addEventListener('DOMContentLoaded', () => {
  loadLanguage();
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
      setLanguage(e.target.value);
    });
  }


  // Owner registration form submission
  const ownerForm = document.getElementById('ownerForm');
  if (ownerForm) {
    ownerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(ownerForm);
      const item = {
        ownerName: formData.get('ownerName'),
        mobile: formData.get('mobile'),
        category: formData.get('category'),
        itemName: formData.get('itemName'),
        price: formData.get('price'),
        availability: formData.get('availability'),
        id: Date.now() // unique id
      };
      const items = JSON.parse(localStorage.getItem('agroItems') || '[]');
      items.push(item);
      localStorage.setItem('agroItems', JSON.stringify(items));
      alert('Item registered successfully!');
      ownerForm.reset();
    });
  }

  // Farmer login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('farmerName').value.trim();
      const mobile = document.getElementById('farmerMobile').value.trim();
      if (name && mobile) {
        localStorage.setItem('agroFarmer', JSON.stringify({ name, mobile }));
        window.location.href = 'farmer-dashboard.html';
      } else {
        alert('Please enter both name and mobile.');
      }
    });
  }

  // Load and display items on dashboard
  const itemsContainer = document.getElementById('itemsContainer');
  if (itemsContainer) {
    const items = JSON.parse(localStorage.getItem('agroItems') || '[]');
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'col-md-4';
      card.innerHTML = `
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${item.itemName}</h5>
            <p class="card-text"><strong>Type:</strong> ${item.category}</p>
            <p class="card-text"><strong>Price:</strong> ₹${item.price} per day/hour</p>
            <p class="card-text"><strong>Availability:</strong> ${item.availability === 'yes' ? 'Available' : 'Not Available'}</p>
            <p class="card-text"><strong>Owner Contact:</strong> ${item.mobile}</p>
            <button class="btn btn-success book-btn" data-id="${item.id}">Book Now</button>
          </div>
        </div>
      `;
      itemsContainer.appendChild(card);
    });

    // Add event listeners to book buttons
    document.querySelectorAll('.book-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const itemId = e.target.getAttribute('data-id');
        const selectedItem = items.find(item => item.id == itemId);
        localStorage.setItem('selectedItem', JSON.stringify(selectedItem));
        window.location.href = 'booking.html';
      });
    });
  }
});
