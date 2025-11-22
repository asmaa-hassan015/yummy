// --- DOM Elements ---
const sideNavBox = document.getElementById("sideNavBox");
const toggleBtn = document.getElementById("toggleBtn");
const navItems = document.querySelectorAll(".nav-item");
const rowData = document.getElementById("rowData");
const searchContainer = document.getElementById("searchContainer");
const contactContainer = document.getElementById("contactContainer");
const mealDetails = document.getElementById("mealDetails");

// --- Sidebar Logic ---
toggleBtn.addEventListener("click", () => {
  if (sideNavBox.classList.contains("open")) closeNav();
  else openNav();
});

function openNav() {
  sideNavBox.classList.add("open");
  toggleBtn.classList.replace("fa-bars", "fa-xmark");
  
  // Animation for links
  for (let i = 0; i < navItems.length; i++) {
    navItems[i].style.top = "0px";
    navItems[i].style.transitionDelay = `${(i + 1) * 50}ms`;
  }
}

function closeNav() {
  sideNavBox.classList.remove("open");
  toggleBtn.classList.replace("fa-xmark", "fa-bars");

  navItems.forEach((item) => {
    item.style.top = "300px";
  });
}

// --- Navigation Functions ---
function showSearch() {
  closeNav();
  searchContainer.classList.remove("d-none");
  contactContainer.classList.add("d-none");
  mealDetails.classList.add("d-none");
  rowData.innerHTML = "";
  rowData.classList.remove("d-none");
}

function showContact() {
  closeNav();
  contactContainer.classList.remove("d-none");
  searchContainer.classList.add("d-none");
  mealDetails.classList.add("d-none");
  rowData.classList.add("d-none");
}

function closeDetails() {
  mealDetails.classList.add("d-none");
  rowData.classList.remove("d-none");
}

// --- Filter Logic ---
async function filterBy(type) {
  closeNav();
  searchContainer.classList.add("d-none");
  contactContainer.classList.add("d-none");
  mealDetails.classList.add("d-none");
  rowData.classList.remove("d-none");
  rowData.innerHTML = "<div class='text-center text-white w-100'><h3>Loading...</h3></div>";

  let url = "";
  if (type === "c") url = "https://www.themealdb.com/api/json/v1/1/categories.php";
  if (type === "a") url = "https://www.themealdb.com/api/json/v1/1/list.php?a=list";
  if (type === "i") url = "https://www.themealdb.com/api/json/v1/1/list.php?i=list";

  let res = await fetch(url);
  let data = await res.json();

  if (type === "c") displayCategories(data.categories);
  if (type === "a") displayArea(data.meals);
  if (type === "i") displayIngredients(data.meals.slice(0, 20));
}


function displayCategories(arr) {
  let cartona = "";
  arr.forEach((c) => {
    cartona += `
      <div class="col-md-3">
        <div onclick="getCategoryMeals('${c.strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
          <img class="w-100" src="${c.strCategoryThumb}" alt="" srcset="">
          <div class="meal-layer position-absolute text-center text-black ">
            <div>
                <h3 class="p-0 m-0">${c.strCategory}</h3>
                
                <p class="m-0 p-0 lh-sm" style="font-size: 13px;">
                    ${c.strCategoryDescription.split(" ").slice(0, 20).join(" ")}
                </p>

            </div>
          </div>
        </div>
      </div>`;
  });
  rowData.innerHTML = cartona;
}

function displayArea(arr) {
  let cartona = "";
  arr.forEach((a) => {
    cartona += `
      <div class="col-md-3 text-white">
        <div onclick="getAreaMeals('${a.strArea}')" class="rounded-2 text-center cursor-pointer">
          <i class="fa-solid fa-house-laptop fa-4x"></i>
          <h3>${a.strArea}</h3>
        </div>
      </div>`;
  });
  rowData.innerHTML = cartona;
}

function displayIngredients(arr) {
  let cartona = "";
  arr.forEach((i) => {
    cartona += `
      <div class="col-md-3 text-white">
        <div onclick="getIngredientsMeals('${i.strIngredient}')" class="rounded-2 text-center cursor-pointer">
          <i class="fa-solid fa-drumstick-bite fa-4x"></i>
          <h3>${i.strIngredient}</h3>
          <p>${i.strDescription ? i.strDescription.split(" ").slice(0, 20).join(" ") : ""}</p>
        </div>
      </div>`;
  });
  rowData.innerHTML = cartona;
}

async function getCategoryMeals(category) {
  rowData.innerHTML = "<div class='text-center text-white w-100'><h3>Loading...</h3></div>";
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  let data = await response.json();
  displayMeals(data.meals);
}

async function getAreaMeals(area) {
  rowData.innerHTML = "<div class='text-center text-white w-100'><h3>Loading...</h3></div>";
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
  let data = await response.json();
  displayMeals(data.meals);
}

async function getIngredientsMeals(ingredients) {
  rowData.innerHTML = "<div class='text-center text-white w-100'><h3>Loading...</h3></div>";
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`);
  let data = await response.json();
  displayMeals(data.meals);
}

// --- Meal Details ---
async function getMealDetails(id) {
  closeNav();
  rowData.classList.add("d-none");
  searchContainer.classList.add("d-none");
  contactContainer.classList.add("d-none");
  mealDetails.classList.remove("d-none");

  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  let data = await res.json();
  displayMealDetails(data.meals[0]);
}

function displayMealDetails(meal) {
  document.getElementById("detailImg").src = meal.strMealThumb;
  document.getElementById("detailTitle").innerText = meal.strMeal;

  // 🔶 التعديل هنا:
  // الكود ده بيمسح أي فواصل سطور ويخلي الكلام كله سايح على بعضه
  let text = meal.strInstructions.replace(/\r\n/g, " ").replace(/\n/g, " ");
  document.getElementById("detailInst").innerText = text;


  document.getElementById("detailArea").innerText = meal.strArea;
  document.getElementById("detailCat").innerText = meal.strCategory;
  document.getElementById("detailSource").href = meal.strSource;
  document.getElementById("detailYoutube").href = meal.strYoutube;

let recipesBox = ``;
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      // التعديل هنا: غيرنا m-2 خليناها m-1 عشان يقربوا من بعض
      recipesBox += `<li class="alert alert-info m-1 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
    }
  }
  document.getElementById("detailRecipes").innerHTML = recipesBox;
  let tagsBox = ``;
  if (meal.strTags) {
    let tags = meal.strTags.split(",");
    tags.forEach((tag) => {
      tagsBox += `<li class="alert alert-danger m-2 p-1">${tag}</li>`;
    });
  }
  document.getElementById("detailTags").innerHTML = tagsBox;
}

// --- Search ---
document.getElementById("searchName").addEventListener("input", async (e) => {
  rowData.classList.remove("d-none");
  mealDetails.classList.add("d-none");
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${e.target.value}`);
  let data = await res.json();
  displayMeals(data.meals);
});

document.getElementById("searchLetter").addEventListener("input", async (e) => {
  let letter = e.target.value.trim();
  if (letter.length === 1) {
    rowData.classList.remove("d-none");
    mealDetails.classList.add("d-none");
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();
    displayMeals(data.meals);
  }
});

function displayMeals(arr) {
  let cartona = "";
  if (arr) {
    arr.slice(0, 20).forEach((m) => {
      cartona += `
        <div class="col-md-3">
            <div onclick="getMealDetails('${m.idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                <img class="w-100" src="${m.strMealThumb}" alt="" srcset="">
                <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
                    <h3>${m.strMeal}</h3>
                </div>
            </div>
        </div>`;
    });
  } else {
    cartona = "<div class='text-center text-white w-100'><h3>No meals found</h3></div>";
  }
  rowData.innerHTML = cartona;
}

// --- Validation (Updated Logic) ---
const inputs = [
    document.getElementById("nameInput"),
    document.getElementById("emailInput"),
    document.getElementById("phoneInput"),
    document.getElementById("ageInput"),
    document.getElementById("passInput"),
    document.getElementById("repassInput")
];
// Alerts divs (Optional: added alerts in HTML)
const alerts = [
    document.getElementById("nameAlert"),
    document.getElementById("emailAlert"),
    document.getElementById("phoneAlert"),
    document.getElementById("ageAlert"),
    document.getElementById("passAlert"),
    document.getElementById("repassAlert")
];

const submitBtn = document.getElementById("submitBtn");

const regex = {
    name: /^[a-zA-Z ]+$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    age: /^[1-9][0-9]?$|^100$/,
    pass: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/ // Min 8 chars, letter & number
};

function validate(index) {
    let isValid = false;
    let value = inputs[index].value;
    
    if(index === 0) isValid = regex.name.test(value);
    else if(index === 1) isValid = regex.email.test(value);
    else if(index === 2) isValid = regex.phone.test(value);
    else if(index === 3) isValid = regex.age.test(value);
    else if(index === 4) isValid = regex.pass.test(value);
    else if(index === 5) isValid = inputs[4].value === value;

    if(isValid) {
        inputs[index].classList.add("is-valid");
        inputs[index].classList.remove("is-invalid");
        if(alerts[index]) alerts[index].classList.add("d-none");
        return true;
    } else {
        inputs[index].classList.add("is-invalid");
        inputs[index].classList.remove("is-valid");
        if(alerts[index]) alerts[index].classList.remove("d-none");
        return false;
    }
}

inputs.forEach((input, index) => {
    input.addEventListener("keyup", () => {
        validate(index);
        checkAll();
    });
});

function checkAll() {
    if (
        validate(0) && validate(1) && validate(2) && 
        validate(3) && validate(4) && validate(5)
    ) {
        submitBtn.removeAttribute("disabled");
    } else {
        submitBtn.setAttribute("disabled", "true");
    }
}

// Initial Fetch
(async function () {
  let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
  let data = await res.json();
  displayMeals(data.meals);
})();