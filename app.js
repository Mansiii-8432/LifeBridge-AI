// ==========================================================================
// LIFEBRIDGE AI - APPLICATION ENGINE
// ==========================================================================

// Global Application State
const appState = {
  activeTab: 'map-panel',
  selfStatus: 'Safe',
  activeWeatherOverlay: 'wind', // 'wind' or 'rain' or null
  
  // Simulated Map Markers
  markers: [
    { id: 1, name: 'Shelter 1 - North High School', type: 'shelter', x: 400, y: 70, sector: 'Sector A', capacity: '75 / 100 beds', status: 'Operating - medical unit on site, hot meals served.', safe: true },
    { id: 2, name: 'Shelter 2 - Community Stadium', type: 'shelter', x: 480, y: 430, sector: 'Sector D', capacity: '145 / 200 beds', status: 'Operating - high capacity, clothing supplies needed.', safe: true },
    { id: 3, name: 'Shelter 3 - Hilltop Arena', type: 'shelter', x: 620, y: 150, sector: 'Sector B', capacity: '60 / 100 beds', status: 'Operating - emergency power active, safe water source.', safe: true },
    { id: 4, name: 'Sector C Powerline Hazard', type: 'hazard', x: 430, y: 340, sector: 'Sector C', details: 'Downed high-voltage lines. Repair crew dispatched.', urgency: 'High Danger' },
    { id: 5, name: 'Highway 12 Flash Flood', type: 'hazard', x: 380, y: 220, sector: 'Sector C', details: 'Water logging depth 1.2m. Unsafe for passenger vehicles.', urgency: 'Blocked' },
    { id: 6, name: 'Sector B Trauma Center', type: 'medical', x: 680, y: 200, sector: 'Sector B', details: 'Ambulance dispatch active. First aid & minor surgery setups.', status: 'Fully Stocked' },
    { id: 7, name: 'Coastal Area Lowland Flood', type: 'flooded', x: 460, y: 470, sector: 'Sector D', details: 'Water logging depth 0.6m. Flooding warning issued for baseline floors.', urgency: 'Warning' }
  ],

  // Missing Persons Directory
  missingPersons: [
    { id: 1, name: 'David Miller', age: 34, location: 'Sector D', description: 'Wearing blue jacket, gray sweatpants. Left home near coast at 2 PM yesterday.', contactName: 'Sarah Miller (Sister)', contactPhone: '+1 555-0199', status: 'Missing' },
    { id: 2, name: 'Emma Watson', age: 72, location: 'Sector A', description: 'Suffers from mild dementia. Last seen wearing a floral shirt and white sneakers near North park.', contactName: 'John Watson (Son)', contactPhone: '+1 555-0212', status: 'Safe' },
    { id: 3, name: 'Marcus Lin', age: 9, location: 'Sector C', description: 'Wearing red backpack, green rain boots. Separated during Downtown evacuation.', contactName: 'Helena Lin (Mother)', contactPhone: '+1 555-0345', status: 'Reunited' }
  ],

  // Community Aid Listings
  aidRequests: [
    { id: 1, category: 'Water & Food', details: 'Need drinking water for 15 children stranded in Sector C community center.', location: 'Room 5, Sector C Center', contactName: 'Pastor Liam', phone: '+1 555-0455', type: 'request' },
    { id: 2, category: 'Blankets & Clothing', details: 'Temperatures dropping. Requesting 30 dry blankets for senior citizens at Shelter 1.', location: 'Shelter 1, Sector A', contactName: 'Nurse Evelyn', phone: '+1 555-0610', type: 'request' }
  ],
  aidOffers: [
    { id: 1, category: 'Transport & Rescue', details: 'Available 4x4 Offroad vehicle with winch. Can assist in transport through shallow flooded regions.', location: 'Sector B Garage', contactName: 'Mark Davis', phone: '+1 555-0899', type: 'offer' },
    { id: 2, category: 'Volunteer Power', details: 'Team of 5 healthy volunteers ready to help with sandbagging or moving heavy supplies.', location: 'Sector A Base', contactName: 'Jessica Thorne', phone: '+1 555-0722', type: 'offer' }
  ],
  activeAidTab: 'requests', // 'requests' or 'offers'

  // Safety Guides Database
  guides: {
    flood: {
      title: 'Flooding Safety Protocol',
      steps: [
        'Move immediately to higher ground or upper levels of sturdy buildings.',
        'Do NOT attempt to walk, swim, or drive through moving water (6 inches can sweep you away).',
        'If trapped in a building, climb to the roof ONLY if water levels reach upper stories.',
        'Keep emergency supplies in waterproof containers.',
        'Avoid contact with floodwater—it can carry chemical pollutants or pathogens.'
      ]
    },
    cyclone: {
      title: 'Cyclone & Windstorm Safety Protocol',
      steps: [
        'Shelter inside an interior room, closet, or hallway on the lowest level.',
        'Stay away from windows, glass doors, and exterior walls.',
        'Turn off primary electrical breakers and gas valves before storm peak.',
        'Do not go outside during the calm "eye" of the cyclone; winds resume suddenly.',
        'Secure outdoor loose objects that could become high-speed projectiles.'
      ]
    },
    earthquake: {
      title: 'Earthquake Action Protocol',
      steps: [
        'DROP down onto your hands and knees.',
        'COVER your head and neck under a sturdy table or desk.',
        'HOLD ON to your shelter until shaking stops.',
        'If outdoors, move to an open area away from buildings, powerlines, and trees.',
        'Do NOT use elevators. Check for fires, gas leaks, and structure cracks before leaving.'
      ]
    }
  },
  activeGuide: 'flood'
};

// ==========================================================================
// INITIALIZATION
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Setup Lucide icons
  lucide.createIcons();

  // Tab Navigation Listeners
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const tabId = tab.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Render initial items
  renderMapMarkers();
  filterMissingPersons();
  renderAidListings();
  calculateSupplies();
  switchGuide('flood');
  updateStatsDashboard();
});

// Switch active view tabs
function switchTab(tabId) {
  // Update state
  appState.activeTab = tabId;

  // Toggle nav buttons styling
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(t => {
    if (t.getAttribute('data-tab') === tabId) {
      t.classList.add('active');
    } else {
      t.classList.remove('active');
    }
  });

  // Toggle panel visibility
  const panels = document.querySelectorAll('.tab-panel');
  panels.forEach(p => {
    if (p.getAttribute('id') === tabId) {
      p.classList.add('active');
    } else {
      p.classList.remove('active');
    }
  });

  // Re-layout maps or icon creations if needed
  lucide.createIcons();
}

// ==========================================================================
// TAB 1: LIVE MAP & ROUTE CALCULATOR
// ==========================================================================

function renderMapMarkers() {
  const container = document.getElementById('map-markers-container');
  container.innerHTML = '';

  appState.markers.forEach(m => {
    // Check filter checkboxes
    const showShelters = document.getElementById('filter-shelters').checked;
    const showHazards = document.getElementById('filter-hazards').checked;
    const showMedical = document.getElementById('filter-medical').checked;
    const showFlooded = document.getElementById('filter-flooded').checked;

    if (m.type === 'shelter' && !showShelters) return;
    if (m.type === 'hazard' && !showHazards) return;
    if (m.type === 'medical' && !showMedical) return;
    if (m.type === 'flooded' && !showFlooded) return;

    // Create marker DOM elements
    const pin = document.createElement('div');
    pin.className = `map-pin ${m.type}`;
    pin.style.left = `${(m.x / 800) * 100}%`;
    pin.style.top = `${(m.y / 500) * 100}%`;
    
    // Choose icon base
    let iconName = 'help-circle';
    if (m.type === 'shelter') iconName = 'home';
    else if (m.type === 'hazard') iconName = 'shield-alert';
    else if (m.type === 'medical') iconName = 'activity';
    else if (m.type === 'flooded') iconName = 'waves';

    pin.innerHTML = `
      <div class="pin-icon-wrap" onclick="showMarkerDetails(${m.id})">
        <i data-lucide="${iconName}" style="width: 14px; height: 14px;"></i>
      </div>
    `;

    container.appendChild(pin);
  });
  
  lucide.createIcons();
}

function filterMapMarkers() {
  renderMapMarkers();
  hideFlyout();
}

function showMarkerDetails(markerId) {
  const marker = appState.markers.find(m => m.id === markerId);
  if (!marker) return;

  const panel = document.getElementById('marker-detail-panel');
  const badge = document.getElementById('flyout-badge');
  const title = document.getElementById('flyout-title');
  const status = document.getElementById('flyout-status');
  const desc = document.getElementById('flyout-desc');
  const metaTag = document.getElementById('flyout-meta-tag');

  badge.className = `badge ${marker.type}`;
  badge.textContent = marker.type;
  
  title.textContent = marker.name;

  if (marker.type === 'shelter') {
    status.innerHTML = `<strong>Capacity:</strong> ${marker.capacity}`;
    desc.textContent = marker.status;
    metaTag.innerHTML = `<i data-lucide="shield-check"></i> Safe Evacuation Zone`;
    metaTag.style.color = 'var(--green)';
  } else if (marker.type === 'hazard') {
    status.innerHTML = `<strong>Danger Level:</strong> ${marker.urgency}`;
    desc.textContent = marker.details;
    metaTag.innerHTML = `<i data-lucide="alert-triangle"></i> Evacuate Immediately`;
    metaTag.style.color = 'var(--red)';
  } else if (marker.type === 'medical') {
    status.innerHTML = `<strong>Status:</strong> ${marker.status}`;
    desc.textContent = marker.details;
    metaTag.innerHTML = `<i data-lucide="check"></i> Emergency Hub`;
    metaTag.style.color = 'var(--primary)';
  } else {
    status.innerHTML = `<strong>Water Level:</strong> ${marker.urgency}`;
    desc.textContent = marker.details;
    metaTag.innerHTML = `<i data-lucide="droplet"></i> Rising depth`;
    metaTag.style.color = 'var(--blue-light)';
  }

  panel.classList.remove('hidden');
  lucide.createIcons();
}

function hideFlyout() {
  document.getElementById('marker-detail-panel').classList.add('hidden');
}

// Weather Overlays Toggle
function toggleWeatherOverlay(type) {
  const windBtn = document.getElementById('btn-wind-overlay');
  const rainBtn = document.getElementById('btn-rain-overlay');
  const windStreamers = document.getElementById('wind-streamers');
  const radarRain = document.getElementById('radar-rain');

  if (type === 'wind') {
    windBtn.classList.add('active');
    rainBtn.classList.remove('active');
    windStreamers.classList.add('visible');
    radarRain.classList.remove('visible');
    radarRain.classList.add('hidden');
  } else {
    windBtn.classList.remove('active');
    rainBtn.classList.add('active');
    windStreamers.classList.remove('visible');
    radarRain.classList.remove('hidden');
    radarRain.classList.add('visible');
  }
}

// Route Finder Logic
function calculateSafeRoute() {
  const start = document.getElementById('route-start').value;
  const end = document.getElementById('route-end').value;
  const resultBox = document.getElementById('route-result-box');
  const pathElement = document.getElementById('active-navigation-path');

  resultBox.classList.remove('hidden', 'danger');
  
  // Default values
  let routePath = '';
  let description = '';
  let isDanger = false;

  // Simulate routing path rules (checking blocked roads dynamically)
  if (start === 'Sector C' && end === 'Shelter 2') {
    // Downtown to South Coast - blocked route!
    isDanger = true;
    routePath = 'M 400,280 L 680,180 L 600,320 L 480,440';
    description = `⚠️ <strong>Alert:</strong> Direct path down through Sector D is blocked by flooding (depth 1.2m). Safe detour calculated: Route through Sector B East Corridor is safe. Estimated travel: 25 mins.`;
  } else if (start === 'Sector C' && end === 'Shelter 1') {
    // Downtown to North School
    routePath = 'M 400,280 L 400,70';
    description = `✅ <strong>Safe Route Found:</strong> Sector C via Highway 10 North is completely clear. Evacuate to Shelter 1. Estimated travel: 10 mins.`;
  } else if (start === 'Sector B' && end === 'Shelter 3') {
    routePath = 'M 680,180 L 620,150';
    description = `✅ <strong>Route Open:</strong> Sector B East to Hilltop Arena shelter is fully secure. Travel time: 5 mins.`;
  } else if (start === 'Sector D' && end === 'Shelter 2') {
    routePath = 'M 460,470 L 480,430';
    description = `⚠️ <strong>Caution:</strong> Flooded streets in lowlands. High-ground path to Shelter 2 is walkable, but avoid small vehicles. Travel time: 8 mins.`;
  } else {
    // Generic paths
    routePath = 'M 400,280 L 680,180 L 400,70';
    description = `✅ <strong>Route Open:</strong> Multi-sector path generated. Clear of active severe blockages. Drive with headlights on.`;
  }

  // Render SVG route
  pathElement.setAttribute('d', routePath);
  pathElement.classList.remove('hidden');

  // Display description box
  resultBox.innerHTML = description;
  if (isDanger) {
    resultBox.classList.add('danger');
  }
}

// Add Hazard report from the form
function submitHazardReport() {
  const type = document.getElementById('report-type').value;
  const sector = document.getElementById('report-sector').value;
  const desc = document.getElementById('report-desc').value;

  if (!desc.trim()) {
    alert('Please enter a description for the hazard.');
    return;
  }

  // Calculate random placement inside selected Sector quadrants
  let x = 400, y = 250;
  if (sector === 'Sector A') { x = 320 + Math.random() * 150; y = 80 + Math.random() * 80; }
  else if (sector === 'Sector B') { x = 550 + Math.random() * 150; y = 140 + Math.random() * 120; }
  else if (sector === 'Sector C') { x = 300 + Math.random() * 180; y = 240 + Math.random() * 80; }
  else if (sector === 'Sector D') { x = 420 + Math.random() * 120; y = 380 + Math.random() * 80; }

  const newId = appState.markers.length + 1;
  const newMarker = {
    id: newId,
    name: `User Reported: ${type === 'hazard' ? 'Road Blockage' : type === 'flooded' ? 'Water Logging' : 'Medical Need'}`,
    type: type,
    x: Math.round(x),
    y: Math.round(y),
    sector: sector,
    details: desc,
    urgency: type === 'medical' ? 'Urgent' : 'Needs Verification'
  };

  appState.markers.push(newMarker);
  renderMapMarkers();
  updateStatsDashboard();
  
  // Clean Form
  document.getElementById('report-desc').value = '';
  
  // Show confirmation alert
  alert(`Hazard report submitted successfully! A temporary icon has been registered in ${sector}.`);
}

// ==========================================================================
// TAB 2: AI SAFETY RESPONSE CHAT ASSISTANT
// ==========================================================================

function sendChatMessage() {
  const inputEl = document.getElementById('chat-user-input');
  const userText = inputEl.value.trim();
  if (!userText) return;

  // Append user message
  appendMessage('user', userText);
  inputEl.value = '';

  // Simulate typing delay
  const typingMessage = appendMessage('assistant', '<span class="status-dot green"></span> Processing response...');
  
  setTimeout(() => {
    typingMessage.remove();
    const aiResponse = generateAIResponse(userText);
    appendMessage('assistant', aiResponse);
  }, 1200);
}

function sendSuggestedQuery(queryText) {
  appendMessage('user', queryText);
  const typingMessage = appendMessage('assistant', '<span class="status-dot green"></span> Retrieving shelter data...');
  
  setTimeout(() => {
    typingMessage.remove();
    const aiResponse = generateAIResponse(queryText);
    appendMessage('assistant', aiResponse);
  }, 1000);
}

function appendMessage(sender, text) {
  const container = document.getElementById('chat-messages');
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  msg.innerHTML = `<p>${text}</p>`;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  return msg;
}

// Simulated LLM responder
function generateAIResponse(text) {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('shelter') || lowerText.includes('where is the nearest')) {
    return `Based on active databases, here are the shelters nearest to you:<br><br>
    🏠 <strong>Shelter 1 (North High School):</strong> Sector A (North). Current Occupancy: 75/100 beds. <em>Has full medical team.</em> Route via Highway 10 is clear.<br>
    🏠 <strong>Shelter 3 (Hilltop Arena):</strong> Sector B (East). Current Occupancy: 60/100 beds. <em>Emergency power active.</em> Route open.<br><br>
    ⚠️ <em>Avoid Shelter 2 (Sector D) at the moment if traveling from Sector C due to road blockages on Main Bridge.</em>`;
  }
  
  if (lowerText.includes('route') || lowerText.includes('road') || lowerText.includes('highway')) {
    return `🗺️ <strong>Active Evacuation Road Status:</strong><br><br>
    🟢 <strong>Highway 10 North:</strong> Fully open and safe.<br>
    🟢 <strong>Sector B East bypass:</strong> Open. Suitable for all passenger vehicles.<br>
    🔴 <strong>Highway 12 South:</strong> Blocked by water logging (depth 1.2m) near Sector C Downtown crossover.<br><br>
    You can use the <strong>Safe Route Finder</strong> tool in the map tab to plot a step-by-step detour route based on your current sector.`;
  }
  
  if (lowerText.includes('water') || lowerText.includes('supply') || lowerText.includes('liters') || lowerText.includes('food')) {
    return `📦 <strong>Survival Supply Standard Rations:</strong><br><br>
    - <strong>Water:</strong> 3 liters per person per day (1.5L for drinking, 1.5L for sanitation/food prep).<br>
    - <strong>Food:</strong> 2,000 to 2,500 kcal per person per day (dry, non-perishable canned food).<br>
    - <strong>Power:</strong> 1 flashlight, battery bank per smartphone, and battery-powered radio.<br><br>
    Navigate to the <strong>Supply Planner</strong> tab for a customizable checklist printout calculated precisely for your family size.`;
  }
  
  if (lowerText.includes('earthquake')) {
    return `🚨 <strong>EARTHQUAKE IMMEDIATE ACTION GUIDE:</strong><br><br>
    1. <strong>DROP:</strong> Drop onto your hands and knees to prevent being knocked over.<br>
    2. <strong>COVER:</strong> Take cover under a heavy table, desk, or bed. Protect head/neck.<br>
    3. <strong>HOLD ON:</strong> Hold on to your protective shelter until shaking halts.<br><br>
    If outdoors, immediately seek clear ground. Keep away from glass panes, structural pillars, and overhead electrical lines.`;
  }

  if (lowerText.includes('flood') || lowerText.includes('cyclone')) {
    return `🚨 <strong>FLOOD & CYCLONE IMMEDIATE ACTION GUIDE:</strong><br><br>
    1. Head to higher ground immediately. Avoid basements or low-elevation rooms.<br>
    2. Unplug heavy household electronic devices. Turn off gas valves.<br>
    3. Keep a battery radio tuned to emergency broadcasts.<br>
    4. Do not walk or drive through flowing water. A small current can carry a vehicle.<br>
    5. Call SOS or use the LifeBridge SOS button in the top right to signal your coordinates.`;
  }

  return `I have parsed your emergency inquiry: "${text}".<br><br>
  For immediate assistance, please look at the <strong>Live Map</strong> tab for hazard locations, update your status using the <strong>Update Status</strong> button on top, or press <strong>SOS Emergency</strong> if you are in danger and need search and rescue dispatch.`;
}

// Switch Disaster safety guides on side panel
function switchGuide(type) {
  appState.activeGuide = type;

  // Toggle active class on guide buttons
  const buttons = document.querySelectorAll('.guide-tab-btn');
  buttons.forEach(btn => {
    if (btn.textContent.toLowerCase() === type) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Populate data
  const guideData = appState.guides[type];
  const box = document.getElementById('active-guide-box');
  
  let stepsListHTML = `<div class="guide-section-title">${guideData.title}</div><ol class="guide-list">`;
  guideData.steps.forEach(step => {
    stepsListHTML += `<li>${step}</li>`;
  });
  stepsListHTML += `</ol>`;
  
  box.innerHTML = stepsListHTML;
}

// ==========================================================================
// TAB 3: MISSING PERSONS BULLETIN BOARD
// ==========================================================================

function registerMissingPerson(event) {
  event.preventDefault();

  const name = document.getElementById('missing-name').value.trim();
  const age = parseInt(document.getElementById('missing-age').value);
  const location = document.getElementById('missing-location').value;
  const description = document.getElementById('missing-description').value.trim();
  const contactName = document.getElementById('missing-contact-name').value.trim();
  const contactPhone = document.getElementById('missing-contact-phone').value.trim();

  if (!name || !description || !contactName || !contactPhone) {
    alert('Please fill out all fields in the registration form.');
    return;
  }

  const newPerson = {
    id: appState.missingPersons.length + 1,
    name,
    age,
    location,
    description,
    contactName,
    contactPhone,
    status: 'Missing'
  };

  appState.missingPersons.unshift(newPerson); // Add to beginning
  filterMissingPersons();
  updateStatsDashboard();

  // Reset form
  document.getElementById('missing-person-form').reset();
  alert(`Missing person record for ${name} registered successfully. It is now searchable on the public board.`);
}

function filterMissingPersons() {
  const searchQuery = document.getElementById('search-missing-name').value.toLowerCase();
  const statusFilter = document.getElementById('filter-missing-status').value;
  const grid = document.getElementById('missing-persons-grid');

  grid.innerHTML = '';

  const filtered = appState.missingPersons.filter(person => {
    const matchesName = person.name.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || person.status === statusFilter;
    return matchesName && matchesStatus;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="message system-msg" style="grid-column: 1/-1;">No reports match search criteria.</div>`;
    return;
  }

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'person-card';
    
    let statusClass = p.status.toLowerCase();

    card.innerHTML = `
      <span class="person-badge ${statusClass}">${p.status}</span>
      <h4 class="person-name">${p.name}</h4>
      <span class="person-age">Age: ${p.age} • ${p.location}</span>
      
      <div class="person-meta-item">
        <i data-lucide="text"></i>
        <span>${p.description}</span>
      </div>
      
      <div class="person-meta-item">
        <i data-lucide="phone"></i>
        <span>Contact: ${p.contactName} (${p.contactPhone})</span>
      </div>

      <div class="card-actions">
        <select class="status-change-select" onchange="updatePersonStatus(${p.id}, this.value)">
          <option value="Missing" ${p.status === 'Missing' ? 'selected' : ''}>Status: Missing</option>
          <option value="Safe" ${p.status === 'Safe' ? 'selected' : ''}>Status: Safe</option>
          <option value="Reunited" ${p.status === 'Reunited' ? 'selected' : ''}>Status: Reunited</option>
        </select>
      </div>
    `;

    grid.appendChild(card);
  });

  lucide.createIcons();
}

function updatePersonStatus(id, newStatus) {
  const person = appState.missingPersons.find(p => p.id === id);
  if (person) {
    person.status = newStatus;
    filterMissingPersons();
    updateStatsDashboard();
  }
}

// ==========================================================================
// TAB 4: COMMUNITY AID & VOLUNTEER HUB
// ==========================================================================

let aidFormType = 'request'; // 'request' or 'offer'

function switchAidFormType(type) {
  aidFormType = type;
  const btnRequest = document.getElementById('btn-switch-aid-request');
  const btnOffer = document.getElementById('btn-switch-aid-offer');
  const submitBtn = document.getElementById('btn-aid-submit');
  const label = document.getElementById('aid-item-label');

  if (type === 'request') {
    btnRequest.classList.add('active');
    btnOffer.classList.remove('active');
    submitBtn.textContent = 'Post Request';
    submitBtn.className = 'action-btn-primary full-width';
    label.textContent = 'Needed Supplies / Resource Type';
  } else {
    btnRequest.classList.remove('active');
    btnOffer.classList.add('active');
    submitBtn.textContent = 'Register Support Offer';
    submitBtn.className = 'action-btn-primary full-width'; // Or a custom accent
    label.textContent = 'Support Offered / Resource Type';
  }
}

function submitAidPost(event) {
  event.preventDefault();

  const category = document.getElementById('aid-category').value;
  const location = document.getElementById('aid-location').value.trim();
  const details = document.getElementById('aid-details').value.trim();
  const contactName = document.getElementById('aid-contact-name').value.trim();
  const phone = document.getElementById('aid-contact-phone').value.trim();

  if (!location || !details || !contactName || !phone) {
    alert('Please fill out all fields.');
    return;
  }

  const list = aidFormType === 'request' ? appState.aidRequests : appState.aidOffers;
  const newPost = {
    id: list.length + 1,
    category,
    details,
    location,
    contactName,
    phone,
    type: aidFormType
  };

  list.unshift(newPost);
  renderAidListings();
  updateStatsDashboard();

  // Reset form
  document.getElementById('aid-post-form').reset();
  alert(`Your ${aidFormType} for ${category} has been posted successfully.`);
}

function toggleAidListDisplay(tabType) {
  appState.activeAidTab = tabType;
  
  const requestsTab = document.getElementById('tab-btn-requests');
  const offersTab = document.getElementById('tab-btn-offers');

  if (tabType === 'requests') {
    requestsTab.classList.add('active');
    offersTab.classList.remove('active');
  } else {
    requestsTab.classList.remove('active');
    offersTab.classList.add('active');
  }

  renderAidListings();
}

function renderAidListings() {
  const grid = document.getElementById('aid-board-grid');
  grid.innerHTML = '';

  const list = appState.activeAidTab === 'requests' ? appState.aidRequests : appState.aidOffers;

  if (list.length === 0) {
    grid.innerHTML = `<div class="message system-msg" style="grid-column: 1/-1;">No postings listed on this board yet.</div>`;
    return;
  }

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'aid-card';

    const typeBadge = item.type === 'request' ? 'Request' : 'Offer';

    card.innerHTML = `
      <div class="aid-card-header">
        <h4 class="aid-card-title">${item.category}</h4>
        <span class="aid-type-badge ${item.type}">${typeBadge}</span>
      </div>
      <p class="aid-desc">${item.details}</p>
      <div class="aid-footer">
        <div class="aid-meta-row">
          <span><strong>Location:</strong> ${item.location}</span>
        </div>
        <div class="aid-meta-row">
          <span><strong>Contact:</strong> ${item.contactName}</span>
        </div>
        <button class="aid-contact-btn" onclick="contactAidPoster('${item.contactName}', '${item.phone}')">
          <i data-lucide="phone"></i> Call Contact
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  lucide.createIcons();
}

function contactAidPoster(name, phone) {
  alert(`Dialing ${name} at ${phone}... (Simulation call successful)`);
}

// ==========================================================================
// TAB 5: EMERGENCY SUPPLY PLANNER
// ==========================================================================

function calculateSupplies() {
  const people = parseInt(document.getElementById('planner-people').value) || 1;
  const days = parseInt(document.getElementById('planner-days').value) || 3;
  const threat = document.getElementById('planner-threat').value;

  // Recommended Formulas
  const waterLiters = people * 3 * days; 
  const foodCalories = people * 2000 * days;

  // Update summary counts
  document.getElementById('calc-summary-water').textContent = `${waterLiters} Liters`;
  document.getElementById('calc-summary-food').textContent = `${foodCalories.toLocaleString()} kcal`;
  document.getElementById('threat-title-text').textContent = threat.charAt(0).toUpperCase() + threat.slice(1);

  // Rations list
  const rationsUl = document.getElementById('checklist-rations');
  rationsUl.innerHTML = `
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span><strong>${waterLiters}L Drinking & Hygiene Water</strong> (minimum 3L per person daily)</span>
      </label>
    </li>
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span><strong>${(people * 0.5 * days).toFixed(1)}kg dry food</strong> (cans, protein bars, high calorie meals)</span>
      </label>
    </li>
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span><strong>Manual Can Opener</strong> and camping utensils</span>
      </label>
    </li>
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span>Baby formula/pet food (if applicable)</span>
      </label>
    </li>
  `;

  // Medical list
  const medicalUl = document.getElementById('checklist-medical');
  medicalUl.innerHTML = `
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span>First aid manual & sterile bandages/gauze</span>
      </label>
    </li>
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span>Prescription medicines (${days}-day cycle backup)</span>
      </label>
    </li>
    <li>
      <label class="checklist-item-label">
        <input type="checkbox">
        <span>Sanitation items (soap, moist wipes, heavy trash bags)</span>
      </label>
    </li>
  `;

  // Tools list based on disaster type
  const toolsUl = document.getElementById('checklist-tools');
  let toolsHTML = '';

  if (threat === 'flood') {
    toolsHTML = `
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Life Jackets / personal flotation device for each member</span>
        </label>
      </li>
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Waterproof dry-bag for phones & identity papers</span>
        </label>
      </li>
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Rubber boots & heavy duty utility gloves</span>
        </label>
      </li>
    `;
  } else if (threat === 'cyclone') {
    toolsHTML = `
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Heavy tarp & duct tape to patch leaking windows</span>
        </label>
      </li>
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Battery-powered radio & spare batteries</span>
        </label>
      </li>
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Plywood sheets or window protection shutters</span>
        </label>
      </li>
    `;
  } else {
    // Earthquake
    toolsHTML = `
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Dust masks to filter pulverized concrete/debris</span>
        </label>
      </li>
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>High-decibel emergency Whistle to signal location</span>
        </label>
      </li>
      <li>
        <label class="checklist-item-label">
          <input type="checkbox">
          <span>Sturdy shoes/boots near the bed to tread on broken glass</span>
        </label>
      </li>
    `;
  }
  toolsUl.innerHTML = toolsHTML;
}

function printChecklist() {
  window.print();
}

// ==========================================================================
// TAB 6: CRISIS ANALYTICS DASHBOARD
// ==========================================================================

function updateStatsDashboard() {
  // Count active hazards
  const activeHazards = appState.markers.filter(m => m.type === 'hazard' || m.type === 'flooded').length;
  document.getElementById('stat-active-incidents').textContent = activeHazards;

  // Safe registry count
  const safeCount = appState.missingPersons.filter(p => p.status === 'Safe' || p.status === 'Reunited').length + 125; 
  document.getElementById('stat-safe-registries').textContent = safeCount;

  // Shelter Occupancy calculation
  let totalBeds = 400;
  let occupiedBeds = 280;
  // Dynamic occupancy representation
  document.getElementById('stat-shelter-capacity').textContent = `${occupiedBeds} / ${totalBeds}`;

  // Volunteers calculation
  const totalVolunteers = appState.aidOffers.length * 5 + 32;
  document.getElementById('stat-volunteers').textContent = totalVolunteers;

  // Update Hazard bars lengths
  const sA_count = appState.markers.filter(m => m.sector === 'Sector A' && (m.type === 'hazard' || m.type === 'flooded')).length;
  const sB_count = appState.markers.filter(m => m.sector === 'Sector B' && (m.type === 'hazard' || m.type === 'flooded')).length;
  const sC_count = appState.markers.filter(m => m.sector === 'Sector C' && (m.type === 'hazard' || m.type === 'flooded')).length;
  const sD_count = appState.markers.filter(m => m.sector === 'Sector D' && (m.type === 'hazard' || m.type === 'flooded')).length;

  const barValA = document.querySelector('.bar-val.s-a');
  const barValB = document.querySelector('.bar-val.s-b');
  const barValC = document.querySelector('.bar-val.s-c');
  const barValD = document.querySelector('.bar-val.s-d');
  const barFillA = document.querySelector('.bar-fill.s-a');
  const barFillB = document.querySelector('.bar-fill.s-b');
  const barFillC = document.querySelector('.bar-fill.s-c');
  const barFillD = document.querySelector('.bar-fill.s-d');

  if (barValA) barValA.textContent = sA_count;
  if (barValB) barValB.textContent = sB_count;
  if (barValC) barValC.textContent = sC_count;
  if (barValD) barValD.textContent = sD_count;
  if (barFillA) barFillA.style.width = `${Math.min(100, sA_count * 20)}%`;
  if (barFillB) barFillB.style.width = `${Math.min(100, sB_count * 20)}%`;
  if (barFillC) barFillC.style.width = `${Math.min(100, sC_count * 20)}%`;
  if (barFillD) barFillD.style.width = `${Math.min(100, sD_count * 20)}%`;
}

// ==========================================================================
// MODALS & SOS ALERTS
// ==========================================================================

function toggleStatusModal() {
  const modal = document.getElementById('status-modal');
  modal.classList.toggle('hidden');
}

function setSelfStatus(status) {
  appState.selfStatus = status;

  // Change classes on header status bullet
  const indicator = document.getElementById('self-status-indicator');
  const dot = indicator.querySelector('.status-dot');
  const text = indicator.querySelector('.status-text');

  dot.className = 'status-dot';
  if (status === 'Safe') {
    dot.classList.add('green');
    text.textContent = 'Your Status: Safe';
  } else if (status === 'Isolated') {
    dot.classList.add('orange');
    text.textContent = 'Your Status: Isolated';
  } else {
    dot.classList.add('red');
    text.textContent = 'Your Status: SOS Assistance';
  }

  // Update modal active button state
  const buttons = document.querySelectorAll('.status-select-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    if (status === 'Safe' && btn.classList.contains('safe')) btn.classList.add('active');
    if (status === 'Isolated' && btn.classList.contains('isolated')) btn.classList.add('active');
    if (status === 'Need Assistance' && btn.classList.contains('assistance')) btn.classList.add('active');
  });

  toggleStatusModal();
}

function triggerSOS() {
  const modal = document.getElementById('sos-modal');
  const active = modal.classList.toggle('hidden');

  if (active === false) { // opened
    const gpsField = document.getElementById('gps-coords');
    gpsField.textContent = 'Detecting Location...';
    
    // Simulate GPS ping
    setTimeout(() => {
      gpsField.textContent = `Lat: 34.0522° N, Lon: -118.2437° W (Downtown Hub)`;
    }, 1500);
  }
}

function toggleSOS() {
  document.getElementById('sos-modal').classList.add('hidden');
}
