let add = document.querySelector("#add");
let list = document.querySelector("#list");
let input = document.querySelector("#input");

// Vazifa qo'shish funksiyasi
function addTodo() {
    if (input.value.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = input.value;
    li.classList.add("item");

    let chek = document.createElement("input");
    chek.type = "checkbox";
    chek.classList.add("check");
    li.appendChild(chek);

    chek.addEventListener("click", () => {
        li.classList.toggle("line");
    });

    let del = document.createElement("button");
    del.textContent = "Delete";
    del.style.background = "red";
    del.style.color = "white";
    li.appendChild(del);
    

    del.addEventListener("click", () => {
        li.remove();
    });

    list.appendChild(li);
    input.value = "";
}



// 1. "Add" tugmasi bosilganda
add.addEventListener("click", addTodo);

// 2. "Enter" tugmasi bosilganda
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});




