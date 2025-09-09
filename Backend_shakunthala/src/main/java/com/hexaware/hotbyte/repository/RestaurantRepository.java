package com.hexaware.hotbyte.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.hexaware.hotbyte.entities.Restaurant;

public interface RestaurantRepository extends JpaRepository<Restaurant,Long> {
	@Query("SELECT r FROM Restaurant r WHERE r.user.user_id = :userId")
	Optional<Restaurant> findByOwnerId(@Param("userId") Long userId);
	
	@Query("SELECT r FROM Restaurant r WHERE r.status = :status")
	List<Restaurant> findByStatus(@Param("status") String status);
}
