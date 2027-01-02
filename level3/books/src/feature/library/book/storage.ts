import multer from "multer";

export const bookImageStorage = multer.diskStorage({
  destination: "public/images/books",
  filename: (req, file, cb) => {
    return cb(null, file.filename + crypto.randomUUID());
  },
});

export const uploadBookImage = multer({
  storage: bookImageStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
});
