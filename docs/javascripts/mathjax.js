window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"], ["$", "$"]],
    displayMath: [["\\[", "\\]"], ["$$", "$$"]],
    processEscapes: true,
    processEnvironments: true,
    tags: "ams",
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex",
  },
  startup: {
    typeset: true,
  },
};

// Re-typeset after Material's instant navigation swaps in new content.
// The first emission happens before the MathJax bundle loads, hence the guard.
if (window.document$) {
  document$.subscribe(() => {
    if (window.MathJax && typeof MathJax.typesetPromise === "function") {
      MathJax.typesetPromise().catch(() => {});
    }
  });
}
