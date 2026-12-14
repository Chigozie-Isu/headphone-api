**Headphones Product API**

A simple REST API built using Node.js and Express.js for managing headphone products using in-memory storage.

**Features**

- Create a product
- Get all products
- Get a product by ID
- Update a product
- Delete a product
- Basic input validation
- In-memory storage

**Tools I Used**

- JavaScript
- Node.js
- Express.js

**Installation**

1. Clone the repository.
2. Run `npm install`.
3. Run `node index.js`.

**Base URL**

`http://localhost:8080`

**API Endpoints**

***Method | Endpoint | Description***

| POST | /products | Create a new product |
| GET | /products | Get all products |
| GET | /products/:id | Get a product by ID |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |

**Testing the API**

I used Thunder Client in VS Code to test the different API endpoints. To test the API, start the server by running `node index.js` in the terminal, then use the following requests in Thunder Client.

***Method | URL to test***
| POST | http://localhost:8080/products 
| GET | http://localhost:8080/products 
| GET | http://localhost:8080/products/1 
| PUT | http://localhost:8080/products/1
| DELETE | http://localhost:8080/products/5 

For POST and PUT requests,  I entered the  product information  in the Body tab using JSON format. For GET and DELETE requests I did add a body.


**Storage**

Products are stored in a JavaScript array. Changes are reset whenever the server restarts. All product names and prices are fictional, and prices are in Nigerian naira.