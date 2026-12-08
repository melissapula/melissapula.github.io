<template>
    <!--
        A card with a second link can't be one big <a>, because links can't
        nest. Its main link stretches over the whole card instead (see
        .card-cta-link--stretched), and the second link sits above it.
    -->
    <div v-if="href && secondaryHref" class="card-link">
        <div class="project-card">
            <slot name="preview"></slot>
            <div class="project-info">
                <h4>{{ title }}</h4>
                <p>{{ description }}</p>
                <div v-if="tags && tags.length" class="tech-tags mb-md">
                    <mfp-badge v-for="tag in tags" :key="tag">{{ tag }}</mfp-badge>
                </div>
                <div class="card-ctas">
                    <a
                        :href="href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="card-cta-link card-cta-link--stretched"
                    >
                        <mfp-button class="card-cta" variant="primary" tabindex="-1">{{ ctaText }}</mfp-button>
                    </a>
                    <a :href="secondaryHref" target="_blank" rel="noopener noreferrer" class="card-cta-link">
                        <mfp-button class="card-cta" variant="secondary" tabindex="-1">{{
                            secondaryCtaText
                        }}</mfp-button>
                    </a>
                </div>
            </div>
        </div>
    </div>
    <component
        :is="href ? 'a' : 'div'"
        v-else
        :href="href || undefined"
        :target="href ? '_blank' : undefined"
        :rel="href ? 'noopener noreferrer' : undefined"
        :tabindex="href ? undefined : 0"
        :role="href ? undefined : 'button'"
        class="card-link"
        @click="onActivate"
        @keyup.enter="onActivate"
    >
        <div class="project-card">
            <slot name="preview"></slot>
            <div class="project-info">
                <h4>{{ title }}</h4>
                <p>{{ description }}</p>
                <div v-if="tags && tags.length" class="tech-tags mb-md">
                    <mfp-badge v-for="tag in tags" :key="tag">{{ tag }}</mfp-badge>
                </div>
                <mfp-button class="card-cta" variant="primary">{{ ctaText }}</mfp-button>
            </div>
        </div>
    </component>
</template>

<script>
    export default {
        name: 'ProjectCard',
        props: {
            title: { type: String, required: true },
            description: { type: String, default: '' },
            tags: { type: Array, default: () => [] },
            ctaText: { type: String, default: 'View' },
            href: { type: String, default: null },
            secondaryHref: { type: String, default: null },
            secondaryCtaText: { type: String, default: 'More' }
        },
        emits: ['select'],
        methods: {
            onActivate() {
                if (!this.href) this.$emit('select');
            }
        }
    };
</script>

<style scoped>
    .card-link {
        text-decoration: none;
        color: inherit;
        display: block;
        height: 100%;
    }
    .project-card {
        position: relative;
        background-color: #fff;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        height: 100%;
        display: flex;
        flex-direction: column;
        cursor: pointer;
        transition:
            transform 0.15s ease,
            box-shadow 0.15s ease;
    }
    .project-card:hover,
    .project-card:focus,
    .card-link:hover .project-card,
    .card-link:focus .project-card,
    .card-link:focus-within .project-card {
        transform: translateY(-4px);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.15);
        outline: none;
    }
    .project-info {
        padding: 1.5rem;
        flex: 1;
        display: flex;
        flex-direction: column;
    }
    .project-info h4 {
        color: var(--color-brand-primary, #1a2744);
    }
    .project-info p {
        color: #555;
        line-height: 1.6;
        flex: 1;
    }
    .tech-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }
    .card-cta {
        align-self: flex-start;
        pointer-events: none;
    }
    .card-ctas {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }
    .card-cta-link {
        position: relative;
        z-index: 1;
        border-radius: 8px;
    }
    .card-cta-link:focus-visible {
        outline: 2px solid var(--color-brand-primary, #1a2744);
        outline-offset: 2px;
    }
    /* The main link covers the whole card, so a click anywhere opens it. */
    .card-cta-link--stretched {
        position: static;
    }
    .card-cta-link--stretched::after {
        content: '';
        position: absolute;
        inset: 0;
    }
</style>
