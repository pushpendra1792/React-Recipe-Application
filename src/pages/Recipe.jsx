import { useContext, useState } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";
import axios from "axios";
import { nanoid } from "nanoid";

const Recipe = () => {
  const [data, setdata] = useContext(recipecontext);
  const [x, setX] = useState(4);
  
  const showData = data.map((recipe) => {
    return <RecipeCard key={recipe.id} recipe={recipe} />;
  });

  const btnHandler = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes");
      const moreData = response.data.recipes.slice(x, x + 4);
      setX((prev) => prev + 4);

      const newRecipes = moreData.map((recipe) => ({
        id: nanoid(),
        title: recipe.name,
        image: recipe.image,
        description: recipe.instructions ? recipe.instructions.slice(0, 120) + "..." : "",
        ingredients: recipe.ingredients ? recipe.ingredients.join(", ") : "",
        instructions: recipe.instructions ? recipe.instructions.join(", ") : "",
        chef: "Guest Chef",
        category: recipe.mealType ? recipe.mealType[0] : "Dinner"
      }));

      setdata((prevData) => [...prevData, ...newRecipes]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full py-6 flex flex-col gap-10 text-left">
      {/* Header */}
      <div className="border-b border-gray-700 pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white">All Recipes</h1>
          <p className="text-gray-400 mt-2 text-sm">
            Browse our full catalog of delicious home-cooked meals.
          </p>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20 shrink-0 self-start sm:self-auto">
          Total: {data.length} recipes
        </span>
      </div>

      {/* Grid */}
      {data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {showData}
        </div>
      ) : (
        <div className="w-full py-16 bg-gray-700/10 border border-gray-700/50 rounded-2xl text-center text-gray-400">
          No Recipe Found
        </div>
      )}

      {/* More Recipes Trigger */}
      <div className="flex justify-center mt-4">
        <button
          onClick={btnHandler}
          className="bg-gray-900 hover:bg-gray-950 text-white font-semibold py-3 px-8 rounded-xl border border-gray-700 shadow-md transition-all duration-200 hover:scale-[1.03] cursor-pointer"
        >
          Load More Recipes
        </button>
      </div>
    </div>
  );
};

export default Recipe;
