import { defineMarkdocConfig, component, nodes } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  nodes: {
    // The blog post page already wraps the post in its own <article>.
    document: { ...nodes.document, render: null },
    table: { ...nodes.table, render: component('./src/components/blog/Table.astro') },
  },
  // Post building blocks, see src/components/blog.
  tags: {
    takeaways: { render: component('./src/components/blog/Takeaways.astro') },
    callout: {
      render: component('./src/components/blog/Callout.astro'),
      attributes: {
        type: { type: String, default: 'note', matches: ['tip', 'note', 'warning'] },
        title: { type: String },
      },
    },
    steps: { render: component('./src/components/blog/Steps.astro') },
    checklist: { render: component('./src/components/blog/Checklist.astro') },
    cta: { render: component('./src/components/blog/Cta.astro') },
    bars: {
      render: component('./src/components/blog/Bars.astro'),
      attributes: {
        title: { type: String, required: true },
        note: { type: String, required: true },
        max: { type: Number, required: true },
        rows: { type: Array, required: true },
      },
    },
  },
});
