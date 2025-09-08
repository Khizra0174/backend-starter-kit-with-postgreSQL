// src/config/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const authPaths = require('../docs/authSwagger');
const usersPaths = require('../docs/userSwagger');

const config = require('../config/evn');
const host = `http://localhost:${config.port}`;

// shared components / schemas
const components = {
  securitySchemes: {
    bearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT'
    }
  },
  schemas: {
    UserRegister: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'ali@example.com' },
        name: { type: 'string', example: 'Ali' },
        password: { type: 'string', example: 'secret123' }
      },
      required: ['email', 'password']
    },
    UserLogin: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'ali@example.com' },
        password: { type: 'string', example: 'secret123' }
      },
      required: ['email', 'password']
    },
    UserResponse: {
      type: 'object',
      properties: {
        id: { type: 'integer', example: 1 },
        email: { type: 'string', example: 'ali@example.com' },
        name: { type: 'string', example: 'Ali' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' }
      }
    },
    TokenResponse: {
      type: 'object',
      properties: {
        success:{ type: 'boolean', example: true},
        token: { type: 'string', example: 'eyJhbGciOiJI...' },
      }
    },
    ErrorResponse: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: false },
        message: { type: 'string' }
      }
    }
  }
};

// merge path fragments
const paths = {
  ...authPaths,
  ...usersPaths
};

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Backend Starter Kit API',
      version: '1.0.0',
      description: 'Auth + Users API documented with OpenAPI/Swagger'
    },
    servers: [{ url: host, description: 'Local server' }],
    components,
    paths
  },
  apis: []
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = { swaggerUi, swaggerSpec };
