const uploadCVFile = async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please upload a CV file"
        });
      }
  
      const fileUrl = `${req.protocol}://${req.get("host")}/uploads/cvs/${
        req.file.filename
      }`;
  
      return res.status(200).json({
        success: true,
        message: "CV uploaded successfully",
        data: {
          cvUrl: fileUrl,
          filename: req.file.filename
        }
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error while uploading CV",
        error: error.message
      });
    }
  };
  
  module.exports = {
    uploadCVFile
  };