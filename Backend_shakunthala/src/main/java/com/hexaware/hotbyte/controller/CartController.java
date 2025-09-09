package com.hexaware.hotbyte.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.hotbyte.dto.CartResponseDto;
import com.hexaware.hotbyte.service.ICartService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    ICartService service;

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<CartResponseDto> getUserCart(@PathVariable long userId) {
        CartResponseDto cartDto = service.getCartByUser(userId);
        return ResponseEntity.ok(cartDto);
    }

    @PostMapping("/add/{userId}/{menuItemId}/{quantity}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<CartResponseDto> addItemToCart(@PathVariable long userId,
                                                         @PathVariable long menuItemId,
                                                         @PathVariable long quantity) {
        CartResponseDto updatedCart = service.addItemToCart(userId, menuItemId, quantity);
        return ResponseEntity.ok(updatedCart);
    }

    @PutMapping("/update/{userId}/{cartItemId}/{quantity}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<CartResponseDto> updateCartItem(@PathVariable long userId,
                                                          @PathVariable long cartItemId,
                                                          @PathVariable long quantity) {
        CartResponseDto updatedCart = service.updateCartItem(userId, cartItemId, quantity);
        return ResponseEntity.ok(updatedCart);
    }

    @DeleteMapping("/remove/{userId}/{cartItemId}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<CartResponseDto> removeItemFromCart(@PathVariable long userId,
                                                              @PathVariable long cartItemId) {
        service.removeItemFromCart(userId, cartItemId);
        CartResponseDto updatedCart = service.getCartByUser(userId);
        return ResponseEntity.ok(updatedCart);
    }

    @DeleteMapping("/clear/{userId}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<CartResponseDto> clearCart(@PathVariable long userId) {
        service.clearCart(userId);
        CartResponseDto emptyCart = service.getCartByUser(userId);
        return ResponseEntity.ok(emptyCart);
    }
}
