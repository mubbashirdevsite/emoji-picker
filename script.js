// Emoji dataset (sample extended)
const emojis = [
    {e:"😀", name:"grinning", cat:"smileys"},
    {e:"😂", name:"laugh", cat:"smileys"},
    {e:"😍", name:"love", cat:"smileys"},
    {e:"😎", name:"cool", cat:"smileys"},

    {e:"🐶", name:"dog", cat:"animals"},
    {e:"🐱", name:"cat", cat:"animals"},
    {e:"🦁", name:"lion", cat:"animals"},

    {e:"🍕", name:"pizza", cat:"food"},
    {e:"🍔", name:"burger", cat:"food"},
    {e:"🍩", name:"donut", cat:"food"},

    {e:"⚽", name:"football", cat:"activities"},
    {e:"🏀", name:"basketball", cat:"activities"},

    {e:"🚗", name:"car", cat:"travel"},
    {e:"✈️", name:"plane", cat:"travel"},

    {e:"❤️", name:"heart", cat:"symbols"},
    {e:"⭐", name:"star", cat:"symbols"},

    {e:"🎉", name:"party", cat:"objects"},
    {e:"🎧", name:"headphones", cat:"objects"}
];

const grid = document.getElementById("emojiGrid");
const favBox = document.getElementById("favorites");
const recentBox = document.getElementById("recent");
const search = document.getElementById("search");

let favorites = JSON.parse(localStorage.getItem("fav")) || [];
let recent = JSON.parse(localStorage.getItem("recent")) || [];
let currentCat = "all";

function render(list, container){

    container.innerHTML = "";

    list.forEach(item => {

        const div = document.createElement("div");
        div.className = "emoji";

        div.innerHTML = `
            ${item.e}
            <span class="fav">⭐</span>
        `;

        div.addEventListener("click", async () => {

            await navigator.clipboard.writeText(item.e);

            addRecent(item);
            showToast("Copied " + item.e);

        });

        div.querySelector(".fav").addEventListener("click", (e) => {

            e.stopPropagation();
            toggleFav(item);

        });

        container.appendChild(div);

    });

}

// Filter
function filter(){

    let filtered = emojis.filter(e =>
        (currentCat === "all" || e.cat === currentCat) &&
        e.name.includes(search.value.toLowerCase())
    );

    render(filtered, grid);
    render(favorites, favBox);
    render(recent, recentBox);
}

// Favorites
function toggleFav(item){

    if(favorites.find(f => f.name === item.name)){
        favorites = favorites.filter(f => f.name !== item.name);
    }else{
        favorites.push(item);
    }

    localStorage.setItem("fav", JSON.stringify(favorites));
    filter();
}

// Recent
function addRecent(item){

    recent.unshift(item);

    if(recent.length > 10) recent.pop();

    localStorage.setItem("recent", JSON.stringify(recent));
    filter();
}

// Toast
function showToast(msg){

    const toast = document.getElementById("toast");

    toast.textContent = msg;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 1500);

}

// Events
search.addEventListener("input", filter);

document.querySelectorAll(".filters button").forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelectorAll(".filters button")
        .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        currentCat = btn.dataset.cat;

        filter();

    });

});

// Copy favorites
document.getElementById("copyFav").addEventListener("click", async () => {

    const text = favorites.map(f => f.e).join(" ");

    await navigator.clipboard.writeText(text);

    showToast("Favorites copied!");

});

// Clear recent
document.getElementById("clearRecent").addEventListener("click", () => {

    recent = [];
    localStorage.removeItem("recent");
    filter();

});

// init
filter();