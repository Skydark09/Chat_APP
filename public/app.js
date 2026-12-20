let btns = document.querySelectorAll(".delete");

for (let btn of btns) {
  btn.addEventListener("click", (e) => {
    let ok = confirm("Are u sure u want to delete this chat? ");

    if (!ok) {
      e.preventDefault();
    }
  });
}
