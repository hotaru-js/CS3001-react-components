// Fruits & Vegetables List

function FoodItem({ name, calories }) {
  return (
    <p>
      {name}: <strong>{calories}</strong>
    </p>
  );
}

function CategoryColumn({ title, items }) {
  return (
    <div className="food-column">
      <h3>{title}</h3>
      {items.map((item) => (
        <FoodItem key={item.name} name={item.name} calories={item.calories} />
      ))}
    </div>
  );
}

export default function FVList({ data }) {
  return (
    <div className="food-list">
      {Object.entries(data).map(([title, items]) => (
        <CategoryColumn key={title} title={title} items={items} />
      ))}
    </div>
  );
}
