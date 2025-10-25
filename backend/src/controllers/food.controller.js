const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const { v4: uuidv4 } = require('uuid');

async function createFood(req, res) {
    try {
        console.log(req.foodPartner);
        console.log(req.body);
        console.log(req.file);

        const fileUploadResult = await storageService.uploadFile(
            req.file.buffer,
            uuidv4() + '-' + req.file.originalname
        );

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            vedio: fileUploadResult.url,
            foodPartner: req.foodPartner._id
        });

        return res.status(201).json({
            message: 'Food item created successfully',
            foodItem: foodItem
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Error creating food item',
            error: error.message
        });
    }
}

async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({});
        return res.status(200).json({
            message: 'Food items fetched successfully',
            foodItems: foodItems
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Error fetching food items',
            error: error.message
        });
    }
}

module.exports = {
    createFood,
    getFoodItems
};
