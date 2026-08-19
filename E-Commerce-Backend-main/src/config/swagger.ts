import swaggerJsdoc from "swagger-jsdoc";

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.1.0",

    info: {
      title: "My API",
      version: "1.0.0",
      description: "API documentation",
    },

    servers: [
      {
        url: "http://localhost:3000",
      },
    ],

    tags: [
      {
        name: "Authentication",
        description: "Authentication related APIs",
      },
      {
        name: "Users",
        description: "User related APIs",
      },
      {
        name: "Products",
        description: "Product related APIs",
      },
      {
        name: "Cart",
        description: "Shopping cart related APIs",
      },
      {
        name: "Orders",
        description: "Order related APIs",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      parameters: {
        ProductId: {
          name: "id",
          in: "path",
          required: true,
          description: "Product identifier.",
          schema: {
            type: "string",
          },
        },
      },
    },
  },

  apis: ["./src/routes/**/*.ts"],
});

export default swaggerSpec;
