import '@testing-library/jest-dom/vitest';

// jsdom does not implement these browser APIs
globalThis.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.scrollTo = () => {};
