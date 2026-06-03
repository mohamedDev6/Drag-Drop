const addItemButton = document.getElementById("add-btn");
const itemNameInput = document.getElementById("item-name");
const listContainer = document.querySelector(".list");
const boxs = document.querySelectorAll(".box");

let drag = null;

addItemButton.addEventListener("click", () => {
    const itemName = itemNameInput.value.trim();

    if (itemName !== "") {
        boxs[0].innerHTML += `
            <p class="item" draggable="true">${itemName}</p>
        `;
    }

    itemNameInput.value = "";

    dragItem();
});

function dragItem() {
    let items = document.querySelectorAll(".item");

    items.forEach((item) => {
        item.addEventListener("dragstart", () => {
            drag = item;
            item.style.opacity = "0.5";
        });

        item.addEventListener("dragend", () => {
            drag = null;
            item.style.opacity = "1";
        });

        boxs.forEach((box) => {
            box.addEventListener("dragover", (event) => {
                event.preventDefault();
                box.style.color = "#fff";
                box.style.background = "#090";
            });

            box.addEventListener("dragleave", () => {
                box.style.color = "#000";
                box.style.background = "#fff";
            });

            box.addEventListener("drop", () => {
                box.appendChild(drag);
                box.style.color = "#000";
                box.style.background = "#fff";
            });
        });
    });
}
