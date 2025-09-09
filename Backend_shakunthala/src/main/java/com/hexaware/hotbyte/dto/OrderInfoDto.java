/*
 * Author: Shakunthala
 * Last Modified:13/8/25
 * OrderItem Dto
 * 
 * Responsibility:
 * validations
*/
package com.hexaware.hotbyte.dto;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderInfoDto {
	@Schema(accessMode = Schema.AccessMode.READ_ONLY)
	private long order_id; 



    @NotNull(message = "Order status is required")
    @Pattern(regexp = "^(PLACED|PREPARING|OUT_FOR_DELIVERY|DELIVERED|CANCELLED)$", message = "Status must be one of: PENDING, ACCEPTED, REJECTED")
    private String status; 



    @NotNull(message = "Restaurant ID is required")
    private long restaurant_id;

    @NotNull(message = "Shipping address ID is required")
    private long shipping_address_id;
}
