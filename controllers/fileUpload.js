const File = require("../models/File");
// Imports the File model from the models directory
const cloudinary = require("cloudinary").v2;

exports.localFileUpload = async (req, res,) => {
  // Exports an async function for handling local file uploads (fixed typo)
  try {
    // Check if file was uploaded
    if (!req.files || !req.files.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const file = req.files.file;
    // Extracts the uploaded file from request (requires express-fileupload middleware)

    console.log("file is here: ", file);
    // Logs the file object for debugging

    let path =
      __dirname + "/files/" + Date.now() + `.${file.name.split(".")[1]}`;
    // Creates a file path: current directory + /files/ + timestamp + file extension
    // Gets extension by splitting filename on "." and taking the second part

    file.mv(path, (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Error moving file",
        });
      }

      // Send success response only after file is successfully moved
      res.json({
        success: true,
        message: "Local File Uploaded Successfully",
      });
    });
    // Moves the uploaded file to the specified path with proper async handling
  } catch (err) {
    console.log("Not able to upload the file on server");
    console.log(err); // Fixed: was 'error', should be 'err'
    res.status(500).json({
      success: false,
      message: "Server error during file upload",
    });
    // Added proper error response
  }
};

function isFileTypeSupported(fileType, supportedTypes) {
  return supportedTypes.includes(fileType);
}

async function uploadFileToCloudinary(file, folder, quality) {
  const options = { folder };
  if(quality){
    options.quality = quality;
  }
  options.resource_type = "auto";
  return await cloudinary.uploader.upload(file.tempFilePath, options);
}

exports.imageUpload = async (req, res) => {
  try {
    const { name, tags, email } = req.body;
    console.log(name, email, tags);

    const imageFile = req.files.imageFile;

    const supportedTypes = ["jpg", "png", "jpeg"];
    const fileType = imageFile.name.split(".")[1].toLowerCase();

    if (!isFileTypeSupported(fileType, supportedTypes)) {
      return res.status(400).json({
        success: false,
        message: "file type not supported",
      });
    }

    const response = await uploadFileToCloudinary(imageFile, "file-upload-app");
    console.log(response);

    const fileData = await File.create({
      name,
      tags,
      email,
      fileUrl: response.secure_url,
    });

    res.status(200).json({
      success: true,
      message: "file uploaded successfully",
      file: fileData,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

exports.videoUpload = async (req, res) => {
  try {
    const { name, email, tags } = req.body;
    console.log(name, email, tags);

    const videoFile = req.files.videoFile;

    const supportedTypes = ["mp4", "mov"];
    const fileType = videoFile.name.split(".")[1].toLowerCase();

    

    if (!isFileTypeSupported(fileType, supportedTypes) ) {
      return res.status(400).json({
        success: false,
        message: "file type not supported",
      });
    }

    const response = await uploadFileToCloudinary(videoFile, "file-upload-app");

    console.log(response);

    const vidFile = new File({
      name,
      email,
      tags,
      vidUrl: response.secure_url,
    });

    const file = await vidFile.save();

    res.status(200).json({
      success: true,
      message: "video file uploaded successfully",
      file: file,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

exports.imageReducer = async (req, res) => {
  try {
    const { name, tags, email } = req.body;
    console.log(name, email, tags);

    const imageFile = req.files.imageFile;

    const supportedTypes = ["jpg", "png", "jpeg"];
    const fileType = imageFile.name.split(".")[1].toLowerCase();

    if (!isFileTypeSupported(fileType, supportedTypes)) {
      return res.status(400).json({
        success: false,
        message: "file type not supported",
      });
    }

    const response = await uploadFileToCloudinary(imageFile, "file-upload-app", 30);
    console.log(response);

    const fileData = await File.create({
      name,
      tags,
      email,
      fileUrl: response.secure_url,
    });

    res.status(200).json({
      success: true,
      message: "file uploaded successfully",
      file: fileData,
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
