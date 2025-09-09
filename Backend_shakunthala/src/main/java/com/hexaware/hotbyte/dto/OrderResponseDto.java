package com.hexaware.hotbyte.dto;

import java.time.LocalDateTime;
import com.hexaware.hotbyte.entities.OrderInfo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponseDto {
    private Long orderId;
    private Long restaurantId;
    private String restaurantName;
    private Double totalAmount;
    private LocalDateTime orderTime;
    private String status;

    public OrderResponseDto(OrderInfo order) {
        this.orderId = order.getOrder_id();
        this.restaurantId = order.getRestaurant() != null ? order.getRestaurant().getRestaurant_id() : null;
        this.restaurantName = order.getRestaurant() != null ? order.getRestaurant().getRestaurant_name() : "N/A";
        this.totalAmount = order.getTotal_amount();
        this.orderTime = order.getOrder_time();
        this.status = order.getStatus() != null ? order.getStatus().name() : "N/A";
    }

   
}
