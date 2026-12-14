
const express = require("express");
const app = express();
const PORT = 8080;

app.use(express.json());

// In-memory storage
let products = [
    {
        id: 1,
        name: "Sound Max",
        price: 15000,
        color: "Black",
        type: "Wireless",
        quantity: 10,
        description: "Comfortable headphones with clear sound"
    },
    {
        id: 2,
        name: "Bass Pro",
        price: 12000,
        color: "Blue",
        type: "Wireless",
        quantity: 15,
        description: "Headphones with deep bass"
    },
    {
        id: 3,
        name: "Sound Lite",
        price: 8500,
        color: "White",
        type: "Wired",
        quantity: 20,
        description: "Lightweight everyday headphones"
    },
    {
        id: 4,
        name: "Beat Plus",
        price: 18000,
        color: "Pink",
        type: "Wireless",
        quantity: 12,
        description: "Noise-cancelling headphones"
    },
    {
        id: 5,
        name: "Audio Flex",
        price: 10000,
        color: "Grey",
        type: "Wired",
        quantity: 25,
        description: "Adjustable headphones with soft cushions"
    }
];

let nextId = 6;

// Home route
app.get("/", (req, res) => {
    res.json({ message: "Welcome to the Headphones API" });
});

// Validate product details
function isValid(product) {
    return (
        typeof product.name === "string" &&
        product.name.trim() !== "" &&
        typeof product.price === "number" &&
        Number.isFinite(product.price) &&
        product.price >= 0 &&
        Number.isInteger(product.quantity) &&
        product.quantity >= 0
    );
}

// Create a product
app.post("/products", (req, res) => {
    if (!req.body || !isValid(req.body)) {
        return res.status(400).json({
            message: "Valid name, price and quantity are required"
        });
    }

    const product = {
        ...req.body,
        id: nextId++
    };

    products.push(product);

    res.status(201).json({
        message: "Product created successfully",
        product
    });
});

// Get all products
app.get("/products", (req, res) => {
    res.status(200).json(products);
});

// Get a product by ID
app.get("/products/:id", (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// Update a product
app.put("/products/:id", (req, res) => {
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const updatedProduct = {
        ...products[index],
        ...req.body,
        id: products[index].id
    };

    if (!isValid(updatedProduct)) {
        return res.status(400).json({
            message: "Invalid product details"
        });
    }

    products[index] = updatedProduct;

    res.status(200).json({
        message: "Product updated successfully",
        product: updatedProduct
    });
});

// Delete a product
app.delete("/products/:id", (req, res) => {
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);

    res.status(200).json({
        message: "Product deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
