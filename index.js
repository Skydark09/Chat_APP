const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 8000;
const path = require("path");
const Chat = require("./MODELS/chat");
const method = require("method-override");

main()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://localhost:27017/whatsup");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(method("_method"));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// show all chats
app.get("/chats", async (req, res) => {
  try {
    const chats = await Chat.find();
    res.render("index.ejs", { chats });
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});

// insert a new chat
app.get("/chats/new", async (req, res) => {
  try {
    res.render("new.ejs");
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});

// insert route
app.post("/chats", (req, res) => {
  let { from, msg, to } = req.body;
  let newChat = new Chat({
    from: from,
    msg: msg,
    to: to,
  });
  newChat
    .save()
    .then(() => console.log("Chat is Saved"))
    .catch((err) => console.log(err, "chat is not working"));
  res.redirect("/chats");
});

// update , edit
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", { chat });
});
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { newMsg } = req.body;
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { msg: newMsg },
    { runValidators: true, new: true },
  );
  updatedChat
    .save()
    .then(() => console.log("Chat is Saved"))
    .catch((err) => console.log(err, "chat is not working"));
  console.log(updatedChat);
  res.redirect("/chats");
});

// delete
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let chatDel = await Chat.findByIdAndDelete(id);
  console.log(chatDel);
  res.redirect("/chats");
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
