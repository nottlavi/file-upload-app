const express = require("express");
const app = express();

require("dotenv").config();

// Validate required environment variables
const requiredEnvVars = ['PORT', 'MONGODB_URL', 'CLOUD_NAME', 'API_KEY', 'API_SECRET'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error('Missing required environment variables:', missingEnvVars.join(', '));
  process.exit(1);
}

const PORT = process.env.PORT;

app.use(express.json());
const fileUpload = require("express-fileupload");
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

const db = require("./config/database");
db.connect();

app.listen(PORT, () => {
  console.log(`connection established on ${PORT}`);
});

const Upload = require("./routes/FileUpload");
app.use("/api/v1/upload", Upload);

app.use("/", (req, res) => {
  res.send("hello");
});

const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();
