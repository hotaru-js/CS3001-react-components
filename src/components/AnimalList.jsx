// Animal Info Cards

function AnimalCard({ name, species, weight, diet }) {
  return (
    <div className="animal-card">
      <h2>{name}</h2>
      <p>
        <strong>{species}</strong>
      </p>
      <p>
        <strong>{weight}</strong>
      </p>
      <p>{diet}</p>
    </div>
  );
}

export default function AnimalList({ animals }) {
  return (
    <div className="animal-list">
      {animals.map((a) => (
        <AnimalCard key={a.name} {...a} />
      ))}
    </div>
  );
}
