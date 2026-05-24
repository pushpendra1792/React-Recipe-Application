import { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import { Outlet, useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const [data, setdata] = useContext(recipecontext);
  const params = useParams();
  const navigate = useNavigate();
  
  const recipe = data.find((elem) => {
    return params.id == elem.id;
  });

  const deleteHandler = () => {
    const filterdata = data.filter((r) => r.id != params.id);
    setdata(filterdata);
    toast.success("Recipe Deleted!");
    navigate("/recipe");
  };

  // Helper to safely parse comma separated ingredients/instructions
  const parseList = (str) => {
    if (!str) return [];
    return str.split(",").map((item) => item.trim()).filter((item) => item.length > 0);
  };

  if (!recipe) {
    return (
      <div className="w-full py-16 text-center text-gray-400">
        <p className="text-xl font-medium">Recipe not found.</p>
        <Link to="/recipe" className="text-amber-400 hover:text-amber-300 font-semibold mt-4 inline-block">
          &larr; Return to Recipes
        </Link>
      </div>
    );
  }

  const ingredientsList = parseList(recipe.ingredients);
  const instructionsList = parseList(recipe.instructions);

  return (
    <div className="w-full py-4 flex flex-col gap-8 text-left">
      {/* Back Link */}
      <div>
        <Link
          to="/recipe"
          className="text-gray-400 hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-1"
        >
          &larr; Back to Recipes
        </Link>
      </div>

      {/* Main Recipe Info Card */}
      <div className="bg-gray-700/20 border border-gray-700 p-6 md:p-10 rounded-2xl shadow-xl flex flex-col md:flex-row gap-10">
        
        {/* Left Side: Title, Meta, Image & Description */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            {recipe.category && (
              <span className="self-start bg-amber-500/10 text-amber-400 text-xs px-3 py-1 rounded-full font-semibold border border-amber-500/20 uppercase tracking-wide">
                {recipe.category}
              </span>
            )}
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {recipe.title}
            </h1>
            {recipe.chef && (
              <p className="text-gray-400 text-sm">
                Recipe by <span className="text-gray-200 font-semibold">{recipe.chef}</span>
              </p>
            )}
          </div>

          <div className="w-full overflow-hidden rounded-xl border border-gray-600/30 shadow-md">
            <img
              src={recipe.image || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=80"}
              alt={recipe.title}
              className="w-full h-80 object-cover"
            />
          </div>

          {recipe.description && (
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-white border-b border-gray-700 pb-1.5">Description</h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {recipe.description}
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Ingredients, Instructions & Actions */}
        <div className="flex-1 flex flex-col gap-8 md:border-l md:border-gray-700/60 md:pl-10">
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pb-4 border-b border-gray-700/60">
            <button
              onClick={() => navigate(`/recipe/detail/${params.id}/update`)}
              className="bg-blue-900/80 hover:bg-blue-800 text-white font-semibold py-2 px-5 rounded-xl border border-blue-700 shadow-md cursor-pointer transition-all duration-200 hover:scale-[1.02]"
            >
              Update Recipe
            </button>
            <button
              onClick={deleteHandler}
              className="bg-red-900/80 hover:bg-red-800 text-white font-semibold py-2 px-5 rounded-xl border border-red-700 shadow-md cursor-pointer transition-all duration-200 hover:scale-[1.02]"
            >
              Delete Recipe
            </button>
          </div>

          {/* Ingredients list */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold text-white border-b border-gray-700 pb-1.5">Ingredients</h3>
            {ingredientsList.length > 0 ? (
              <ul className="flex flex-col gap-2 text-gray-300 text-sm md:text-base">
                {ingredientsList.map((ing, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span>-</span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No ingredients listed.</p>
            )}
          </div>

          {/* Instructions list */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold text-white border-b border-gray-700 pb-1.5">Instructions</h3>
            {instructionsList.length > 0 ? (
              <ol className="flex flex-col gap-3 text-gray-300 text-sm md:text-base">
                {instructionsList.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span >
                      {idx + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-gray-500 text-sm">No instructions listed.</p>
            )}
          </div>
        </div>

      </div>

      {/* Nested Form Outlet (renders update form below details beautifully) */}
      <Outlet />
    </div>
  );
};

export default SingleRecipe;