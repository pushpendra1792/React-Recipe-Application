import { useContext } from "react";
import { Link } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Home = () => {
  const [data] = useContext(recipecontext);
  
  // Get first 3 recipes as featured ones
  const featuredRecipes = data.slice(0, 3);

  return (
    <div className="w-full flex flex-col gap-16 py-6">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-gray-700/20 border border-gray-700 p-8 md:p-12 rounded-2xl shadow-xl">
        <div className="flex-1 flex flex-col gap-5 text-left">
          <span className="text-amber-400 text-sm font-semibold tracking-wider uppercase">
            Let's Cook Something Delicious
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Find, Share, and Create Your Favorite Recipes
          </h1>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
            Welcome to your simple recipe notebook. Jot down your family recipes, discover tasty meals cooked by others, or showcase your culinary creations to the world.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <Link
              to="/recipe"
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              Explore Recipes
            </Link>
            <Link
              to="/create-recipe"
              className="bg-gray-900 hover:bg-gray-950 text-white font-semibold py-3 px-6 rounded-xl border border-gray-700 shadow-md transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              Create Recipe
            </Link>
          </div>
        </div>
        
        <div className="flex-1 max-w-md w-full relative">
          <div className="absolute inset-0 bg-amber-500/10 rounded-2xl filter blur-xl"></div>
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80"
            alt="Cooking hero banner"
            className="w-full h-80 object-cover rounded-2xl border border-gray-600/30 shadow-2xl relative z-10"
          />
        </div>
      </div>

      {/* Featured Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-gray-700 pb-3">
          <h2 className="text-2xl font-extrabold text-white">Featured Recipes</h2>
          <Link
            to="/recipe"
            className="text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors"
          >
            View All Recipes &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
