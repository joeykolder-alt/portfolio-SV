<script>
    import { onMount } from "svelte";

    let isMenuOpen = false;
    let scrolled = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
    }

    function handleScroll() {
        scrolled = window.scrollY > 50;
    }

    onMount(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    });
</script>

<header class:scrolled>
    <div class="container navbar">
        <a href="#" class="logo">
            Mohammed<span class="dot">.</span>Dev
        </a>

        <div class="desktop-menu">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact" class="btn-contact">Contact</a>
        </div>

        <button
            class="hamburger"
            class:active={isMenuOpen}
            on:click={toggleMenu}
            aria-label="Menu"
        >
            <span></span>
            <span></span>
            <span></span>
        </button>
    </div>

    <div class="mobile-menu" class:open={isMenuOpen}>
        <div class="mobile-links">
            <a href="#about" on:click={toggleMenu}>About</a>
            <a href="#skills" on:click={toggleMenu}>Skills</a>
            <a href="#projects" on:click={toggleMenu}>Projects</a>
            <a href="#experience" on:click={toggleMenu}>Experience</a>
            <a href="#contact" on:click={toggleMenu} class="btn-contact-mobile"
                >Contact</a
            >
        </div>
    </div>
</header>

<style>
    header {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
        transition: all 0.3s ease;
        padding: 1.5rem 0;
        background: transparent;
    }

    header.scrolled {
        background: rgba(10, 10, 10, 0.85);
        backdrop-filter: blur(12px);
        padding: 1rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .logo {
        font-size: 1.8rem;
        font-weight: 700;
        color: var(--text-primary);
        font-family: var(--font-en);
    }

    .dot {
        color: var(--primary);
    }

    .desktop-menu {
        display: flex;
        gap: 2.5rem;
        align-items: center;
    }

    .desktop-menu a {
        font-size: 1.1rem;
        color: var(--text-secondary);
        font-weight: 500;
        position: relative;
        font-family: var(--font-en);
    }

    .desktop-menu a:not(.btn-contact):hover {
        color: var(--text-primary);
    }

    .desktop-menu a:not(.btn-contact)::after {
        content: "";
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 0;
        height: 2px;
        background: var(--primary);
        transition: width 0.3s ease;
    }

    .desktop-menu a:not(.btn-contact):hover::after {
        width: 100%;
    }

    .btn-contact {
        padding: 0.6rem 1.5rem;
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        color: white !important;
        border-radius: 50px;
        font-weight: 600;
        box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
        transition: transform 0.2s;
    }

    .btn-contact:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(59, 130, 246, 0.5);
    }

    /* Hamburger */
    .hamburger {
        display: none;
        flex-direction: column;
        gap: 6px;
        background: transparent;
    }

    .hamburger span {
        width: 25px;
        height: 2px;
        background: var(--text-primary);
        transition: 0.3s;
    }

    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 6px);
    }
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -6px);
    }

    /* Mobile Menu */
    .mobile-menu {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background: var(--bg-color);
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translateX(100%);
        transition: transform 0.4s ease;
        z-index: 999;
    }

    .mobile-menu.open {
        transform: translateX(0);
    }

    .mobile-links {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        text-align: center;
    }

    .mobile-links a {
        font-size: 1.5rem;
        color: var(--text-primary);
        font-weight: 600;
        font-family: var(--font-en);
    }

    @media (max-width: 768px) {
        .desktop-menu {
            display: none;
        }
        .hamburger {
            display: flex;
            z-index: 1001;
        }
    }
</style>
