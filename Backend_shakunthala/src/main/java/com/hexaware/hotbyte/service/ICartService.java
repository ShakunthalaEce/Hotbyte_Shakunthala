

package com.hexaware.hotbyte.service;

import com.hexaware.hotbyte.dto.CartResponseDto;
import com.hexaware.hotbyte.entities.Cart;

public interface ICartService {
    CartResponseDto getCartByUser(long userId);
    CartResponseDto addItemToCart(long userId, long menuItemId, long quantity);
    CartResponseDto updateCartItem(long userId, long cartItemId, long quantity);
    void removeItemFromCart(long userId, long cartItemId);
    void clearCart(long userId);
    Cart getCartEntityByUser(long userId);
}

