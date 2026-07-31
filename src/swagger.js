const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Smart Expense Tracker API",
            version: "1.0.0",
            description: "REST API for managing personal expenses"
        },
        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },
    apis: ["./src/expenseRoutes.js"]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;