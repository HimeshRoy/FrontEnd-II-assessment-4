import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = [
    { name: "Home", path: "/" },
    { name: "Explanation", path: "/explanation" },
  ];
  return (
    <>
      <div className="flex justify-between items-center px-5 py-3 bg-green-500 sticky top-0">
        <div className="text-3xl font-bold text-white">BlogPost</div>
        <div className=" flex justify-around">
          {links.map((each) => (
            <NavLink
              key={each.path}
              to={each.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "text-blue-900 underline underline-offset-8"
                    : "text-white hover:text-blue-900"
                }`
              }
            >
              <span className="text-xl transition-all">{each.name}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
