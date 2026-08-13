let input = document.querySelector("#input");

let buttons = document.querySelectorAll("#keys button");

let deleteButton = document.querySelector("#delete");

for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function() {

        input.value += buttons[i].innerText;

    });

}

deleteButton.addEventListener("click", function() {

    input.value = "";

});