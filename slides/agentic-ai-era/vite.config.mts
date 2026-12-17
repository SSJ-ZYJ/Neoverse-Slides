export default function () {
  return {
    // Parse inline Markdown even when the reply starts a line.
    slidev: {
      markdown: { componentOptions: { inlineTags: ['AiReply'] } },
    },
  }
}
