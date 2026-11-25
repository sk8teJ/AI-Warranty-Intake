(function (root) {
  function findNextSection(sections, threshold = 115) {
    return Array.from(sections).find((section) => section.getBoundingClientRect().top > threshold) || null;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { findNextSection };
  } else {
    root.findNextSection = findNextSection;
  }
})(typeof window === 'undefined' ? globalThis : window);
