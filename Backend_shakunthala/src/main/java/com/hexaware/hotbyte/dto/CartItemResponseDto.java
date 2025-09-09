package com.hexaware.hotbyte.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartItemResponseDto {
    private long cartItemId;
    private long cartId;
    private long menuItemId;
    private int quantity;
    private String name;
    private double price;
    private String imageUrl;
    private long restaurantId;
}
