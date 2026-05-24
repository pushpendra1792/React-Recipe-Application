import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Recipe from "../pages/Recipe";
import Create from "../pages/Create";
import SingleRecipe from "../pages/SingleRecipe";
import UpdateRecipe from "../pages/UpdateRecipe";

const Mainroutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/recipe" element={<Recipe />} />
        <Route path="/recipe/detail/:id" element={<SingleRecipe />}>
          <Route path="/recipe/detail/:id/update" element={<UpdateRecipe/>}/>
        </Route>
        <Route path="/create-recipe" element={<Create />} />
      </Routes>
    </div>
  );
};

export default Mainroutes;
