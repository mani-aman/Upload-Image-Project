const express = require("express");
const multer = require("multer");
const uploadFile = require("../src/services/storage.service");
const postModel = require("../src/models/post.model");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
      image: result.url,
      caption: req.body.caption,
    });

    return res.status(200).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error creating post" });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await postModel.find();

    return res.status(200).json({
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error fetching posts" });
  }
});

module.exports = app;
