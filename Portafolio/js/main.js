document.addEventListener("DOMContentLoaded", () => {

    const itsonId = "252410"; // Reemplaza con tu ID real
    const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1/publicProjects";
    const projectsContainer = document.getElementById("projectsContainer");

    // Guardar IDs de proyectos para solo agregar nuevos
    let projectIds = new Set();

    async function loadProjects() {
        try {
            const res = await fetch(`${API_BASE}/${itsonId}`);
            const data = await res.json();

            if(!Array.isArray(data) || data.length===0){
                projectsContainer.innerHTML = "<p>No hay proyectos públicos todavía.</p>";
                return;
            }

            // Renderizar solo nuevos proyectos
            data.forEach(project => {
                if(!projectIds.has(project._id)){
                    projectIds.add(project._id);
                    const card = document.createElement("div");
                    card.classList.add("project-card","animate__animated","animate__fadeInUp");
                    card.innerHTML = `
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                    `;
                    projectsContainer.prepend(card);
                }
            });

        } catch (err) {
            console.error("Error cargando proyectos:", err);
            projectsContainer.innerHTML = "<p>Error al cargar proyectos.</p>";
        }
    }

    // Carga inicial
    loadProjects();

    // Polling cada 10 segundos
    setInterval(loadProjects, 10000);

});

