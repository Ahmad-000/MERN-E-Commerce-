import path from "path";
import express from "express";
import multer from "multer";

const router = express.Router();

// --- Storage configuration ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const extname = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${extname}`);
  },
});

// --- File filter ---
const fileFilter = (req, file, cb) => {
  const filetypes = /jpe?g|png|webp/;
  const mimetypes = /image\/jpe?g|image\/png|image\/webp/;

  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = mimetypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Images only (jpeg, png, webp)!"), false);
  }
};

// --- Multer instance ---
const upload = multer({ storage, fileFilter });
const uploadSingleImage = upload.single("image");

// --- Route ---
router.post("/", (req, res) => {
  uploadSingleImage(req, res, (err) => {
    if (err) {
      res.status(400).send({ message: err.message });
    } else if (req.file) {
      res.status(200).send({
        message: "Uploaded successfully",
        image: `/${req.file.path.replace(/\\/g, "/")}`, // fixed path
      });
    } else {
      res.status(400).send({ message: "No image file provided" });
    }
  });
});

export default router;
