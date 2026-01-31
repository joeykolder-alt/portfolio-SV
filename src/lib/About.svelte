<section id="about" class="section-padding">
    <div class="container">
        <div class="content-wrapper">
            <h2 class="section-title">
                About <span class="text-gradient">Me</span>
            </h2>
            <div class="card">
                <p>
                    I am a Computer Technology Engineer and a passionate
                    Full-Stack Developer dedicated to building integrated
                    software solutions.
                </p>
                <p>
                    My professional journey began after graduating in 2024,
                    working at Earthlink for a year and a half in the Technical
                    Support department. This experience provided me with a deep
                    understanding of network infrastructure and user technical
                    needs. I then transitioned into software development to
                    combine my engineering background with my skills in
                    application building.
                </p>
                <p>
                    Currently, I focus on delivering seamless user experiences
                    and robust performance using the latest technologies:
                </p>
                <div class="focus-grid">
                    <div class="focus-item">
                        <h3 class="text-gradient">Front-end</h3>
                        <p>
                            Proficiency in React and Svelte for building
                            interactive and fast interfaces.
                        </p>
                    </div>
                    <div class="focus-item">
                        <h3 class="text-gradient">Back-end</h3>
                        <p>
                            Developing robust and scalable systems using C# and
                            the ASP.NET framework.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    .content-wrapper {
        max-width: 900px;
        margin: 0 auto;
    }

    .section-title {
        font-size: 2.5rem;
        margin-bottom: 2rem;
        text-align: center;
    }

    .card {
        background: var(--surface-color);
        padding: 2.5rem;
        border-radius: 16px;
        border: 1px solid var(--border);
        position: relative;
        overflow: hidden;
    }

    /* Decorative glow */
    .card::before {
        content: "";
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.03) 0%,
            transparent 60%
        );
        pointer-events: none;
    }

    p {
        font-size: 1.15rem;
        color: var(--text-secondary);
        margin-bottom: 1.5rem;
    }

    .focus-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1.5rem;
        margin-top: 2rem;
    }

    .focus-item {
        background: rgba(255, 255, 255, 0.03);
        padding: 1.5rem;
        border-radius: 12px;
        border: 1px solid var(--border);
        transition: 0.3s;
    }

    .focus-item:hover {
        border-color: var(--primary);
        transform: translateY(-5px);
    }

    .focus-item h3 {
        font-size: 1.3rem;
        margin-bottom: 0.5rem;
    }

    .focus-item p {
        font-size: 1rem;
        margin-bottom: 0;
    }

    @media (max-width: 768px) {
        .focus-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
