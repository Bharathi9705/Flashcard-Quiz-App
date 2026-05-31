/* ==========================================================================
   AURAPROJECT: RESUME BUILDER ENGINE (VANILLA CORE)
   ========================================================================== */

// 1. Initial State Definition with Beautiful Professional Default Demo Data
const demoResumeData = {
  fullName: "Sarah Jenkins",
  jobTitle: "Senior Frontend Architect",
  email: "sarah.j@example.com",
  phone: "+1 (555) 019-2834",
  location: "San Francisco, CA",
  website: "https://sarahjenkins.dev",
  linkedin: "linkedin.com/in/sarahj",
  github: "github.com/sarahj-dev",
  summary: "Passionate Frontend Architect with 7+ years of experience spearheading the development of high-performance web systems. Expert in React, modern JavaScript architectures, responsive aesthetics, and glassmorphism UI. Proven history of leading engineering squads to deliver consumer-facing web architectures that reduce page latency and elevate conversion rates.",
  experience: [
    {
      company: "Innovate Labs Corp",
      role: "Lead Frontend Engineer",
      location: "San Francisco, CA",
      dates: "2023 - Present",
      current: true,
      description: "Spearheaded front-end migration from legacy systems to Next.js and custom CSS grid architectures, improving Core Web Vitals scores by 45% and page load speeds by 1.2 seconds.\nDirected a cross-functional team of 6 engineers to build a glassmorphic design system package, adopted across 4 major business divisions.\nIntegrated complex dashboard visualizations with canvas components, handling high-frequency telemetry data with sub-16ms render speeds."
    },
    {
      company: "PixelPerfect Solutions",
      role: "Senior UI Engineer",
      location: "Austin, TX",
      dates: "2020 - 2023",
      current: false,
      description: "Designed and implemented interactive user interfaces and micro-animations, boosting user engagement metrics by 28% across high-traffic platforms.\nCollaborated directly with UI/UX designers to implement pixel-perfect aesthetic experiences, adhering strictly to WCAG AA accessibility standards."
    }
  ],
  education: [
    {
      school: "University of California, Berkeley",
      degree: "B.S. in Computer Science & Interactive Design",
      location: "Berkeley, CA",
      dates: "2016 - 2020",
      description: "Graduated with Honors. Specialized in Human-Computer Interaction (HCI) and Graphics Computing."
    }
  ],
  skills: [
    { name: "React / Next.js", category: "tech" },
    { name: "JavaScript (ES6+)", category: "tech" },
    { name: "CSS3 Grid & Flexbox", category: "tech" },
    { name: "TypeScript", category: "tech" },
    { name: "UI/UX Engineering", category: "tech" },
    { name: "Webpack / Vite", category: "tools" },
    { name: "Git & CI/CD Pipelines", category: "tools" },
    { name: "Figma prototyping", category: "tools" },
    { name: "Agile Scrum Mastery", category: "soft" },
    { name: "Technical mentorship", category: "soft" }
  ],
  projects: [
    {
      title: "GlazeCSS - Lightweight UI Glassmorphism Framework",
      tech: "HTML, CSS, JS",
      link: "https://github.com/sarahj-dev/glazecss",
      description: "Developed a lightweight open-source vanilla styling toolkit for beautiful frosted UI overlays, receiving 1.4k+ GitHub Stars and 30k monthly downloads."
    },
    {
      title: "SyncDash - High-Telemetry Analytics Hub",
      tech: "React, SVG Charts, WebSockets",
      link: "https://syncdash-preview.dev",
      description: "Designed a real-time responsive dashboard showcasing interactive telemetry widgets and fluid canvas charts."
    }
  ],
  settings: {
    template: "tech",
    font: "font-tech",
    color: "blue",
    spacing: "1.0",
    apiKey: ""
  }
};

// Global App State
let state = loadState();
let scaleFactor = 1.0;

// ==========================================================================
// STATE & STORAGE UTILITIES
// ==========================================================================
function loadState() {
  const saved = localStorage.getItem("aura_resume_state");
  if (!saved) {
    return JSON.parse(JSON.stringify(demoResumeData)); // Return deep copy of demo data
  }
  try {
    const parsed = JSON.parse(saved);
    // Merge structure checks to ensure compatibility
    if (!parsed.experience) parsed.experience = [];
    if (!parsed.education) parsed.education = [];
    if (!parsed.skills) parsed.skills = [];
    if (!parsed.projects) parsed.projects = [];
    if (!parsed.settings) parsed.settings = {};
    return parsed;
  } catch (e) {
    console.error("Failed to parse saved state", e);
    return JSON.parse(JSON.stringify(demoResumeData));
  }
}

function saveState() {
  localStorage.setItem("aura_resume_state", JSON.stringify(state));
}

// ==========================================================================
// DYNAMIC DOM ELEMENTS & INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Bind form elements to initial loaded state
  bindInputsFromState();
  
  // Render Dynamic Repeaters
  renderExperienceRepeaters();
  renderEducationRepeaters();
  renderProjectsRepeaters();
  renderSkillsPills();
  
  // Apply visual configurations
  applyVisualSettings();
  
  // Render live preview
  renderResumePreview();
  
  // Add listeners
  setupEventListeners();
});

// Bind standard form text inputs/textareas
function bindInputsFromState() {
  document.getElementById("fullName").value = state.fullName || "";
  document.getElementById("jobTitle").value = state.jobTitle || "";
  document.getElementById("email").value = state.email || "";
  document.getElementById("phone").value = state.phone || "";
  document.getElementById("location").value = state.location || "";
  document.getElementById("website").value = state.website || "";
  document.getElementById("linkedin").value = state.linkedin || "";
  document.getElementById("github").value = state.github || "";
  document.getElementById("summaryInput").value = state.summary || "";
  document.getElementById("geminiApiKey").value = state.settings.apiKey || "";
}

// Apply settings state to the Customizer Toolbar selects & colors
function applyVisualSettings() {
  document.getElementById("templateSelect").value = state.settings.template || "tech";
  document.getElementById("fontSelect").value = state.settings.font || "font-tech";
  document.getElementById("spacingSlider").value = state.settings.spacing || "1.0";
  
  // Highlight active color swatch
  const color = state.settings.color || "blue";
  document.querySelectorAll(".swatch").forEach(sw => {
    if (sw.dataset.color === color) {
      sw.classList.add("active");
    } else {
      sw.classList.remove("active");
    }
  });

  // Apply scale spacing variables on root resume container
  const sheet = document.getElementById("resumeSheet");
  sheet.style.setProperty("--resume-spacing-base", `${24 * parseFloat(state.settings.spacing || 1.0)}px`);
}

// ==========================================================================
// REPEATER RENDERERS & BUILDERS
// ==========================================================================

// Experience List Repeater
function renderExperienceRepeaters() {
  const container = document.getElementById("experienceList");
  container.innerHTML = "";
  
  state.experience.forEach((job, index) => {
    const card = document.createElement("div");
    card.className = "repeater-card";
    card.innerHTML = `
      <button type="button" class="card-remove-btn" onclick="removeExperience(${index})" title="Remove Role">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      <div class="repeater-card-header">Role #${index + 1}</div>
      <div class="form-grid">
        <div class="form-group col-span-2">
          <label>Company / Organization</label>
          <input type="text" value="${job.company || ""}" oninput="updateExperience(${index}, 'company', this.value)" placeholder="e.g. Innovate Labs Corp">
        </div>
        <div class="form-group col-span-2">
          <label>Professional Role / Position</label>
          <input type="text" value="${job.role || ""}" oninput="updateExperience(${index}, 'role', this.value)" placeholder="e.g. Lead Frontend Engineer">
        </div>
        <div class="form-group">
          <label>Location</label>
          <input type="text" value="${job.location || ""}" oninput="updateExperience(${index}, 'location', this.value)" placeholder="e.g. San Francisco, CA">
        </div>
        <div class="form-group">
          <label>Date Range (Start - End)</label>
          <input type="text" value="${job.dates || ""}" oninput="updateExperience(${index}, 'dates', this.value)" placeholder="e.g. 2023 - Present">
        </div>
        <div class="form-group col-span-2">
          <div class="label-row">
            <label>Roles & Accomplishments</label>
            <button type="button" class="ai-pill-btn" onclick="aiPolishRole(${index})" title="Optimize descriptions with AI">
              <svg class="ai-spin-${index}" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.85 9.15L22 12L14.85 14.85L12 22L9.15 14.85L2 12L9.15 9.15L12 2Z"/></svg>
              <span>AI Polish Description</span>
            </button>
          </div>
          <textarea rows="4" oninput="updateExperience(${index}, 'description', this.value)" placeholder="Enter role achievements, separated by newlines...">${job.description || ""}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Education List Repeater
function renderEducationRepeaters() {
  const container = document.getElementById("educationList");
  container.innerHTML = "";
  
  state.education.forEach((edu, index) => {
    const card = document.createElement("div");
    card.className = "repeater-card";
    card.innerHTML = `
      <button type="button" class="card-remove-btn" onclick="removeEducation(${index})" title="Remove Degree">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      <div class="repeater-card-header">Academic Study #${index + 1}</div>
      <div class="form-grid">
        <div class="form-group col-span-2">
          <label>Degree / Certificate</label>
          <input type="text" value="${edu.degree || ""}" oninput="updateEducation(${index}, 'degree', this.value)" placeholder="e.g. B.S. in Computer Science">
        </div>
        <div class="form-group col-span-2">
          <label>School / University</label>
          <input type="text" value="${edu.school || ""}" oninput="updateEducation(${index}, 'school', this.value)" placeholder="e.g. UC Berkeley">
        </div>
        <div class="form-group">
          <label>Location</label>
          <input type="text" value="${edu.location || ""}" oninput="updateEducation(${index}, 'location', this.value)" placeholder="e.g. Berkeley, CA">
        </div>
        <div class="form-group">
          <label>Graduation Year / Range</label>
          <input type="text" value="${edu.dates || ""}" oninput="updateEducation(${index}, 'dates', this.value)" placeholder="e.g. 2016 - 2020">
        </div>
        <div class="form-group col-span-2">
          <label>Brief Description (Optional)</label>
          <textarea rows="2" oninput="updateEducation(${index}, 'description', this.value)" placeholder="Graduated with Honors...">${edu.description || ""}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Projects List Repeater
function renderProjectsRepeaters() {
  const container = document.getElementById("projectsList");
  container.innerHTML = "";
  
  state.projects.forEach((proj, index) => {
    const card = document.createElement("div");
    card.className = "repeater-card";
    card.innerHTML = `
      <button type="button" class="card-remove-btn" onclick="removeProject(${index})" title="Remove Project">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      <div class="repeater-card-header">Project #${index + 1}</div>
      <div class="form-grid">
        <div class="form-group col-span-2">
          <label>Project Title</label>
          <input type="text" value="${proj.title || ""}" oninput="updateProject(${index}, 'title', this.value)" placeholder="e.g. GlazeCSS Glassmorphism Framework">
        </div>
        <div class="form-group">
          <label>Tech Stack / Tools Used</label>
          <input type="text" value="${proj.tech || ""}" oninput="updateProject(${index}, 'tech', this.value)" placeholder="e.g. React, WebSockets, Canvas">
        </div>
        <div class="form-group">
          <label>Project URL / Link</label>
          <input type="text" value="${proj.link || ""}" oninput="updateProject(${index}, 'link', this.value)" placeholder="e.g. github.com/sarahj/glazecss">
        </div>
        <div class="form-group col-span-2">
          <label>Project Description</label>
          <textarea rows="3" oninput="updateProject(${index}, 'description', this.value)" placeholder="Developed a custom library that reached 10k users...">${proj.description || ""}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Skills Category Tags Pills Renderer
function renderSkillsPills() {
  const techContainer = document.getElementById("techSkillsContainer");
  const toolContainer = document.getElementById("toolSkillsContainer");
  const softContainer = document.getElementById("softSkillsContainer");
  
  techContainer.innerHTML = "";
  toolContainer.innerHTML = "";
  softContainer.innerHTML = "";
  
  state.skills.forEach((skill, index) => {
    const pill = document.createElement("div");
    pill.className = "skill-pill";
    pill.innerHTML = `
      <span>${skill.name}</span>
      <button type="button" onclick="removeSkill(${index})" title="Remove skill">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;
    
    if (skill.category === "tech") {
      techContainer.appendChild(pill);
    } else if (skill.category === "tools") {
      toolContainer.appendChild(pill);
    } else {
      softContainer.appendChild(pill);
    }
  });
}

// ==========================================================================
// REPEATER CALLBACK MUTATIONS (GLOBAL BINDINGS FOR GLOBAL ONCLICK INTERACTIVE)
// ==========================================================================
window.removeExperience = function(index) {
  state.experience.splice(index, 1);
  saveState();
  renderExperienceRepeaters();
  renderResumePreview();
};

window.updateExperience = function(index, field, value) {
  state.experience[index][field] = value;
  saveState();
  renderResumePreview();
};

window.removeEducation = function(index) {
  state.education.splice(index, 1);
  saveState();
  renderEducationRepeaters();
  renderResumePreview();
};

window.updateEducation = function(index, field, value) {
  state.education[index][field] = value;
  saveState();
  renderResumePreview();
};

window.removeProject = function(index) {
  state.projects.splice(index, 1);
  saveState();
  renderProjectsRepeaters();
  renderResumePreview();
};

window.updateProject = function(index, field, value) {
  state.projects[index][field] = value;
  saveState();
  renderResumePreview();
};

window.removeSkill = function(index) {
  state.skills.splice(index, 1);
  saveState();
  renderSkillsPills();
  renderResumePreview();
};

// ==========================================================================
// CENTRAL EVENT SETUP
// ==========================================================================
function setupEventListeners() {
  
  // Real-time Inputs Event Logging
  const inputBindings = [
    { id: "fullName", stateProp: "fullName" },
    { id: "jobTitle", stateProp: "jobTitle" },
    { id: "email", stateProp: "email" },
    { id: "phone", stateProp: "phone" },
    { id: "location", stateProp: "location" },
    { id: "website", stateProp: "website" },
    { id: "linkedin", stateProp: "linkedin" },
    { id: "github", stateProp: "github" },
    { id: "summaryInput", stateProp: "summary" }
  ];
  
  inputBindings.forEach(binding => {
    const element = document.getElementById(binding.id);
    element.addEventListener("input", (e) => {
      state[binding.stateProp] = e.target.value;
      saveState();
      renderResumePreview();
    });
  });

  // Settings: API Key Save
  document.getElementById("saveKeyBtn").addEventListener("click", () => {
    state.settings.apiKey = document.getElementById("geminiApiKey").value.trim();
    saveState();
    showToast("Gemini API Key configuration saved!");
  });

  // Repeater Adds
  document.getElementById("addExperienceBtn").addEventListener("click", () => {
    state.experience.push({ company: "", role: "", location: "", dates: "", description: "" });
    saveState();
    renderExperienceRepeaters();
    renderResumePreview();
    
    // Auto-focus new card
    setTimeout(() => {
      const cards = document.getElementById("experienceList").children;
      if (cards.length > 0) cards[cards.length - 1].scrollIntoView({ behavior: 'smooth' });
    }, 50);
  });

  document.getElementById("addEducationBtn").addEventListener("click", () => {
    state.education.push({ school: "", degree: "", location: "", dates: "", description: "" });
    saveState();
    renderEducationRepeaters();
    renderResumePreview();
  });

  document.getElementById("addProjectBtn").addEventListener("click", () => {
    state.projects.push({ title: "", tech: "", link: "", description: "" });
    saveState();
    renderProjectsRepeaters();
    renderResumePreview();
  });

  // Skills Manager Add Tag
  document.getElementById("addSkillBtn").addEventListener("click", () => {
    const input = document.getElementById("skillTagInput");
    const category = document.getElementById("skillCategory").value;
    const value = input.value.trim();
    
    if (value) {
      // Split on comma to support bulk additions
      const rawTags = value.split(",");
      rawTags.forEach(tag => {
        const cleaned = tag.trim();
        if (cleaned) {
          state.skills.push({ name: cleaned, category: category });
        }
      });
      input.value = "";
      saveState();
      renderSkillsPills();
      renderResumePreview();
    }
  });
  
  // Trigger Skill add on enter press
  document.getElementById("skillTagInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      document.getElementById("addSkillBtn").click();
    }
  });

  // Customizer Controls
  document.getElementById("templateSelect").addEventListener("change", (e) => {
    state.settings.template = e.target.value;
    saveState();
    renderResumePreview();
  });

  document.getElementById("fontSelect").addEventListener("change", (e) => {
    state.settings.font = e.target.value;
    saveState();
    renderResumePreview();
  });

  document.getElementById("spacingSlider").addEventListener("input", (e) => {
    state.settings.spacing = e.target.value;
    saveState();
    document.getElementById("resumeSheet").style.setProperty("--resume-spacing-base", `${24 * parseFloat(e.target.value)}px`);
  });

  // Theme Palette Selection
  document.querySelectorAll(".swatch").forEach(sw => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach(s => s.classList.remove("active"));
      sw.classList.add("active");
      
      state.settings.color = sw.dataset.color;
      saveState();
      renderResumePreview();
    });
  });

  // Zoom Buttons
  document.getElementById("zoomIn").addEventListener("click", () => {
    if (scaleFactor < 1.4) {
      scaleFactor = Math.min(1.4, scaleFactor + 0.1);
      applyZoom();
    }
  });

  document.getElementById("zoomOut").addEventListener("click", () => {
    if (scaleFactor > 0.5) {
      scaleFactor = Math.max(0.5, scaleFactor - 0.1);
      applyZoom();
    }
  });

  // Export PDF (window.print)
  document.getElementById("pdfBtn").addEventListener("click", () => {
    window.print();
  });

  // Demo Data Reset
  document.getElementById("demoBtn").addEventListener("click", () => {
    if (confirm("Replace current content with the professional Sarah Jenkins template data?")) {
      state = JSON.parse(JSON.stringify(demoResumeData));
      saveState();
      bindInputsFromState();
      renderExperienceRepeaters();
      renderEducationRepeaters();
      renderProjectsRepeaters();
      renderSkillsPills();
      applyVisualSettings();
      renderResumePreview();
      showToast("Sarah Jenkins developer demo data loaded successfully!");
    }
  });

  // Hard Reset
  document.getElementById("resetBtn").addEventListener("click", () => {
    if (confirm("Reset the entire resume? This deletes all fields permanently.")) {
      state = {
        fullName: "", jobTitle: "", email: "", phone: "", location: "", website: "", linkedin: "", github: "",
        summary: "", experience: [], education: [], skills: [], projects: [],
        settings: { template: "tech", font: "font-tech", color: "blue", spacing: "1.0", apiKey: state.settings.apiKey }
      };
      saveState();
      bindInputsFromState();
      renderExperienceRepeaters();
      renderEducationRepeaters();
      renderProjectsRepeaters();
      renderSkillsPills();
      applyVisualSettings();
      renderResumePreview();
      showToast("Workspace cleared. Start writing your masterpiece!");
    }
  });

  // JSON Import & Export handlers
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aura_resume_${state.fullName.replace(/\s+/g, '_').toLowerCase()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const parsed = JSON.parse(evt.target.result);
        if (!parsed.fullName && !parsed.jobTitle) {
          throw new Error("Invalid structure");
        }
        state = parsed;
        saveState();
        bindInputsFromState();
        renderExperienceRepeaters();
        renderEducationRepeaters();
        renderProjectsRepeaters();
        renderSkillsPills();
        applyVisualSettings();
        renderResumePreview();
        showToast("Resume data successfully loaded from JSON backup!");
      } catch (err) {
        alert("Failed to import. The file may be corrupt or lacks standard AuraResume schema properties.");
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // reset input
  });

  // AI Polisher Trigger for Summary Section
  document.getElementById("aiPolishSummaryBtn").addEventListener("click", () => {
    aiPolishSummary();
  });
}

function applyZoom() {
  const sheet = document.getElementById("resumeSheet");
  sheet.style.setProperty("--scale-factor", scaleFactor);
  document.getElementById("zoomPercent").textContent = `${Math.round(scaleFactor * 100)}%`;
}

// ==========================================================================
// RESUME TEMPLATE RENDER ENGINE
// ==========================================================================
function renderResumePreview() {
  const sheet = document.getElementById("resumeSheet");
  
  // Re-sync margin/spacing
  sheet.style.setProperty("--resume-spacing-base", `${24 * parseFloat(state.settings.spacing || 1.0)}px`);
  
  // Clear classes, apply typography & colors
  sheet.className = `resume-sheet ${state.settings.font} color-${state.settings.color}`;
  
  const template = state.settings.template || "tech";
  let contentHtml = "";
  
  switch(template) {
    case "exec":
      sheet.classList.add("template-exec");
      contentHtml = buildExecTemplate();
      break;
    case "creative":
      sheet.classList.add("template-creative");
      contentHtml = buildCreativeTemplate();
      break;
    case "minimal":
      sheet.classList.add("template-minimal");
      contentHtml = buildMinimalTemplate();
      break;
    case "tech":
    default:
      sheet.classList.add("template-tech");
      contentHtml = buildTechTemplate();
      break;
  }
  
  sheet.innerHTML = contentHtml;
}

// Contact Icons Helpers (Responsive inline SVG embeds)
const icons = {
  mail: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  phone: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  pin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  globe: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
  linkedin: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  github: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`
};

function formatBulletPoints(desc) {
  if (!desc) return "";
  const lines = desc.split("\n").map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length === 0) return "";
  
  return `<ul class="timeline-bullets">
    ${lines.map(line => `<li>${line}</li>`).join("")}
  </ul>`;
}

// --------------------------------------------------------------------------
// BUILD TEMPLATE 1: MODERN TECH
// --------------------------------------------------------------------------
function buildTechTemplate() {
  const skillsCategorized = { tech: [], tools: [], soft: [] };
  state.skills.forEach(s => { if (skillsCategorized[s.category]) skillsCategorized[s.category].push(s.name); });
  
  return `
    <header class="header-block">
      <h1>${state.fullName || "Your Full Name"}</h1>
      <p class="header-title">${state.jobTitle || "Your Professional Title"}</p>
      <div class="contact-grid">
        ${state.email ? `<span class="contact-item">${icons.mail} <a href="mailto:${state.email}">${state.email}</a></span>` : ""}
        ${state.phone ? `<span class="contact-item">${icons.phone} ${state.phone}</span>` : ""}
        ${state.location ? `<span class="contact-item">${icons.pin} ${state.location}</span>` : ""}
        ${state.website ? `<span class="contact-item">${icons.globe} <a href="${state.website}" target="_blank">${state.website.replace(/^https?:\/\//, '')}</a></span>` : ""}
        ${state.linkedin ? `<span class="contact-item">${icons.linkedin} <a href="https://${state.linkedin}" target="_blank">${state.linkedin}</a></span>` : ""}
        ${state.github ? `<span class="contact-item">${icons.github} <a href="https://${state.github}" target="_blank">${state.github}</a></span>` : ""}
      </div>
    </header>

    ${state.summary ? `
    <section class="resume-section">
      <h2 class="section-title">Professional Summary</h2>
      <p class="summary-text">${state.summary}</p>
    </section>
    ` : ""}

    ${state.experience.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Work Experience</h2>
      ${state.experience.map(job => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role">${job.role || "Role Position"}</span>
              <span class="timeline-divider">|</span>
              <span class="timeline-company">${job.company || "Company"}</span>
              ${job.location ? `<span class="timeline-loc">, ${job.location}</span>` : ""}
            </div>
            <span class="timeline-date">${job.dates || ""}</span>
          </div>
          <div class="timeline-body">
            ${formatBulletPoints(job.description)}
          </div>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.projects.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Featured Projects</h2>
      ${state.projects.map(proj => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role">${proj.title || "Project Title"}</span>
              ${proj.tech ? `<span class="timeline-divider">|</span> <span class="timeline-company">${proj.tech}</span>` : ""}
            </div>
            ${proj.link ? `<span class="timeline-date"><a href="https://${proj.link}" target="_blank" style="color: inherit; text-decoration: none; font-weight:700;">Link →</a></span>` : ""}
          </div>
          <p class="timeline-body" style="font-size:0.84rem; margin-top:2px;">${proj.description || ""}</p>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.education.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Education</h2>
      ${state.education.map(edu => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role">${edu.degree || "Degree"}</span>
              <span class="timeline-divider">|</span>
              <span class="timeline-company">${edu.school || "School"}</span>
              ${edu.location ? `<span class="timeline-loc">, ${edu.location}</span>` : ""}
            </div>
            <span class="timeline-date">${edu.dates || ""}</span>
          </div>
          ${edu.description ? `<p class="timeline-body" style="font-size:0.82rem; margin-top:2px;">${edu.description}</p>` : ""}
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.skills.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Skills Profile</h2>
      <div class="resume-skills-grid">
        ${skillsCategorized.tech.length > 0 ? `
          <div class="resume-skill-row">
            <span class="resume-skill-cat">Core Engineering</span>
            <div class="resume-skill-tags">
              ${skillsCategorized.tech.map(s => `<span class="resume-tag">${s}</span>`).join("")}
            </div>
          </div>
        ` : ""}
        ${skillsCategorized.tools.length > 0 ? `
          <div class="resume-skill-row">
            <span class="resume-skill-cat">Tools & Frameworks</span>
            <div class="resume-skill-tags">
              ${skillsCategorized.tools.map(s => `<span class="resume-tag">${s}</span>`).join("")}
            </div>
          </div>
        ` : ""}
        ${skillsCategorized.soft.length > 0 ? `
          <div class="resume-skill-row">
            <span class="resume-skill-cat">Languages & Soft</span>
            <div class="resume-skill-tags">
              ${skillsCategorized.soft.map(s => `<span class="resume-tag">${s}</span>`).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    </section>
    ` : ""}
  `;
}

// --------------------------------------------------------------------------
// BUILD TEMPLATE 2: CLASSIC EXECUTIVE
// --------------------------------------------------------------------------
function buildExecTemplate() {
  const skillsCategorized = { tech: [], tools: [], soft: [] };
  state.skills.forEach(s => { if (skillsCategorized[s.category]) skillsCategorized[s.category].push(s.name); });
  const allSkills = [...skillsCategorized.tech, ...skillsCategorized.tools, ...skillsCategorized.soft];

  return `
    <header class="header-block">
      <h1>${state.fullName || "Your Full Name"}</h1>
      <p class="header-title">${state.jobTitle || "Your Professional Title"}</p>
      <div class="contact-grid">
        ${state.email ? `<span class="contact-item"><a href="mailto:${state.email}">${state.email}</a></span>` : ""}
        ${state.phone ? `<span class="contact-item">• &nbsp; ${state.phone}</span>` : ""}
        ${state.location ? `<span class="contact-item">• &nbsp; ${state.location}</span>` : ""}
        ${state.website ? `<span class="contact-item">• &nbsp; <a href="${state.website}" target="_blank">${state.website.replace(/^https?:\/\//, '')}</a></span>` : ""}
        ${state.linkedin ? `<span class="contact-item">• &nbsp; <a href="https://${state.linkedin}" target="_blank">${state.linkedin}</a></span>` : ""}
      </div>
    </header>

    ${state.summary ? `
    <section class="resume-section">
      <h2 class="section-title">Executive Profile</h2>
      <p class="summary-text">${state.summary}</p>
    </section>
    ` : ""}

    ${state.experience.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Professional Experience</h2>
      ${state.experience.map(job => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role" style="font-style: italic;">${job.role || "Role Position"}</span>
              <span style="font-weight:bold; margin: 0 4px;">—</span>
              <span class="timeline-company" style="color: inherit; font-weight:800;">${job.company || "Company"}</span>
              ${job.location ? `<span class="timeline-loc" style="font-size:0.8rem; color:var(--resume-muted);">(${job.location})</span>` : ""}
            </div>
            <span class="timeline-date">${job.dates || ""}</span>
          </div>
          <div class="timeline-body">
            ${formatBulletPoints(job.description)}
          </div>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.projects.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Key Projects & Core Portfolios</h2>
      ${state.projects.map(proj => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role" style="font-weight: 700;">${proj.title || "Project Title"}</span>
              ${proj.tech ? `<span>(${proj.tech})</span>` : ""}
            </div>
            ${proj.link ? `<span class="timeline-date"><a href="https://${proj.link}" target="_blank" style="color: inherit; text-decoration: underline;">Portfolio Link</a></span>` : ""}
          </div>
          <p class="timeline-body" style="margin-top:2px;">${proj.description || ""}</p>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.education.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Academic Background</h2>
      ${state.education.map(edu => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role" style="font-weight: 700;">${edu.degree || "Degree"}</span>
              <span style="margin: 0 4px;">—</span>
              <span class="timeline-company" style="color: inherit;">${edu.school || "School"}</span>
            </div>
            <span class="timeline-date">${edu.dates || ""}</span>
          </div>
          ${edu.description ? `<p class="timeline-body" style="margin-top:2px; font-style:italic;">${edu.description}</p>` : ""}
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${allSkills.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Core Competencies & Expertise</h2>
      <div class="resume-skill-tags" style="justify-content: center; gap: 8px 14px; margin-top:8px;">
        ${allSkills.map(s => `<span class="resume-tag" style="background:none; border:none; color:var(--resume-ink); font-size:0.82rem; padding:0; font-weight:600;">${s}</span>`).join(" <span style='color:var(--res-primary)'>•</span> ")}
      </div>
    </section>
    ` : ""}
  `;
}

// --------------------------------------------------------------------------
// BUILD TEMPLATE 3: CREATIVE ACCENT
// --------------------------------------------------------------------------
function buildCreativeTemplate() {
  const skillsCategorized = { tech: [], tools: [], soft: [] };
  state.skills.forEach(s => { if (skillsCategorized[s.category]) skillsCategorized[s.category].push(s.name); });

  return `
    <div class="sidebar-accent">
      <div>
        <h1 style="color: var(--res-secondary);">${state.fullName || "Your Full Name"}</h1>
        <p class="header-title">${state.jobTitle || "Your Professional Title"}</p>
      </div>

      <div class="contact-grid">
        ${state.email ? `<span class="contact-item">${icons.mail} <a href="mailto:${state.email}">${state.email}</a></span>` : ""}
        ${state.phone ? `<span class="contact-item">${icons.phone} ${state.phone}</span>` : ""}
        ${state.location ? `<span class="contact-item">${icons.pin} ${state.location}</span>` : ""}
        ${state.website ? `<span class="contact-item">${icons.globe} <a href="${state.website}" target="_blank">${state.website.replace(/^https?:\/\//, '')}</a></span>` : ""}
        ${state.linkedin ? `<span class="contact-item">${icons.linkedin} <a href="https://${state.linkedin}" target="_blank">${state.linkedin}</a></span>` : ""}
        ${state.github ? `<span class="contact-item">${icons.github} <a href="https://${state.github}" target="_blank">${state.github}</a></span>` : ""}
      </div>

      ${state.skills.length > 0 ? `
      <div>
        <h2 class="section-title">Expertise</h2>
        <div class="resume-skills-grid">
          ${skillsCategorized.tech.length > 0 ? `
            <div class="resume-skill-row">
              <span class="resume-skill-cat" style="color:var(--res-secondary); font-size:0.75rem;">Core Stack</span>
              <div class="resume-skill-tags" style="margin-top:2px;">
                ${skillsCategorized.tech.map(s => `<span class="resume-tag">${s}</span>`).join("")}
              </div>
            </div>
          ` : ""}
          ${skillsCategorized.tools.length > 0 ? `
            <div class="resume-skill-row">
              <span class="resume-skill-cat" style="color:var(--res-secondary); font-size:0.75rem;">Instruments</span>
              <div class="resume-skill-tags" style="margin-top:2px;">
                ${skillsCategorized.tools.map(s => `<span class="resume-tag">${s}</span>`).join("")}
              </div>
            </div>
          ` : ""}
          ${skillsCategorized.soft.length > 0 ? `
            <div class="resume-skill-row">
              <span class="resume-skill-cat" style="color:var(--res-secondary); font-size:0.75rem;">Languages</span>
              <div class="resume-skill-tags" style="margin-top:2px;">
                ${skillsCategorized.soft.map(s => `<span class="resume-tag">${s}</span>`).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
      ` : ""}
    </div>

    <div class="main-body">
      ${state.summary ? `
      <section class="resume-section">
        <h2 class="section-title">Aesthetic Summary</h2>
        <p class="summary-text" style="font-size:0.84rem;">${state.summary}</p>
      </section>
      ` : ""}

      ${state.experience.length > 0 ? `
      <section class="resume-section">
        <h2 class="section-title">Chronological History</h2>
        ${state.experience.map(job => `
          <div class="timeline-item">
            <div class="timeline-header">
              <div>
                <span class="timeline-role" style="font-weight:800;">${job.role || "Role Position"}</span>
                <span style="color:var(--res-primary)">@</span>
                <span class="timeline-company">${job.company || "Company"}</span>
              </div>
              <span class="timeline-date">${job.dates || ""}</span>
            </div>
            <div class="timeline-body">
              ${formatBulletPoints(job.description)}
            </div>
          </div>
        `).join("")}
      </section>
      ` : ""}

      ${state.projects.length > 0 ? `
      <section class="resume-section">
        <h2 class="section-title">Selected Lab Projects</h2>
        ${state.projects.map(proj => `
          <div class="timeline-item">
            <div class="timeline-header">
              <div>
                <span class="timeline-role" style="font-weight: 700;">${proj.title || "Project Title"}</span>
                ${proj.tech ? `<span style="font-size:0.75rem; color:var(--resume-muted);">(${proj.tech})</span>` : ""}
              </div>
              ${proj.link ? `<span class="timeline-date"><a href="https://${proj.link}" target="_blank" style="color: var(--res-primary); text-decoration:none;">Demo →</a></span>` : ""}
            </div>
            <p class="timeline-body" style="font-size:0.82rem; margin-top:2px;">${proj.description || ""}</p>
          </div>
        `).join("")}
      </section>
      ` : ""}

      ${state.education.length > 0 ? `
      <section class="resume-section">
        <h2 class="section-title">Education</h2>
        ${state.education.map(edu => `
          <div class="timeline-item">
            <div class="timeline-header">
              <div>
                <span class="timeline-role" style="font-weight: 700;">${edu.degree || "Degree"}</span>
                <span class="timeline-loc" style="font-size:0.8rem; color:var(--resume-muted);">— ${edu.school || "School"}</span>
              </div>
              <span class="timeline-date">${edu.dates || ""}</span>
            </div>
          </div>
        `).join("")}
      </section>
      ` : ""}
    </div>
  `;
}

// --------------------------------------------------------------------------
// BUILD TEMPLATE 4: SLEEK MINIMALIST
// --------------------------------------------------------------------------
function buildMinimalTemplate() {
  const skillsCategorized = { tech: [], tools: [], soft: [] };
  state.skills.forEach(s => { if (skillsCategorized[s.category]) skillsCategorized[s.category].push(s.name); });
  const allSkills = [...skillsCategorized.tech, ...skillsCategorized.tools, ...skillsCategorized.soft];

  return `
    <header class="header-block">
      <div>
        <h1>${state.fullName || "Your Full Name"}</h1>
        <p class="header-title">${state.jobTitle || "Your Professional Title"}</p>
      </div>
      <div class="contact-grid">
        ${state.location ? `<span class="contact-item">${state.location}</span>` : ""}
        ${state.email ? `<span class="contact-item"><a href="mailto:${state.email}">${state.email}</a></span>` : ""}
        ${state.website ? `<span class="contact-item"><a href="${state.website}" target="_blank">${state.website.replace(/^https?:\/\//, '')}</a></span>` : ""}
        ${state.linkedin ? `<span class="contact-item"><a href="https://${state.linkedin}" target="_blank">${state.linkedin}</a></span>` : ""}
      </div>
    </header>

    ${state.summary ? `
    <section class="resume-section">
      <h2 class="section-title">About</h2>
      <p class="summary-text">${state.summary}</p>
    </section>
    ` : ""}

    ${state.experience.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Experience</h2>
      ${state.experience.map(job => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role" style="color:#111827; font-weight:700;">${job.role || "Role Position"}</span>
              <span style="color:#d1d5db; margin:0 4px;">/</span>
              <span class="timeline-company" style="color:var(--resume-muted); font-weight:500;">${job.company || "Company"}</span>
            </div>
            <span class="timeline-date">${job.dates || ""}</span>
          </div>
          <div class="timeline-body">
            ${formatBulletPoints(job.description)}
          </div>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.projects.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Projects</h2>
      ${state.projects.map(proj => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role" style="color:#111827; font-weight:700;">${proj.title || "Project Title"}</span>
              ${proj.tech ? `<span style="font-size:0.75rem; color:#6b7280; font-weight:500;">— ${proj.tech}</span>` : ""}
            </div>
            ${proj.link ? `<span class="timeline-date"><a href="https://${proj.link}" target="_blank" style="color: inherit; text-decoration: none; border-bottom:1px solid #d1d5db;">Link</a></span>` : ""}
          </div>
          <p class="timeline-body" style="font-size:0.82rem; margin-top:2px;">${proj.description || ""}</p>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${state.education.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Education</h2>
      ${state.education.map(edu => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <span class="timeline-role" style="color:#111827; font-weight:700;">${edu.degree || "Degree"}</span>
              <span style="color:#d1d5db; margin:0 4px;">/</span>
              <span class="timeline-company" style="color:var(--resume-muted);">${edu.school || "School"}</span>
            </div>
            <span class="timeline-date">${edu.dates || ""}</span>
          </div>
        </div>
      `).join("")}
    </section>
    ` : ""}

    ${allSkills.length > 0 ? `
    <section class="resume-section">
      <h2 class="section-title">Skills</h2>
      <div class="resume-skill-tags" style="gap: 6px 10px;">
        ${allSkills.map(s => `<span class="resume-tag" style="background:#f9fafb; border:1px solid #f3f4f6; color:#374151; font-weight:600; font-size:0.76rem; border-radius:3px;">${s}</span>`).join("")}
      </div>
    </section>
    ` : ""}
  `;
}

// ==========================================================================
// MOCK/REAL AI GEMINI INTEGRATION & POLISHER ENGINE
// ==========================================================================
async function aiPolishSummary() {
  const input = document.getElementById("summaryInput");
  const roughText = input.value.trim();
  if (!roughText) {
    alert("Please enter a rough summary description before optimizing with AI.");
    return;
  }
  
  toggleAiOverlay(true);
  
  const polishedText = await fetchGeminiOptimization(
    `Polish the following raw resume bio/summary into a high-impact, results-driven professional executive profile (under 80 words). Emphasize metric-driven impact, engineering excellence, and key software skills. Do not include introductory text, quote marks, or pleasantries. Return only the polished paragraph: "${roughText}"`,
    "summary"
  );
  
  toggleAiOverlay(false);
  if (polishedText) {
    input.value = polishedText;
    state.summary = polishedText;
    saveState();
    renderResumePreview();
    showToast("Summary polished successfully by AI!");
  }
}

window.aiPolishRole = async function(index) {
  const cards = document.getElementById("experienceList").children;
  if (!cards[index]) return;
  const textarea = cards[index].querySelector("textarea");
  const roughText = textarea.value.trim();
  
  if (!roughText) {
    alert("Please enter draft roles or accomplishment bullets before using AI polish.");
    return;
  }
  
  // Visual button spinner trigger
  const spinIcon = cards[index].querySelector(`.ai-spin-${index}`);
  if (spinIcon) spinIcon.classList.add("spark-spin-active");
  
  toggleAiOverlay(true);
  
  const polishedText = await fetchGeminiOptimization(
    `Enhance the following job duties/achievements into high-impact, professional resume bullet points. Format each bullet point on a brand new line starting with an action verb (DO NOT use asterisk, hyphen or list prefixes; return only raw bullet lines). Incorporate mock metrics, specific technical achievements, and result-oriented verbs. Here is the draft: "${roughText}"`,
    "role"
  );
  
  toggleAiOverlay(false);
  if (spinIcon) spinIcon.classList.remove("spark-spin-active");
  
  if (polishedText) {
    textarea.value = polishedText;
    state.experience[index].description = polishedText;
    saveState();
    renderResumePreview();
    showToast("Experience bullet points successfully polished by AI!");
  }
};

async function fetchGeminiOptimization(promptText, type) {
  const apiKey = state.settings.apiKey;
  
  // Real Gemini direct fetch if API key exists
  if (apiKey && apiKey.startsWith("AIza")) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 250
          }
        })
      });
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const json = await response.json();
      const textResult = json.candidates[0].content.parts[0].text.trim();
      return textResult;
    } catch (err) {
      console.error("Gemini API call failed, reverting to high-fidelity offline system...", err);
      // Fall through to smart local fallback
    }
  }

  // Smart Offline Fallback Engine (Realistic Simulation using high-quality templates and regex replacements)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateLocalPolish(promptText, type));
    }, 1500); // 1.5s visual loader feel
  });
}

// Clever Custom Linguistic Sentence Enhancer (Mocking high-end AI text patterns)
function generateLocalPolish(originalText, type) {
  // Strip prompts if they leak or keep clean
  let cleanText = originalText;
  if (cleanText.includes('"')) {
    const parts = cleanText.split('"');
    cleanText = parts[parts.length - 2] || cleanText;
  }
  
  if (type === "summary") {
    // Generate beautiful summary text focusing on active engineering terms
    return `Results-driven ${state.jobTitle || 'Professional'} offering extensive expertise in spearheading modern high-impact system architectures. Proven track record of optimizing engineering lifecycles, driving cross-functional collaboration, and delivering scalable solutions that reduce performance bottlenecks. Adept at translating complex product requirements into robust, high-fidelity digital experiences that elevate key business conversion metrics.`;
  } else {
    // Convert line sentences to gorgeous bullet points with metrics
    const bulletDrafts = cleanText.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    
    const actionVerbs = ["Architected and implemented", "Spearheaded development of", "Engineered scalable solutions for", "Optimized performance patterns of", "Collaborated on designing", "Re-engineered core frameworks, resulting in"];
    const metrics = ["reducing latency by 32%", "improving accessibility audits to 100% compliance", "minimizing load assets overhead by 40kb", "boosting user engagement indexes by 24%", "saving over 80+ engineering hours weekly", "facilitating seamless cross-stack API communications"];
    
    const polishedBullets = bulletDrafts.map((bullet, idx) => {
      // Clean leading bullet marks if present
      let line = bullet.replace(/^[\s\-\*\•\d\.\)]+/, '').trim();
      
      // Capitalize first word
      line = line.charAt(0).toUpperCase() + line.slice(1);
      
      const verb = actionVerbs[idx % actionVerbs.length];
      const metric = metrics[idx % metrics.length];
      
      return `${verb} ${line.toLowerCase().replace(/\.$/, '')}, ${metric}.`;
    });
    
    return polishedBullets.join("\n");
  }
}

function toggleAiOverlay(show) {
  const overlay = document.getElementById("aiOverlay");
  overlay.style.display = show ? "flex" : "none";
}

// ==========================================================================
// TOAST & VISUAL LOGS
// ==========================================================================
function showToast(message) {
  // Create toast element
  const toast = document.createElement("div");
  toast.style.position = "fixed";
  toast.style.bottom = "24px";
  toast.style.right = "24px";
  toast.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
  toast.style.color = "#ffffff";
  toast.style.padding = "12px 24px";
  toast.style.borderRadius = "8px";
  toast.style.boxShadow = "0 10px 25px rgba(16, 185, 129, 0.35)";
  toast.style.zIndex = "99999";
  toast.style.fontWeight = "600";
  toast.style.fontSize = "0.86rem";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(20px)";
  toast.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
  
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  }, 50);
  
  // Fade out
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
