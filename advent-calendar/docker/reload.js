(() => {
  let version;
  async function poll() {
    try {
      const response = await fetch('/__dev/version.php', { cache: 'no-store' });
      if (!response.ok) throw new Error('Development server unavailable');
      const data = await response.json();
      if (version !== undefined && version !== data.version) {
        location.reload();
        return;
      }
      version = data.version;
    } catch {
      // Keep trying while the container restarts.
    }
    setTimeout(poll, 1000);
  }
  poll();
})();
