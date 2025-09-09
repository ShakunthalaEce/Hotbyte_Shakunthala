import React, { useState } from "react";
import CategoryList from "./restaurant/CategoryList";
import Restaurant from "./restaurant/Restaurant";

function Body() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="container py-5">
      <div className="mb-4 text-center position-relative">
        <input
          type="text"
          className="form-control w-50 mx-auto ps-5"
          placeholder="Search restaurants"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            borderColor: "#9B30FF",
            borderWidth: "2px",
            borderStyle: "solid",
            borderRadius: "8px",
            color: "#9B30FF",
            fontWeight: "500",
            height: "45px",
            outline: "none",
          }}
          onFocus={(e) => (e.target.borderColor = "#9B30FF")}
          onBlur={(e) => (e.target.style.borderColor = "#9B30FF")}
        />

        <i
          style={{
            top: "50%",
            color: "#9B30FF",
            fontSize: "1.2rem",
          }}
        ></i>
      </div>

      <CategoryList />
      <Restaurant searchTerm={searchTerm} />
    </div>
  );
}

export default Body;
