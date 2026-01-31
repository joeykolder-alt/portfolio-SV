<script>
  import Navbar from "./lib/Navbar.svelte";
  import Hero from "./lib/Hero.svelte";
  import About from "./lib/About.svelte";
  import Skills from "./lib/Skills.svelte";
  import Projects from "./lib/Projects.svelte";
  import Experience from "./lib/Experience.svelte";
  import Contact from "./lib/Contact.svelte";
</script>

<Navbar />

<main>
  <Hero />
  <About />
  <Skills />
  <Projects />
  <Experience />
  <Contact />
</main>

<footer>
  <div class="container footer-content">
    <p>
      &copy; {new Date().getFullYear()} Mohammed Ahmed. All rights reserved.
    </p>
  </div>
</footer>

<style>
  main {
    /* Prevent horizontal scroll during animations */
    overflow-x: hidden;
  }

  footer {
    padding: 3rem 0;
    text-align: center;
    color: var(--text-secondary);
    border-top: 1px solid var(--border);
    margin-top: 2rem;
  }
</style>
