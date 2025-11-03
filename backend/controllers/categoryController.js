import { asyncHandler } from "../middlewares/asyncHandler.js";
import Category from "../models/categoryModel.js";

export const createCategory = asyncHandler(async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Name is required" });
        }

        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({ error: "Category already exists" });
        }

        const category = await Category.create({ name });

        return res.status(201).json({
            message: "Category created successfully",
            category,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error" });
    }
});

export const getAllCategory = asyncHandler(async (req, res) => {
    try {
        const allCategories = await Category.find()
        if(!allCategories) {
            return res.json({error: "Sorry dont have any Category yet"})
        }
        res.status(200).json(allCategories)

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error" });
    }
});

export const getSingleCategory = asyncHandler(async (req, res) => {
    try {
        const category = await Category.findOne({_id: req.params.categoryId})
        if (!category) {
            return res.json({error : "sorry no category found"})
        }
        res.json({
            Sucess: "Category found",
            category
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error" });
    }
});



export const updateCategory = asyncHandler(async (req, res) => {
    try {
        const category = await Category.findById(req.params.categoryId);

        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }

        // Update the category name
        category.name = req.body.name || category.name;

        // Save the updated category
        const updatedCategory = await category.save();

        return res.status(200).json({
            message: "Category updated successfully",
            category: updatedCategory,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error" });
    }
});

export const deleteCategory = asyncHandler(async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.categoryId);

        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }
        return res.status(200).json({
            message: "Category deleted successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error" });
    }
});

