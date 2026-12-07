import { db } from '../config/mongoClient.js';

export const createProduct = async (req, res, next) => {

    try {
        const { name, price, quantity } = req.body;

        if (!name || price === undefined || quantity === undefined) {
            return res.status(400).json({
                message: 'Name, price and quantity are required',
            });
        }

        const result = await db.collection('products').insertOne({
            name,
            price,
            quantity,
        });

        res.status(201).json({
            message: 'Product created successfully',
            productId: result.insertedId,
        });

    } catch (error) {
        next(error);
    }
};

export const getProducts = async (req, res, next) => {
    try {
        const products = await db.collection('products')
            .find({}, {
                projection: {
                    name: 1,
                    price: 1,
                    quantity: 1,
                },
            })
            .toArray();
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
};


export const createProducts = async (req, res, next) => {
    try {
        const products = req.body;

        if (!Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                message: 'Request body must be a non-empty array',
            });
        }

        const result = await db.collection('products').insertMany(products);

        res.status(201).json({
            message: 'Products created successfully',
            insertedCount: result.insertedCount,
        });
    } catch (error) {
        next(error);
    }
};

export const updateProduct = async (req, res, next) => {
    try {
        const updates = req.body;

        const result = await db.collection('products').updateOne(
            { name: req.params.name },
            {
                $set: updates,
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: 'Product not found',
            });
        }

        res.status(200).json({
            message: 'Product updated successfully',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount,
        });
    } catch (error) {
        next(error);
    }
};

export const updateManyProducts = async (req, res, next) => {
    try {
        const result = await db.collection('products').updateMany(
            { quantity: { $gt: 0 } },
            { $set: { inStock: true } }
        );

        res.status(200).json({
            message: 'Products updated successfully',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount,
        });
    } catch (error) {
        next(error);
    }
};

export const replaceProduct = async (req, res, next) => {
    try {
        const { name, price, quantity } = req.body;

        const result = await db.collection('products').replaceOne(
            { name: req.params.name },
            { name, price, quantity }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: 'Product not found',
            });
        }

        res.status(200).json({
            message: 'Product replaced successfully',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {
        const result = await db.collection('products').deleteOne({
            name: req.params.name,
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'Product not found',
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully',
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteManyProducts = async (req, res, next) => {
    try {
        const result = await db.collection('products').deleteMany({
            quantity: 0,
        });

        res.status(200).json({
            message: 'Products deleted successfully',
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        next(error);
    }
};