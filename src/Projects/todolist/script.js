function todo() {
    var tododata = document.getElementById("tododata").value;
    var datacame = document.getElementById("datacame");

    if (tododata == "") {
        alert("enter data inside the input field");
    } else {
        var li = document.createElement("li");
        li.innerHTML = tododata;
        datacame.appendChild(li);
        document.getElementById("tododata").value = "";

        var del = document.createElement("button");
        del.innerHTML = "delete";
        li.appendChild(del);

        del.addEventListener('click', () => {
            li.remove();
        });

        var ed = document.createElement("button");
        ed.innerHTML = "edit";
        li.appendChild(ed);

        ed.addEventListener('click', () => {
            document.getElementById("tododata").value = tododata;
            li.remove();
        });
    }
}