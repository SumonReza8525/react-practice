function Food({ name, isEat }) {
  return (
    <div>
      <p>Food name : {name}</p>
      <p>is Eat : {isEat && "yes"}</p>
    </div>
  );
}
export default Food;
