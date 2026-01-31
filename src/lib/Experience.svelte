<section id="experience" class="section-padding">
    <div class="container">
        <h2 class="section-title">
            Work <span class="text-gradient">Experience</span>
        </h2>

        <div class="timeline-wrapper">
            <div class="line"></div>

            <!-- Item 1 -->
            <div class="timeline-item">
                <div class="dot active-dot"></div>
                <div class="content">
                    <div class="date">Present - 2024</div>
                    <h3>Full-Stack Developer</h3>
                    <h4>Freelance / Private Projects</h4>
                    <p>
                        Developing and maintaining web applications using Modern
                        JS technologies and .NET.
                    </p>
                    <p>
                        Building responsive designs focused on performance and
                        user experience.
                    </p>
                </div>
            </div>

            <!-- Item 2 -->
            <div class="timeline-item">
                <div class="dot"></div>
                <div class="content">
                    <div class="date">2024 - 2025</div>
                    <h3>Technical Support Engineer</h3>
                    <h4>Earthlink</h4>
                    <p>
                        Provided direct technical solutions and ensured service
                        stability for subscribers.
                    </p>
                    <p>
                        Analyzed technical issues and improved response
                        efficiency within the department.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    .section-title {
        font-size: 2.5rem;
        margin-bottom: 4rem;
        text-align: center;
    }

    .timeline-wrapper {
        position: relative;
        max-width: 800px;
        margin: 0 auto;
        padding: 2rem 0;
    }

    /* Vertical Line */
    .line {
        position: absolute;
        top: 0;
        left: 20px; /* Left for LTR */
        height: 100%;
        width: 2px;
        background: var(--border);
    }

    .timeline-item {
        position: relative;
        margin-bottom: 3rem;
        padding-left: 3.5rem; /* Space for line */
    }

    .dot {
        position: absolute;
        top: 5px;
        left: 11px; /* Center on line */
        width: 20px;
        height: 20px;
        background: var(--bg-color);
        border: 2px solid var(--text-secondary);
        border-radius: 50%;
        z-index: 2;
        transition: 0.3s;
    }

    .active-dot {
        border-color: var(--primary);
        box-shadow: 0 0 10px var(--primary);
        background: var(--primary);
    }

    .content {
        background: var(--surface-color);
        padding: 2rem;
        border-radius: 12px;
        border: 1px solid var(--border);
        transition: 0.3s;
    }

    .content:hover {
        border-color: var(--primary);
        transform: translateX(5px);
    }

    .date {
        display: inline-block;
        padding: 0.4rem 1rem;
        background: rgba(59, 130, 246, 0.1);
        color: var(--primary);
        border-radius: 50px;
        font-size: 0.9rem;
        margin-bottom: 1rem;
        font-weight: 600;
    }

    h3 {
        font-size: 1.5rem;
        color: var(--text-primary);
        margin-bottom: 0.2rem;
    }

    h4 {
        font-size: 1.1rem;
        color: var(--text-secondary);
        margin-bottom: 1rem;
        font-weight: 500;
    }

    p {
        color: var(--text-secondary);
        margin-bottom: 0.5rem;
        font-size: 1.05rem;
    }
</style>
