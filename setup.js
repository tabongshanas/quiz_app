
const questionTitles = document.getElementById("questionTitles");
const questionsCategorySection = document.getElementById('questions-category-section');

for (let category of allCategories) {
    let categoryListItem = document.createElement("li");
    categoryListItem.className = "category";
    categoryListItem.textContent = category.category;
    questionTitles.appendChild(categoryListItem);

    categoryListItem.addEventListener("click", function() {
        category.start();
        questionsCategorySection.classList.add('hide-quiz-category-field');
    })
}