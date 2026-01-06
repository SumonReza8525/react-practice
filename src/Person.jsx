export default function Person({ user }) {
  console.log(user);
  return (
    <div className="card">
      <h2 className="font-bold text-2xl">Name : {user.name}</h2>
      <div className="flex justify-between gap-10 my-7">
        <h2>Username : {user.username}</h2>
        <p>Email : {user.email}</p>
      </div>
      <p>Company Name : {user.company.name}</p>
    </div>
  );
}
