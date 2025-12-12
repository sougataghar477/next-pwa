const withPWA = require("next-pwa")({
  dest: "public",
});

module.exports = withPWA({
  webpack: (config) => {
    return config; // required for next-pwa
  },
});
