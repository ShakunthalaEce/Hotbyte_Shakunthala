/*
 * Author: Shakunthala
 * Last Modified:13/8/25
 * Category Service
 * 
 * Responsibility:
 * add,update,delete,get category
*/
package com.hexaware.hotbyte.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hexaware.hotbyte.dto.CategoryDto;
import com.hexaware.hotbyte.entities.Category;
import com.hexaware.hotbyte.entities.Restaurant;
import com.hexaware.hotbyte.exception.ResourceNotFoundException;
import com.hexaware.hotbyte.repository.CategoryRepository;

@Service
public class CategoryServiceImpl implements ICategoryService {
	
	@Autowired
	CategoryRepository repo;

	@Override
	public Category createCategory(CategoryDto categoryDto) {
		Category category = new Category();
		category.setCategory_id(categoryDto.getCategory_id());
		category.setName(categoryDto.getName());
		category.setCategory_url(category.getCategory_url());
		category.setDescription(categoryDto.getDescription());
		
		return repo.save(category);
		
	}

	@Override
	public Category updateCategory(Long categoryId, CategoryDto categoryDto) {
		Category category = new Category();
		category.setCategory_id(categoryDto.getCategory_id());
		category.setName(categoryDto.getName());
		category.setCategory_url(categoryDto.getCategory_url());
		category.setDescription(categoryDto.getDescription());
		
		return repo.save(category);
	}


	
	@Override
	@Transactional
	public void deleteCategory(Long categoryId) {
	    Category category = repo.findById(categoryId)
	            .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + categoryId));

	   
	    if (category.getRestaurants() != null) {
	        for (Restaurant r : category.getRestaurants()) {
	            r.getCategories().remove(category);
	        }
	    }

	    repo.delete(category); 
	}

	@Override
	public List<Category> getAllCategories() {
		return repo.findAll();
	}
	
	public List<Category> getCategoriesByIds(List<Long> categoryIds) {
        return repo.findAllById(categoryIds);
    }

}
