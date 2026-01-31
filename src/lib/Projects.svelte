<script>
    import cinemaImg from "../assets/cinema.png";
    import cartImg from "../assets/cart.png";
    import todoImg from "../assets/todo.png";
    import calculatorImg from "../assets/calculator.png";

    const projects = [
        {
            title: "Cinema App",
            description:
                "A comprehensive movie booking and listing application allowing users to browse movies, view details, and simulate booking seats.",
            tags: ["Svelte", "JavaScript", "CSS"],
            image: cinemaImg,
        },
        {
            title: "Cart Management",
            description:
                "A robust e-commerce shopping cart system featuring product addition, quantity adjustments, and price calculations.",
            tags: ["JavaScript", "State Management", "UI/UX"],
            image: cartImg,
        },
        {
            title: "To-Do List",
            description:
                "A task management tool to organize daily activities with features like adding, editing, and deleting tasks.",
            tags: ["Svelte", "Local Storage", "CRUD"],
            image: todoImg,
        },
        {
            title: "Calculator",
            description:
                "A fully functional calculator application with a clean user interface for performing standard mathematical operations.",
            tags: ["HTML", "CSS", "Logic"],
            image: calculatorImg,
        },
    ];
</script>

<section id="projects" class="section-padding">
    <div class="container">
        <h2 class="section-title">
            My <span class="text-gradient">Projects</span>
        </h2>

        <div class="projects-grid">
            {#each projects as project}
                <div class="project-card">
                    <div class="image-wrapper">
                        <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                        />
                    </div>
                    <div class="card-content">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <div class="tags">
                            {#each project.tags as tag}
                                <span class="tag">{tag}</span>
                            {/each}
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<style>
    .section-title {
        font-size: 2.5rem;
        margin-bottom: 3rem;
        text-align: center;
    }

    .projects-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 2.5rem;
    }

    .project-card {
        background: var(--surface-color);
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid var(--border);
        transition: all 0.3s ease;
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .project-card:hover {
        transform: translateY(-8px);
        border-color: var(--primary);
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
    }

    .image-wrapper {
        width: 100%;
        height: 220px;
        overflow: hidden;
        border-bottom: 1px solid var(--border);
    }

    .image-wrapper img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
    }

    .project-card:hover .image-wrapper img {
        transform: scale(1.05);
    }

    .card-content {
        padding: 1.5rem;
        flex: 1;
        display: flex;
        flex-direction: column;
    }

    h3 {
        font-size: 1.5rem;
        margin-bottom: 0.8rem;
        color: var(--text-primary);
    }

    p {
        font-size: 1rem;
        color: var(--text-secondary);
        margin-bottom: 1.5rem;
        line-height: 1.6;
        flex-grow: 1;
    }

    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .tag {
        font-size: 0.8rem;
        padding: 0.3rem 0.8rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 50px;
        color: var(--text-secondary);
        font-family: var(--font-en);
    }
</style>
