<script>
    // Tech stack data
    const techs = [
        {
            category: "Front-end",
            items: ["React.js", "Svelte", "JavaScript (ES6+)", "HTML5", "CSS3"],
        },
        {
            category: "Back-end",
            items: ["C#", "ASP.NET Core", "Entity Framework"],
        },
        { category: "Databases", items: ["SQL Server", "SQLite"] },
        {
            category: "Tools & OS",
            items: ["Git/GitHub", "macOS Terminal", "VS Code"],
        },
    ];
</script>

<section id="skills" class="section-padding">
    <div class="container">
        <h2 class="section-title">
            Tech <span class="text-gradient">Skills</span>
        </h2>

        <div class="skills-grid">
            {#each techs as techGroup}
                <div class="skill-card">
                    <div class="card-header">
                        <h3>{techGroup.category}</h3>
                    </div>
                    <div class="tags">
                        {#each techGroup.items as item}
                            <span class="tag">{item}</span>
                        {/each}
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

    .skills-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }

    .skill-card {
        background: var(--surface-color);
        border-radius: 16px;
        padding: 2rem;
        border: 1px solid var(--border);
        transition: all 0.3s ease;
    }

    .skill-card:hover {
        border-color: var(--primary);
        transform: translateY(-5px);
        box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
    }

    .card-header h3 {
        font-size: 1.4rem;
        margin-bottom: 1.5rem;
        color: var(--text-primary);
        padding-bottom: 0.5rem;
        border-bottom: 1px solid var(--border);
        display: inline-block;
    }

    .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.8rem;
    }

    .tag {
        font-family: var(--font-en);
        background: rgba(255, 255, 255, 0.05);
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font-size: 0.95rem;
        color: var(--text-secondary);
        transition: 0.2s;
        border: 1px solid transparent;
    }

    .skill-card:hover .tag {
        background: rgba(59, 130, 246, 0.1);
        color: var(--primary);
        border-color: rgba(59, 130, 246, 0.2);
    }
</style>
