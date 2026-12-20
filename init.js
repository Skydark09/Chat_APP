const mongoose = require("mongoose");
const Chat = require("./MODELS/chat");

main()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsup");
}

// insert chat
const allChats = [
  {
    from: "zayn",
    to: "Aluu",
    msg: "Doing coding?",
  },
  {
    from: "Aluu",
    to: "zayn",
    msg: "Yes, I am doing coding.",
  },
  {
    from: "zayn",
    to: "Aluu",
    msg: "What are you coding in?",
  },
  {
    from: "Aluu",
    to: "zayn",
    msg: "I am coding in JavaScript.",
  },
];

Chat.insertMany(allChats)
  .then((res) => console.log("Chats are saved:", res))
  .catch((err) => console.log(err));
