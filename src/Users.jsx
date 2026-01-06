import { use } from "react";
import Person from "./Person";
export default function Users({ fetchPromise }) {
  const users = use(fetchPromise);

  return (
    <div>
      {users.map((user) => {
        return <Person key={user.id} user={user}></Person>;
      })}
    </div>
  );
}
