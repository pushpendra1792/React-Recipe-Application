import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { id, image, title, chef, category, description } = props.recipe;

  return (
    <Link
      to={`/recipe/detail/${id}`}
      key={id}
      className="group block bg-gray-700/30 border border-gray-700 hover:border-gray-500 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 w-full pb-4"
    >
      <div className="relative w-full h-48 overflow-hidden bg-gray-800">
        <img
          src={image || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&auto=format&fit=crop&q=60"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {category && (
          <span className="absolute top-3 right-3 bg-gray-900/80 text-white text-xs px-2.5 py-1 rounded-full font-medium backdrop-blur-sm border border-gray-700 capitalize">
            {category}
          </span>
        )}
      </div>
      
      <div className="px-4 pt-3">
        <h2 className="font-bold text-lg text-white group-hover:text-amber-300 transition-colors line-clamp-1">
          {title}
        </h2>
        {chef && (
          <p className="text-gray-400 text-xs mt-1">
            By <span className="text-gray-300 font-medium">{chef}</span>
          </p>
        )}
        {description && (
          <p className="text-gray-400 text-xs mt-2 line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default RecipeCard;
