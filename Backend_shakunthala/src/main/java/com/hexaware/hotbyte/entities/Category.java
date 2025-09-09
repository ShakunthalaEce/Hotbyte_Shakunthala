/*
 * Author: Shakunthala
 * Last Modified:7/8/25
 * Entity class for Category
 * Mappings
*/

package com.hexaware.hotbyte.entities;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

@Entity
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long category_id;

    private String name;
    private String category_url;
    private String description;

    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<MenuItem> menuItems;

    @ManyToMany(mappedBy = "categories")
    @JsonBackReference
    private List<Restaurant> restaurants;

    public Category() {}

    

    public long getCategory_id() {
		return category_id;
	}



	public void setCategory_id(long category_id) {
		this.category_id = category_id;
	}



	public String getName() {
		return name;
	}



	public void setName(String name) {
		this.name = name;
	}



	public String getCategory_url() {
		return category_url;
	}



	public void setCategory_url(String category_url) {
		this.category_url = category_url;
	}



	public String getDescription() {
		return description;
	}



	public void setDescription(String description) {
		this.description = description;
	}



	public List<MenuItem> getMenuItems() {
		return menuItems;
	}



	public void setMenuItems(List<MenuItem> menuItems) {
		this.menuItems = menuItems;
	}



	public List<Restaurant> getRestaurants() {
		return restaurants;
	}



	public void setRestaurants(List<Restaurant> restaurants) {
		this.restaurants = restaurants;
	}



	@Override
    public String toString() {
        return "Category [id=" + category_id + ", name=" + name + "]";
    }
}

