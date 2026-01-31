<section id="contact" class="section-padding">
    <div class="container">
        <div class="contact-box">
            <h2 class="section-title">
                Contact <span class="text-gradient">Me</span>
            </h2>
            <p class="desc">
                I am always available to discuss new products, creative work, or
                collaboration opportunities.
            </p>

            <div class="channels">
                <a href="mailto:joeykolder@gmail.com" class="channel">
                    <div class="icon">✉️</div>
                    <div class="info">
                        <span class="label">Email</span>
                        <span class="val">joeykolder@gmail.com</span>
                    </div>
                </a>

                <a href="tel:07711144315" class="channel">
                    <div class="icon">📱</div>
                    <div class="info">
                        <span class="label">Phone</span>
                        <span class="val">07711144315</span>
                    </div>
                </a>
            </div>
        </div>
    </div>
</section>

<style>
    .contact-box {
        background: linear-gradient(
            180deg,
            var(--surface-color) 0%,
            rgba(10, 10, 10, 1) 100%
        );
        padding: 4rem 2rem;
        border-radius: 24px;
        border: 1px solid var(--border);
        max-width: 800px;
        margin: 0 auto;
        text-align: center;
        position: relative;
        overflow: hidden;
    }

    /* Glow effect */
    .contact-box::after {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 60%;
        height: 1px;
        background: linear-gradient(
            90deg,
            transparent,
            var(--primary),
            transparent
        );
    }

    .section-title {
        font-size: 2.5rem;
        margin-bottom: 1.5rem;
    }

    .desc {
        color: var(--text-secondary);
        font-size: 1.15rem;
        margin-bottom: 3rem;
    }

    .channels {
        display: flex;
        justify-content: center;
        gap: 2rem;
        flex-wrap: wrap;
    }

    .channel {
        display: flex;
        align-items: center;
        gap: 1rem;
        background: rgba(255, 255, 255, 0.03);
        padding: 1rem 1.5rem;
        border-radius: 12px;
        border: 1px solid var(--border);
        min-width: 280px;
        transition: 0.3s;
    }

    .channel:hover {
        background: rgba(59, 130, 246, 0.1);
        border-color: var(--primary);
        transform: translateY(-5px);
    }

    .icon {
        font-size: 1.5rem;
    }

    .info {
        display: flex;
        flex-direction: column;
        text-align: left;
    }

    .label {
        font-size: 0.85rem;
        color: var(--text-secondary);
    }

    .val {
        font-size: 1.1rem;
        color: var(--text-primary);
        font-family: var(--font-en);
        font-weight: 500;
    }
</style>
