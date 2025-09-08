module.exports = {
  '/api/auth/register': {
    post: {
      summary: 'Register a new user',
      tags: ['Auth'],
      requestBody: {
        required: true,
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/UserRegister' } }
        }
      },
      responses: {
        '201': {
          description: 'User created and token returned',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/TokenResponse' } } }
        },
        '400': { description: 'Validation error', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        '409': { description: 'Email already exists', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
      }
    }
  },

  '/api/auth/login': {
    post: {
      summary: 'Login and get a JWT',
      tags: ['Auth'],
      requestBody: {
        required: true,
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/UserLogin' } }
        }
      },
      responses: {
        '200': {
          description: 'Token returned',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/TokenResponse' } } }
        },
        '401': { description: 'Invalid credentials', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
      }
    }
  },

  '/api/auth/profile': {
    get: {
      summary: 'Get current user profile',
      tags: ['Auth'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': { description: 'Profile', content: { 'application/json': { schema: { $ref: '#/components/schemas/UserResponse' } } } },
        '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
      }
    }
  }
};
