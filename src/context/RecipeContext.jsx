import { nanoid } from "nanoid";
import { createContext } from "react";
import { useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const recipecontext = createContext(null);

const RecipeContext = (props) => {
  const [data, setdata] = useState([
    {
      id: nanoid(),
      title: "Classic Margherita Pizza",
      ingredients:
        "Pizza dough, Tomato sauce, Fresh mozzarella cheese, Fresh basil leaves, Olive oil, Salt and pepper to taste",
      description:
        "Roll out the pizza dough and spread tomato sauce evenly. Then bla bla bla and Bake in the preheated oven for 12-15 minutes or until the crust is golden brown. Roll out the pizza dough and spread tomato sauce evenly. Then bla bla bla and Bake in the preheated oven for 12-15 minutes or until the crust is golden brown. Roll out the pizza dough and spread tomato sauce evenly. Then bla bla bla and Bake in the preheated oven for 12-15 minutes or until the crust is golden brown. Roll out the pizza dough and spread tomato sauce evenly. Then bla bla bla and Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
      instructions:
        "Preheat the oven to 475°F (245°C). Roll out the pizza dough and spread tomato sauce evenly. Top with slices of fresh mozzarella and fresh basil leaves. Drizzle with olive oil and season with salt and pepper. Top with slices of fresh mozzarella and fresh basil leaves. Slice and serve hot.",
      image: "https://cdn.dummyjson.com/recipe-images/1.webp",
      chef: "Yashvardhan Swami",
      category: "Breakfast",
    },
    {
      id: nanoid(),
      title: "Vegetarian Stir-Fry",
      ingredients:
        "Tofu, cubedd, Broccoli florets, Carrots, sliced, Bell peppers, sliced, Soy sauce, Ginger, minced, Garlic, minced, Sesame oil, Cooked rice for serving",
      description:
        "In a wok, heat sesame oil over medium-high heat. Add minced ginger and garlic, sauté until fragrant. Add cubed tofu and stir-fry until golden brown. Add broccoli, carrots, and bell peppers. Cook until vegetables are tender-crisp.",
      instructions:
        "In a wok, heat sesame oil over medium-high heat. Add minced ginger and garlic, sauté until fragrant. Add cubed tofu and stir-fry until golden brown. Add broccoli, carrots, and bell peppers. Cook until vegetables are tender-crisp.",
      image: "https://cdn.dummyjson.com/recipe-images/2.webp",
      chef: "Lakshay Ladha",
      category: "Lunch",
    },
    {
      id: nanoid(),
      title: "Chocolate Chip Cookies",
      ingredients:
        "All-purpose flour, Butter, softened, Brown sugar, White sugar, Eggs, Vanilla extract, Baking soda, Salt, Chocolate chips",
      description:
        "Preheat the oven to 350°F (175°C). In a bowl, cream together softened butter, brown sugar, and white sugar.",
      instructions:
        "Preheat the oven to 350°F (175°C). In a bowl, cream together softened butter, brown sugar, and white sugar. Beat in eggs one at a time, then stir in vanilla extract. Combine flour, baking soda, and salt. Gradually add to the wet ingredients. Fold in chocolate chips. Drop rounded tablespoons of dough onto ungreased baking sheets. Bake for 10-12 minutes or until edges are golden brown. Allow cookies to cool on the baking sheet for a few minutes before transferring to a wire rack",
      image: "https://cdn.dummyjson.com/recipe-images/3.webp",
      chef: "Saurabh Rana",
    },
    {
      id: nanoid(),
      title: "Chicken Alfredo Pasta",
      ingredients:
        "Fettuccine pasta, Chicken breast, sliced, Heavy cream, Parmesan cheese, grated, Garlic, minced, Butter, Salt and pepper to taste, Fresh parsley for garnish",
      description:
        "Cook fettuccine pasta according to package instructions. In a pan, sauté sliced chicken in butter until fully cooked.",
      instructions:
        "Cook fettuccine pasta according to package instructions. In a pan, sauté sliced chicken in butter until fully cooked. Add minced garlic and cook until fragrant. Pour in heavy cream and grated Parmesan cheese. Stir until the cheese is melted. Season with salt and pepper to taste. Combine the Alfredo sauce with cooked pasta. Garnish with fresh parsley before serving.",
      image: "https://cdn.dummyjson.com/recipe-images/4.webp",
      chef: "Pushpendra",
    },
  ]);

  return (
    <recipecontext.Provider value={[data, setdata]}>
      {props.children}
    </recipecontext.Provider>
  );
};

export default RecipeContext;
