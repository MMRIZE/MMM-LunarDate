const config = {
  address: "localhost",
  port: 8080,
  language: "en",
  locale: "en-US",
  logLevel: ["INFO", "LOG", "WARN", "ERROR", "DEBUG"],
  modules: [
    {
      module: "clock",
      position: "top_left"
    },
    {
      module: "MMM-LunarDate",
      position: "top_right"
    }
  ]
};

module.exports = config;
