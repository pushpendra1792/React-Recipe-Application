import { useForm } from "react-hook-form";
import { useContext, useEffect } from "react";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const UpdateRecipe = () => {
  const [data, setdata] = useContext(recipecontext);
  const params = useParams();
  const navigate = useNavigate();
  
  const recipe = data.find((elem) => {
    return params.id == elem.id;
  });

  useEffect(() => {
    console.log("Update Recipe Mounted...");
  }, []);

  const { handleSubmit, register, reset, formState: { errors } } = useForm({
    defaultValues: {
      title: recipe?.title || "",
      chef: recipe?.chef || "",
      id: recipe?.id || "",
      ingredients: recipe?.ingredients || "",
      image: recipe?.image || "",
      category: recipe?.category || "",
      description: recipe?.description || "",
      instructions: recipe?.instructions || ""
    },
  });

  const submitHandler = (formdata) => {
    const index = data.findIndex((recipe) => params.id == recipe.id);
    if (index === -1) {
      toast.error("Recipe not found!");
      return;
    }
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...formdata };
    setdata(copydata);
    toast.success("Recipe Updated successfully!");
    navigate(`/recipe/detail/${params.id}`);
    reset();
  };

  if (!recipe) return null;

  return (
    <div className="max-w-3xl mx-auto py-6 text-left">
      {/* Header */}
      <div className="border-b border-gray-700 pb-4 mb-6">
        <h1 className="text-4xl font-black text-white">Update Recipe Details</h1>
        <p className="text-gray-400 mt-2 text-sm">
          Edit your recipe information and save the changes to keep your cookbook up to date.
        </p>
      </div>

      <div className="bg-gray-700/20 border border-gray-700 p-6 md:p-8 rounded-2xl shadow-xl">
        <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dish Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Dish Name</label>
              <input
                className="w-full border-b border-gray-600 focus:border-amber-400 py-2 outline-none bg-transparent placeholder-gray-500 text-white transition-colors"
                type="text"
                placeholder="Enter Dish Name"
                {...register("title", { required: "Dish Name cannot be empty" })}
              />
              {errors.title && <small className="text-red-500 text-xs">{errors.title.message}</small>}
            </div>

            {/* Chef Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Chef Name</label>
              <input
                className="w-full border-b border-gray-600 focus:border-amber-400 py-2 outline-none bg-transparent placeholder-gray-500 text-white transition-colors"
                type="text"
                placeholder="Chef Name"
                {...register("chef", { required: "Chef Name cannot be empty" })}
              />
              {errors.chef && <small className="text-red-500 text-xs">{errors.chef.message}</small>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Image URL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Image URL</label>
              <input
                className="w-full border-b border-gray-600 focus:border-amber-400 py-2 outline-none bg-transparent placeholder-gray-500 text-white transition-colors"
                type="text"
                placeholder="e.g. https://example.com/image.jpg"
                {...register("image")}
              />
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Category</label>
              <select
                className="w-full border-b border-gray-600 focus:border-amber-400 py-2 bg-gray-800 text-gray-300 outline-none transition-colors"
                {...register("category")}
              >
                <option value="" disabled hidden>
                  Select Category
                </option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Supper">Supper</option>
                <option value="Dinner">Dinner</option>
              </select>
            </div>
          </div>

          {/* Ingredients */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Ingredients (Comma Separated)</label>
            <input
              className="w-full border-b border-gray-600 focus:border-amber-400 py-2 outline-none bg-transparent placeholder-gray-500 text-white transition-colors"
              type="text"
              placeholder="e.g. Pasta, Olive Oil, Garlic, Basil"
              {...register("ingredients")}
            />
          </div>

          {/* Instructions */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Instructions (Comma Separated)</label>
            <input
              className="w-full border-b border-gray-600 focus:border-amber-400 py-2 outline-none bg-transparent placeholder-gray-500 text-white transition-colors"
              type="text"
              placeholder="e.g. Boil water, Sauté garlic, Mix together, Serve hot"
              {...register("instructions")}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Description</label>
            <textarea
              className="w-full border border-gray-600 focus:border-amber-400 rounded-xl px-4 py-3 bg-transparent outline-none placeholder-gray-500 text-white h-32 transition-colors"
              placeholder="Enter a brief description of the recipe..."
              {...register("description")}
            ></textarea>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-gray-700 flex flex-wrap gap-3 justify-end">
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-3 px-8 rounded-xl shadow-md cursor-pointer transition-all duration-200 hover:scale-[1.02]"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => navigate(`/recipe/detail/${params.id}`)}
              className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-8 rounded-xl border border-gray-700 shadow-md cursor-pointer transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateRecipe;
