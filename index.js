  function searchRecipes() {
      const searchInput = document.getElementById("searchInput").
      value;
      //console.log("You searched:", searchInput);

      const recipesDiv = document.getElementById("recipes");
      const notfoundDiv = document.getElementById("notFound");

      //clear previous  result 
      recipesDiv.innerHTML = ' ';
      notfoundDiv.style.display = 'none'
      if (searchInput.trim() === '') {

          notfoundDiv.innerHTML = 'Please enter a recipe name to search!';

          notfoundDiv.style.display = 'block';

          return;
      }




      fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchInput}`)

      .then(response => response.json())

      .then(data => {
          if (!data.meals) {
              notfoundDiv.innerHTML = `Recipes not found, please try
            another search !`
              notFoundDiv.style.display = 'block';

          } else {
              data.meals.forEach(meal => {
                  const card = document.createElement('div');
                  card.classList.add('recipe-card');

                  card.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <button onclick="vieweRecipe(('${meal.idMeal}') 
                ">View Recipe</>
                
                `;

                  recipesDiv.appendChild(card);


                  console.log(searchInput);




              });
          }
      })

  }

  function vieweRecipes(mealId) {
      const popupCard = document.getElementById('popupcard');
      const recipeTittle = document.getElementById('recipeTittle');
      const recipeDetails = document.getElementById('recipeDetails');

      fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealId}`)

      .then(response => response.json())
          .then(data => {
              const meal = data.meals[0]
              recipeTittle.innerText = meal.strMeal;
              recipeDetails.innerText = meal.strInstructions;
              popupCard.style.display = 'block';

          })

      console.log(vieweRecipes)



  }