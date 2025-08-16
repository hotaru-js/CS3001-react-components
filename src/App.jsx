import { PRODUCTS, FOOD_DATA, ANIMALS } from "./data";
import FilterableProductTable from "./components/FilterableProductTable";
import FVList from "./components/FVList";
import AnimalList from "./components/AnimalList";

export default function App() {
  return (
    <div>
      <h2>Filterable Product Table</h2>
      <FilterableProductTable products={PRODUCTS} />
      <br></br>
      <hr></hr>

      <h2>Fruits & Vegetables</h2>
      <FVList data={FOOD_DATA} />
      <br></br>
      <hr></hr>

      <h2>Animals</h2>
      <AnimalList animals={ANIMALS} />
      <br></br>
      <hr></hr>
    </div>
  );
}
