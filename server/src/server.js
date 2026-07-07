const dns = require("dns");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const app = require("./app");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});