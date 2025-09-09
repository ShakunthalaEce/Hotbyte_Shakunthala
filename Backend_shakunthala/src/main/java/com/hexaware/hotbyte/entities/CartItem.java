/*
 * Author: Shakunthala
 * Last Modified:7/8/25
 * Entity class for CartItem
 * Mappings
*/


package com.hexaware.hotbyte.entities;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long cart_item_id;

    private int quantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cart_id")
    @JsonBackReference
    private Cart cart;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "menu_item_id")
    @JsonBackReference
    private MenuItem menuItem;

    public CartItem() {}

    public CartItem(long cart_item_id, int quantity, Cart cart, MenuItem menuItem) {
        this.cart_item_id = cart_item_id;
        this.quantity = quantity;
        this.cart = cart;
        this.menuItem = menuItem;
    }

    

    public long getCart_item_id() {
		return cart_item_id;
	}

	public void setCart_item_id(long cart_item_id) {
		this.cart_item_id = cart_item_id;
	}

	public int getQuantity() {
		return quantity;
	}

	public void setQuantity(int quantity) {
		this.quantity = quantity;
	}

	public Cart getCart() {
		return cart;
	}

	public void setCart(Cart cart) {
		this.cart = cart;
	}

	public MenuItem getMenuItem() {
		return menuItem;
	}

	public void setMenuItem(MenuItem menuItem) {
		this.menuItem = menuItem;
	}

	@Override
    public String toString() {
        return "CartItem [id=" + cart_item_id + ", quantity=" + quantity + "]";
    }
}
