(() => {
  window.UniCareStorage = {
    read(key, fallback) {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    },
    write(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },
    remove(key) {
      localStorage.removeItem(key);
    }
  };
})();
