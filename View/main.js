window.addEventListener("load", (event) => {
    console.log("page is fully loaded");
    var div = document.createElement('div');
    var titre = document.createElement("h1");
    titre.innerText = "Choisissez une recette";
    div.appendChild(titre);
    document.body.append(div);
    var recipes;
    xhr = new XMLHttpRequest;
    xhr.open("GET", "http://localhost:3000/C_json.php", true);
    xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8');
    xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
    xhr.send();
    xhr.onreadystatechange = function () {
        if (xhr.status == 200) {
            localStorage.setItem(1, xhr.responseText);
        } else {
            console.log("un problème est survenue lors de la requète");
        }
    }

    recipes = localStorage.getItem(1)
    recipes = JSON.parse(recipes);
    recipes.forEach((element) => {
        var res = document.createElement('button');
        res.innerHTML = element['title'];
        res.id = element['recipe_id'];
        res.addEventListener('click', (event)=>  {
            localStorage.setItem('panier', JSON.stringify(element));   
            res.style.backgroundColor = "green"
        })
        div.append(res);
    })
})




