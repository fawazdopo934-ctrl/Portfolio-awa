// ===== ADMIN DASHBOARD JAVASCRIPT =====

class AdminDashboard {
  constructor() {
    this.isOpen = false;
    this.projects = this.loadProjects();

    this.init();
  }

  init() {
    this.createDashboard();
    this.bindEvents();
    this.loadProjectsFromStorage();
  }

  createDashboard() {
    const dashboard = document.getElementById("admin-dashboard");
    if (!dashboard) return;

    // Add keyboard shortcut (Ctrl + A) to open admin
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.key === "a") {
        e.preventDefault();
        this.toggleDashboard();
      }
    });

    // Add admin toggle button if not exists
    if (!document.getElementById("toggle-admin")) {
      const toggleBtn = document.createElement("button");
      toggleBtn.id = "toggle-admin";
      toggleBtn.className = "admin-toggle";
      toggleBtn.innerHTML = '<i class="fas fa-cog"></i>';
      dashboard.appendChild(toggleBtn);

      toggleBtn.addEventListener("click", () => this.toggleDashboard());
    }
  }

  bindEvents() {
    // Close button
    const closeBtn = document.getElementById("close-admin");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.toggleDashboard());
    }

    // Add project form
    const form = document.getElementById("add-project-form");
    if (form) {
      form.addEventListener("submit", (e) => this.handleAddProject(e));
    }
  }

  toggleDashboard() {
    const dashboard = document.getElementById("admin-dashboard");
    if (dashboard) {
      this.isOpen = !this.isOpen;
      dashboard.classList.toggle("show", this.isOpen);

      if (this.isOpen) {
        this.renderProjectsList();
      }
    }
  }

  handleAddProject(e) {
    e.preventDefault();

    const title = document.getElementById("project-title").value;
    const description = document.getElementById("project-desc").value;
    const category = document.getElementById("project-category").value;
    const github = document.getElementById("project-github").value;
    const demo = document.getElementById("project-demo").value;

    const project = {
      id: Date.now(),
      title,
      description,
      category,
      github,
      demo,
      image: `assets/projects/${category}.jpg`,
    };

    this.projects.push(project);
    this.saveProjects();
    this.renderProjectsList();

    // Clear form
    e.target.reset();

    // Show success message
    this.showMessage("Projet ajouté avec succès!", "success");

    // Refresh projects display on main page
    this.refreshMainProjects();
  }

  renderProjectsList() {
    const container = document.getElementById("admin-projects-list");
    if (!container) return;

    if (this.projects.length === 0) {
      container.innerHTML = "<p>Aucun projet pour le moment.</p>";
      return;
    }

    container.innerHTML = this.projects
      .map(
        (project) => `
            <div class="admin-project-item" data-id="${project.id}">
                <span>${project.title}</span>
                <div class="admin-project-actions">
                    <button class="edit-project" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-project" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `,
      )
      .join("");

    // Add event listeners to edit and delete buttons
    container.querySelectorAll(".edit-project").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const item = e.target.closest(".admin-project-item");
        const id = parseInt(item.getAttribute("data-id"));
        this.editProject(id);
      });
    });

    container.querySelectorAll(".delete-project").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const item = e.target.closest(".admin-project-item");
        const id = parseInt(item.getAttribute("data-id"));
        this.deleteProject(id);
      });
    });
  }

  editProject(id) {
    const project = this.projects.find((p) => p.id === id);
    if (!project) return;

    // Fill form with project data
    document.getElementById("project-title").value = project.title;
    document.getElementById("project-desc").value = project.description;
    document.getElementById("project-category").value = project.category;
    document.getElementById("project-github").value = project.github;
    document.getElementById("project-demo").value = project.demo;

    // Remove old project and add as new
    this.projects = this.projects.filter((p) => p.id !== id);
    this.saveProjects();
    this.renderProjectsList();
  }

  deleteProject(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce projet ?")) {
      this.projects = this.projects.filter((p) => p.id !== id);
      this.saveProjects();
      this.renderProjectsList();

      this.showMessage("Projet supprimé!", "success");
      this.refreshMainProjects();
    }
  }

  saveProjects() {
    localStorage.setItem("admin_projects", JSON.stringify(this.projects));
  }

  loadProjects() {
    const stored = localStorage.getItem("admin_projects");
    return stored ? JSON.parse(stored) : [];
  }

  loadProjectsFromStorage() {
    this.projects = this.loadProjects();

    // Add default projects if none exist
    if (this.projects.length === 0) {
      this.projects = [
        {
          id: 1,
          title: "Système de Détection d'Intrusion",
          description: "IDS basé sur l'apprentissage automatique",
          category: "cybersecurity",
          github: "#",
          demo: "#",
          image: "assets/projects/ids.jpg",
        },
        {
          id: 2,
          title: "Portfolio Cybersécurité",
          description: "Site web moderne avec animations",
          category: "web",
          github: "#",
          demo: "#",
          image: "assets/projects/portfolio.jpg",
        },
      ];
      this.saveProjects();
    }
  }

  showMessage(text, type) {
    const message = document.createElement("div");
    message.className = `admin-message ${type}`;
    message.textContent = text;
    message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 10px 20px;
            background: ${type === "success" ? "#00ff88" : "#ff0000"};
            color: #000;
            border-radius: 5px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

    document.body.appendChild(message);

    setTimeout(() => {
      message.remove();
    }, 3000);
  }

  refreshMainProjects() {
    // Trigger refresh of projects on main page
    const event = new CustomEvent("projectsUpdated", { detail: this.projects });
    window.dispatchEvent(event);
  }
}

// Initialize admin dashboard
document.addEventListener("DOMContentLoaded", () => {
  window.adminDashboard = new AdminDashboard();
});

// Listen for project updates
window.addEventListener("projectsUpdated", (e) => {
  // Update projects grid on main page
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid && typeof displayProjects === "function") {
    displayProjects(e.detail);
  }
});
