// testing.zip/testing/AdminComponents/AllUsers.jsx

import React, { useContext } from "react";
import { AUTHContextAPI } from "../../Context/AuthContext";

const AllUsers = () => {
  let { allUsers } = useContext(AUTHContextAPI);
  console.log(allUsers);

  return (
    <section className="w-[100vw] py-[30px] px-[20px]">
      <article className="">
        <header className="text-[32px] font-semibold">
          <h1>All users</h1>
        </header>

        <main>
          <table className="w-[100%] flex flex-col gap-2">
            <tr>
              <th>id</th>
              <th>name</th>
              <th>role</th>
              <th>email</th>
            </tr>
            {allUsers?.map((user, ind) => {
              return (
                <tr key={user?._id || ind} className=" h-[20px] bg-white flex justify-between">
                  <td>{ind + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.role || 'user'}</td> {/* Assuming 'role' exists or defaults to 'user' */}
                  <td>{user.email}</td>
                </tr>
              );
            })}
          </table>
        </main>
      </article>
    </section>
  );
};

export default AllUsers;
