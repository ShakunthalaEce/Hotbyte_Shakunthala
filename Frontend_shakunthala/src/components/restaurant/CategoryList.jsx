import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { categoryService } from "../../services/api";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAllCategories();
        setCategories(response.data);
        console.log("Categories with menuItems:", response.data);
      } catch (err) {
        console.error("Failed to load categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    navigate(`/menu/${category.category_id}`, {
      state: { menuItems: category.menuItems, name: category.name },
    });
  };

  return (
    <div className="container my-4">
      <h3 className="text-center mb-4 fw-bold" style={{ color: "#9B30FF" }}>
        Categories
      </h3>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {categories.map((category) => (
          <button
            key={category.category_id}
            className="btn btn-primary"
            style={{
              backgroundColor: "#C47AFF",
              borderColor: "#C47AFF",
              color: "white",
            }}
            onClick={() => handleCategoryClick(category)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
