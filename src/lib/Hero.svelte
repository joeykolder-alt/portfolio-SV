<script>
    import profileImg from "../assets/profile.jpg";
</script>

<section class="hero">
    <div class="container hero-container">
        <div class="hero-content">
            <div class="badge fade-in">Full Stack Developer 🚀</div>
            <h1 class="fade-in-up">
                Hi, I'm <span class="text-gradient">Mohammed Ahmed</span>
            </h1>
            <p class="subtitle fade-in-up delay-1">
                Computer Engineer & Full-Stack Developer transforming complex
                ideas into stunning, high-performance digital realities.
            </p>

            <div class="cta-group fade-in-up delay-2">
                <a href="#projects" class="btn-primary">My Work</a>
                <a href="#contact" class="btn-secondary">Contact Me</a>
            </div>

            <div class="stats fade-in-up delay-3">
                <div class="stat-item">
                    <span class="num text-gradient">+2</span>
                    <span class="label">Years Exp.</span>
                </div>
                <div class="stat-item">
                    <span class="num text-gradient">+10</span>
                    <span class="label">Projects</span>
                </div>
            </div>
        </div>

        <div class="hero-image fade-in-left">
            <div class="img-wrapper">
                <div class="glow-bg"></div>
                <img src={profileImg} alt="Mohammed Ahmed" />
            </div>
        </div>
    </div>
</section>

<style>
    .hero {
        min-height: 100vh;
        display: flex;
        align-items: center;
        padding-top: 80px;
        background: radial-gradient(
                circle at top right,
                rgba(59, 130, 246, 0.05),
                transparent 40%
            ),
            radial-gradient(
                circle at bottom left,
                rgba(139, 92, 246, 0.05),
                transparent 40%
            );
    }

    .hero-container {
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 4rem;
        align-items: center;
    }

    .hero-content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
    }

    .badge {
        padding: 0.5rem 1rem;
        background: rgba(59, 130, 246, 0.1);
        color: var(--primary);
        border: 1px solid rgba(59, 130, 246, 0.2);
        border-radius: 50px;
        font-size: 0.9rem;
        font-weight: 500;
        margin-bottom: 1.5rem;
        font-family: var(--font-en);
    }

    h1 {
        font-size: 4rem;
        line-height: 1.1;
        margin-bottom: 1.5rem;
        color: var(--text-primary);
    }

    .subtitle {
        font-size: 1.2rem;
        color: var(--text-secondary);
        max-width: 500px;
        margin-bottom: 2.5rem;
        line-height: 1.8;
    }

    .cta-group {
        display: flex;
        gap: 1rem;
        margin-bottom: 3rem;
    }

    .btn-primary {
        padding: 0.8rem 2rem;
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        color: white;
        font-weight: 600;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
    }

    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(59, 130, 246, 0.5);
    }

    .btn-secondary {
        padding: 0.8rem 2rem;
        background: rgba(255, 255, 255, 0.05);
        color: var(--text-primary);
        border: 1px solid var(--border);
        border-radius: 8px;
        font-weight: 600;
    }

    .btn-secondary:hover {
        background: rgba(255, 255, 255, 0.1);
    }

    .stats {
        display: flex;
        gap: 3rem;
        padding-top: 2rem;
        border-top: 1px solid var(--border);
        width: 100%;
    }

    .stat-item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
    }

    .num {
        font-size: 2rem;
        font-weight: 700;
        font-family: var(--font-en);
    }

    .label {
        font-size: 0.9rem;
        color: var(--text-secondary);
    }

    .hero-image {
        display: flex;
        justify-content: center;
        position: relative;
    }

    .img-wrapper {
        position: relative;
        width: 400px;
        height: 500px;
        border-radius: 20px;
        overflow: hidden;
        transition: transform 0.5s ease;
    }

    .img-wrapper:hover {
        transform: perspective(1000px) rotateY(0deg) scale(1.02);
    }

    .hero-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: all 0.5s ease;
    }

    .img-wrapper:hover img {
        filter: grayscale(0%);
    }

    .glow-bg {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 120%;
        height: 120%;
        background: radial-gradient(
            circle,
            rgba(59, 130, 246, 0.3) 0%,
            transparent 70%
        );
        z-index: -1;
        filter: blur(60px);
    }

    /* Animations Classes */
    .fade-in {
        animation: fadeIn 0.8s ease forwards;
        opacity: 0;
    }
    .fade-in-up {
        animation: fadeInUp 0.8s ease forwards;
        opacity: 0;
    }
    .fade-in-left {
        animation: fadeInLeft 1s ease forwards;
        opacity: 0;
    }
    .delay-1 {
        animation-delay: 0.2s;
    }
    .delay-2 {
        animation-delay: 0.4s;
    }
    .delay-3 {
        animation-delay: 0.6s;
    }

    @keyframes fadeIn {
        to {
            opacity: 1;
        }
    }
    @keyframes fadeInUp {
        from {
            transform: translateY(20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    @keyframes fadeInLeft {
        from {
            transform: translateX(20px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @media (max-width: 968px) {
        .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
        }
        .hero-content {
            align-items: center;
            text-align: center;
        }
        .stats {
            justify-content: center;
        }
        .img-wrapper {
            width: 300px;
            height: 380px;
        }
    }
</style>
