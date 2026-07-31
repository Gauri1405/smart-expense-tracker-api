const express = require("express");
const swaggerUi = require("swagger-ui-express");

const expenseRoutes = require("./src/expenseRoutes");
const swaggerSpec = require("./src/swagger");

const app = express();

app.use(express.json());

app.use("/expenses", expenseRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;