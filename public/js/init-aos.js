(async () => {
  await import("/aos.css");
  const AOS = await import("/aos.js");
  AOS.init();
})();
