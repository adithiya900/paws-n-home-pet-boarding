/**
 * Paws & Home - Pet Boarding & House Sitting Network
 * Core JavaScript Functionality (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Management (Dark / Light Mode)
  initTheme();

  // 2. Mobile Navigation Toggle
  initMobileMenu();

  // 3. Navbar Scroll Effect & Active Page Link
  initNavbarScrollAndActive();

  // 4. FAQ Accordion
  initFAQAccordion();

  // 5. Page Specific Features
  initSitterSearchAndFilter();
  initEarningsCalculator();
  initPricingCalculator();
  initFormValidations();
});

/* ==========================================================================
   1. Theme Management (Dark/Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    updateThemeIcons(true);
  } else {
    document.documentElement.classList.remove('dark');
    updateThemeIcons(false);
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcons(isDark);
      showToast(`Switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'info');
    });
  });
}

function updateThemeIcons(isDark) {
  const sunIcons = document.querySelectorAll('.theme-icon-sun');
  const moonIcons = document.querySelectorAll('.theme-icon-moon');

  sunIcons.forEach(icon => {
    if (isDark) {
      icon.classList.remove('hidden');
    } else {
      icon.classList.add('hidden');
    }
  });

  moonIcons.forEach(icon => {
    if (isDark) {
      icon.classList.add('hidden');
    } else {
      icon.classList.remove('hidden');
    }
  });
}

/* ==========================================================================
   2. Mobile Navigation Toggle
   ========================================================================== */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    });

    // Close mobile menu when clicking nav link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

/* ==========================================================================
   3. Navbar Sticky Effect & Active Page Link
   ========================================================================== */
function initNavbarScrollAndActive() {
  const navbar = document.getElementById('main-navbar');
  
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.classList.add('shadow-lg', 'py-3');
        navbar.classList.remove('py-4');
      } else {
        navbar.classList.remove('shadow-lg');
        navbar.classList.add('py-4');
      }
    });
  }

  // Highlight active menu item based on URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('text-teal-600', 'dark:text-teal-400', 'font-bold', 'border-b-2', 'border-teal-600', 'dark:border-teal-400');
      link.classList.remove('text-slate-700', 'dark:text-slate-300');
    } else {
      link.classList.remove('border-b-2', 'border-teal-600', 'dark:border-teal-400');
    }
  });
}

/* ==========================================================================
   4. FAQ Accordion
   ========================================================================== */
function initFAQAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items in same accordion
        accordionItems.forEach(otherItem => {
          otherItem.classList.remove('active');
        });

        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

/* ==========================================================================
   5. Sitter Search & Filtering (for find-sitter.html)
   ========================================================================== */
const mockSitters = [
  {
    id: 1,
    name: "Sarah Jenkins",
    location: "San Francisco, CA",
    city: "san francisco",
    rating: 4.9,
    reviews: 52,
    service: "house-sitting",
    petType: "dogs",
    price: 45,
    experience: "6 years exp • Vet Tech Certified",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    badges: ["Super Sitter", "Background Verified"],
    bio: "Passionate animal lover with 6+ years of veterinary nursing experience. Dedicated to giving your pets royal treatment in the comfort of your home."
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "San Francisco, CA",
    city: "san francisco",
    rating: 5.0,
    reviews: 38,
    service: "pet-boarding",
    petType: "dogs",
    price: 55,
    experience: "4 years exp • Fenced Backyard",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    badges: ["Top Rated", "Fenced Yard"],
    bio: "I host dogs in my spacious home with a fully fenced half-acre backyard. Daily photo updates, playtime, and endless belly rubs guaranteed!"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Oakland, CA",
    city: "oakland",
    rating: 4.8,
    reviews: 29,
    service: "dog-walking",
    petType: "dogs",
    price: 25,
    experience: "3 years exp • Pet First Aid Certified",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    badges: ["GPS Walks", "CPR Certified"],
    bio: "Active dog walker providing energetic 30-min and 60-min walks. I send live GPS walk maps, photos, and potty updates with every walk!"
  },
  {
    id: 4,
    name: "David Miller",
    location: "Berkeley, CA",
    city: "berkeley",
    rating: 4.9,
    reviews: 44,
    service: "pet-sitting",
    petType: "cats",
    price: 35,
    experience: "5 years exp • Cat Whisperer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    badges: ["Cat Specialist", "Medication Trained"],
    bio: "Specialized in feline care, shy cats, and senior pets. Experienced in oral & injectable medication administration and litter maintenance."
  },
  {
    id: 5,
    name: "Jessica Taylor",
    location: "San Jose, CA",
    city: "san jose",
    rating: 5.0,
    reviews: 61,
    service: "overnight-care",
    petType: "dogs",
    price: 60,
    experience: "8 years exp • 24/7 Availability",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    badges: ["Overnight Pro", "Repeat Favorite"],
    bio: "Dedicated overnight house & pet sitter. Your home is kept spotless and safe while your furry family members enjoy soothing bedtime care."
  },
  {
    id: 6,
    name: "Alex Thompson",
    location: "San Francisco, CA",
    city: "san francisco",
    rating: 4.7,
    reviews: 19,
    service: "home-checkins",
    petType: "birds",
    price: 20,
    experience: "2 years exp • Exotics & Birds Specialist",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
    badges: ["Exotic Pets", "Flexible Drop-ins"],
    bio: "Experienced with dogs, cats, exotic birds, and reptiles! Reliable 30-minute home visits for feeding, cage cleaning, and hydration."
  }
];

function initSitterSearchAndFilter() {
  const sitterGrid = document.getElementById('sitter-results-grid');
  if (!sitterGrid) return; // Not on find-sitter page

  const locationInput = document.getElementById('filter-location');
  const serviceSelect = document.getElementById('filter-service');
  const petSelect = document.getElementById('filter-pet');
  const maxPriceInput = document.getElementById('filter-price');
  const priceValueDisplay = document.getElementById('price-val-display');
  const sortSelect = document.getElementById('filter-sort');
  const resetBtn = document.getElementById('reset-filters-btn');
  const resultsCounter = document.getElementById('sitter-count-display');

  // Check URL Query Parameters for pre-filled filters
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('service') && serviceSelect) {
    serviceSelect.value = urlParams.get('service');
  }
  if (urlParams.has('location') && locationInput) {
    locationInput.value = urlParams.get('location');
  }

  function renderSitters() {
    const locVal = (locationInput?.value || '').toLowerCase().trim();
    const serviceVal = serviceSelect?.value || 'all';
    const petVal = petSelect?.value || 'all';
    const maxPrice = parseInt(maxPriceInput?.value || '100');
    const sortVal = sortSelect?.value || 'rating';

    if (priceValueDisplay && maxPriceInput) {
      priceValueDisplay.textContent = `$${maxPrice}`;
    }

    let filtered = mockSitters.filter(sitter => {
      const matchesLoc = !locVal || sitter.location.toLowerCase().includes(locVal) || sitter.city.includes(locVal);
      const matchesService = serviceVal === 'all' || sitter.service === serviceVal;
      const matchesPet = petVal === 'all' || sitter.petType === petVal;
      const matchesPrice = sitter.price <= maxPrice;
      return matchesLoc && matchesService && matchesPet && matchesPrice;
    });

    // Sorting
    if (sortVal === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    } else if (sortVal === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (resultsCounter) {
      resultsCounter.textContent = `Showing ${filtered.length} verified sitter${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
      sitterGrid.innerHTML = `
        <div class="col-span-full py-12 text-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
          <i class="fa-solid fa-shield-cat text-5xl text-slate-400 mb-4"></i>
          <h3 class="text-xl font-bold text-slate-800 dark:text-slate-200">No sitters found matching your criteria</h3>
          <p class="text-slate-600 dark:text-slate-400 mt-2 mb-6">Try broadening your search location, adjusting the max price slider, or choosing a different service.</p>
          <button id="clear-filters-trigger" class="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-xl transition-colors shadow-sm">
            Reset Search Filters
          </button>
        </div>
      `;
      document.getElementById('clear-filters-trigger')?.addEventListener('click', resetAllFilters);
      return;
    }

    sitterGrid.innerHTML = filtered.map(sitter => `
      <div class="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 hover-lift flex flex-col overflow-hidden">
        <div class="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-700">
          <img src="${sitter.image}" alt="${sitter.name}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105" referrerPolicy="no-referrer">
          <div class="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-sm flex items-center gap-1">
            <i class="fa-solid fa-star text-amber-400"></i> ${sitter.rating} (${sitter.reviews})
          </div>
          <div class="absolute bottom-3 left-3 flex gap-1.5 flex-wrap">
            ${sitter.badges.map(b => `<span class="bg-teal-600/90 text-white backdrop-blur-md text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm">${b}</span>`).join('')}
          </div>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex justify-between items-start gap-2 mb-1">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">${sitter.name}</h3>
              <div class="text-right">
                <span class="text-xl font-extrabold text-teal-600 dark:text-teal-400">$${sitter.price}</span>
                <span class="text-xs text-slate-500 dark:text-slate-400">/night</span>
              </div>
            </div>
            <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1">
              <i class="fa-solid fa-location-dot text-teal-500"></i> ${sitter.location}
            </p>
            <p class="text-xs text-slate-600 dark:text-slate-300 font-medium bg-slate-100 dark:bg-slate-700/60 px-3 py-1.5 rounded-lg mb-3 inline-block">
              <i class="fa-solid fa-award text-amber-500 mr-1"></i> ${sitter.experience}
            </p>
            <p class="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-4 leading-relaxed">
              "${sitter.bio}"
            </p>
          </div>
          <div class="pt-4 border-t border-slate-100 dark:border-slate-700/80 flex gap-2">
            <button onclick="openSitterProfile(${sitter.id})" class="flex-1 py-2 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors text-center">
              View Profile
            </button>
            <button onclick="openBookingModal('${sitter.name}', ${sitter.price})" class="flex-1 py-2 px-3 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors shadow-sm text-center">
              Book Now
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function resetAllFilters() {
    if (locationInput) locationInput.value = '';
    if (serviceSelect) serviceSelect.value = 'all';
    if (petSelect) petSelect.value = 'all';
    if (maxPriceInput) maxPriceInput.value = '100';
    if (sortSelect) sortSelect.value = 'rating';
    renderSitters();
    showToast('Filters reset', 'info');
  }

  // Event Listeners
  locationInput?.addEventListener('input', renderSitters);
  serviceSelect?.addEventListener('change', renderSitters);
  petSelect?.addEventListener('change', renderSitters);
  maxPriceInput?.addEventListener('input', renderSitters);
  sortSelect?.addEventListener('change', renderSitters);
  resetBtn?.addEventListener('click', resetAllFilters);

  // Initial render
  renderSitters();
}

/* ==========================================================================
   6. Sitter Profile & Booking Modals
   ========================================================================== */
window.openSitterProfile = function(sitterId) {
  const sitter = mockSitters.find(s => s.id === sitterId);
  if (!sitter) return;

  const modalOverlay = document.createElement('div');
  modalOverlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in";
  modalOverlay.id = "sitter-profile-modal";

  modalOverlay.innerHTML = `
    <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 relative max-h-[90vh] overflow-y-auto">
      <button onclick="document.getElementById('sitter-profile-modal').remove()" class="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xl w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center transition-colors">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-6">
        <img src="${sitter.image}" alt="${sitter.name}" class="w-28 h-28 rounded-2xl object-cover shadow-md border-2 border-teal-500">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white">${sitter.name}</h2>
            <span class="text-teal-600"><i class="fa-solid fa-circle-check"></i></span>
          </div>
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-2">
            <i class="fa-solid fa-location-dot text-teal-500"></i> ${sitter.location}
          </p>
          <div class="flex items-center gap-3 text-sm">
            <span class="font-bold text-amber-500 flex items-center gap-1">
              <i class="fa-solid fa-star"></i> ${sitter.rating} (${sitter.reviews} reviews)
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-teal-600 dark:text-teal-400 font-bold">$${sitter.price}/night</span>
          </div>
        </div>
      </div>

      <div class="space-y-4 text-sm text-slate-600 dark:text-slate-300">
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-base mb-2">About ${sitter.name}</h4>
          <p class="leading-relaxed">${sitter.bio}</p>
        </div>
        <div class="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h4 class="font-bold text-slate-900 dark:text-white mb-2">Qualifications & Background</h4>
          <ul class="space-y-1.5 text-xs">
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-teal-500"></i> Passed background & safety check</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-teal-500"></i> ${sitter.experience}</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-teal-500"></i> Covered by $1M Premium Pet Injury Insurance</li>
            <li class="flex items-center gap-2"><i class="fa-solid fa-check text-teal-500"></i> Response rate: 100% within 1 hour</li>
          </ul>
        </div>
      </div>

      <div class="mt-8 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
        <button onclick="document.getElementById('sitter-profile-modal').remove()" class="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-700">
          Close
        </button>
        <button onclick="document.getElementById('sitter-profile-modal').remove(); openBookingModal('${sitter.name}', ${sitter.price});" class="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-md transition-colors">
          Book ${sitter.name.split(' ')[0]}
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modalOverlay);
};

window.openBookingModal = function(sitterName, pricePerNight) {
  const existing = document.getElementById('booking-modal');
  if (existing) existing.remove();

  const modalOverlay = document.createElement('div');
  modalOverlay.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in";
  modalOverlay.id = "booking-modal";

  modalOverlay.innerHTML = `
    <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 relative">
      <button onclick="document.getElementById('booking-modal').remove()" class="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xl w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center transition-colors">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-1">Book Pet Sitting</h3>
      <p class="text-sm text-slate-500 dark:text-slate-400 mb-6">Booking with <span class="text-teal-600 font-bold dark:text-teal-400">${sitterName}</span> ($${pricePerNight}/night)</p>

      <form id="booking-submit-form" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Service</label>
          <select required class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-teal-500 outline-none">
            <option value="house-sitting">House Sitting ($${pricePerNight}/night)</option>
            <option value="pet-boarding">Pet Boarding ($${pricePerNight + 10}/night)</option>
            <option value="dog-walking">Dog Walking ($${Math.round(pricePerNight * 0.5)}/walk)</option>
            <option value="drop-in">Drop-in Check-in ($${Math.round(pricePerNight * 0.4)}/visit)</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Start Date</label>
            <input type="date" required class="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-teal-500 outline-none">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">End Date</label>
            <input type="date" required class="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-teal-500 outline-none">
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Pet Details & Instructions</label>
          <textarea rows="2" placeholder="Tell ${sitterName} about your pet (Name, breed, temperament)..." class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-teal-500 outline-none"></textarea>
        </div>

        <div class="p-3 bg-teal-50 dark:bg-teal-950/40 rounded-xl border border-teal-200 dark:border-teal-800 text-xs text-teal-800 dark:text-teal-300 flex items-center gap-2">
          <i class="fa-solid fa-lock text-teal-600"></i>
          <span>Free cancellation up to 48 hours before stay starts.</span>
        </div>

        <div class="pt-2 flex justify-end gap-3">
          <button type="button" onclick="document.getElementById('booking-modal').remove()" class="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-700">
            Cancel
          </button>
          <button type="submit" class="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-md transition-colors">
            Confirm Booking Request
          </button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modalOverlay);

  document.getElementById('booking-submit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('booking-modal').remove();
    showToast(`Booking request sent to ${sitterName}! Check your email for confirmation.`, 'success');
  });
};

/* ==========================================================================
   7. Earnings Calculator (for become-sitter.html)
   ========================================================================== */
function initEarningsCalculator() {
  const hoursSlider = document.getElementById('hours-slider');
  const serviceTypeSelect = document.getElementById('calc-service-type');
  const hoursDisplay = document.getElementById('hours-display');
  const estEarningsDisplay = document.getElementById('est-earnings-display');

  if (!hoursSlider || !estEarningsDisplay) return;

  function calculateEarnings() {
    const hours = parseInt(hoursSlider.value);
    const serviceMultiplier = parseFloat(serviceTypeSelect?.value || '35');
    const monthlyEstimate = Math.round(hours * serviceMultiplier * 4.33);

    if (hoursDisplay) hoursDisplay.textContent = `${hours} hrs / week`;
    estEarningsDisplay.textContent = `$${monthlyEstimate.toLocaleString()}`;
  }

  hoursSlider.addEventListener('input', calculateEarnings);
  serviceTypeSelect?.addEventListener('change', calculateEarnings);
  calculateEarnings();
}

/* ==========================================================================
   8. Pricing Estimator Calculator (for pricing.html)
   ========================================================================== */
function initPricingCalculator() {
  const petCountSelect = document.getElementById('calc-pet-count');
  const daysInput = document.getElementById('calc-days');
  const serviceTierSelect = document.getElementById('calc-service-tier');
  const calculatedPriceDisplay = document.getElementById('calc-total-display');

  if (!daysInput || !calculatedPriceDisplay) return;

  function calculateQuote() {
    const pets = parseInt(petCountSelect?.value || '1');
    const days = Math.max(1, parseInt(daysInput.value || '1'));
    const ratePerDay = parseInt(serviceTierSelect?.value || '45');

    // Multi-pet discount logic (2nd pet is 50% off)
    const totalRatePerDay = ratePerDay + (pets - 1) * (ratePerDay * 0.5);
    const total = Math.round(totalRatePerDay * days);

    calculatedPriceDisplay.textContent = `$${total.toLocaleString()}`;
  }

  petCountSelect?.addEventListener('change', calculateQuote);
  daysInput?.addEventListener('input', calculateQuote);
  serviceTierSelect?.addEventListener('change', calculateQuote);
  calculateQuote();
}

/* ==========================================================================
   9. Form Validations (become-sitter & contact)
   ========================================================================== */
function initFormValidations() {
  // Sitter Application Form
  const sitterForm = document.getElementById('sitter-application-form');
  if (sitterForm) {
    sitterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('sitter-name')?.value.trim();
      const email = document.getElementById('sitter-email')?.value.trim();
      const phone = document.getElementById('sitter-phone')?.value.trim();
      const bio = document.getElementById('sitter-bio')?.value.trim();

      if (!name || !email || !phone || !bio) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      sitterForm.reset();
      showToast('Application submitted successfully! Our safety team will contact you within 24 hours.', 'success');
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-email')?.value.trim();
      const message = document.getElementById('contact-message')?.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in all required contact fields.', 'error');
        return;
      }

      if (!validateEmail(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      contactForm.reset();
      showToast('Thank you! Your message has been sent. We reply within 2 hours.', 'success');
    });
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ==========================================================================
   10. Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  
  let bgClass = 'bg-slate-900 text-white';
  let iconClass = 'fa-solid fa-circle-info text-teal-400';

  if (type === 'success') {
    bgClass = 'bg-emerald-800 text-white';
    iconClass = 'fa-solid fa-circle-check text-emerald-300';
  } else if (type === 'error') {
    bgClass = 'bg-rose-800 text-white';
    iconClass = 'fa-solid fa-circle-xmark text-rose-300';
  }

  toast.className = `${bgClass} px-5 py-3.5 rounded-2xl shadow-2xl text-sm font-medium flex items-center gap-3 border border-white/10 transform transition-all duration-300 translate-y-8 opacity-0 max-w-md`;
  toast.innerHTML = `<i class="${iconClass} text-lg"></i> <span>${message}</span>`;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-8', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
