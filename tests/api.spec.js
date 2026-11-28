import { test, expect } from '@playwright/test';

// API test data
import apiData from '../testdata/apiData.json' with { type: 'json' };

// JSON response schemas
import apiSchemas from '../testdata/apiSchemas.json' with { type: 'json' };

// Reusable API utilities
import
{
  sendApiRequest,
  attachApiResponse,
  createUniqueUser,
  extractAccessToken,
  validateJsonSchema,
  validateResponseHeaders,
  validateResponseTime
} from '../utilities/apiHelper.js';

// API configuration
const
{
  baseUrl,
  endpoints,
  testData,
  expectedStatus,
  responseTimeLimitMs
} = apiData;

// Generates complete API endpoint URL.
function endpoint(path)
{
  return `${baseUrl}${path}`;
}

//Common validation method for all API responses.
function validateCommonResponse(
  response,
  schema,
  body
)
{
  // Validate response headers.
  validateResponseHeaders(response);

  // Validate response execution time.
  validateResponseTime(
    response,
    responseTimeLimitMs
  );

  // Validate JSON response structure.
  validateJsonSchema(
    body,
    schema
  );
}

//Registers a new user.
async function registerUser(request, user) {
  const response = await sendApiRequest(
    request,
    'POST',
    endpoint(endpoints.register),
    {
      data: user
    }
  );

  const body = await attachApiResponse(
    response,
    'Register API Response'
  );

  expect(response.status()).toBe(expectedStatus.register);

  validateCommonResponse(
    response,
    apiSchemas.register,
    body
  );

  return {
    response,
    body
  };
}

// Logs in an existing user.
async function loginUser(request, user) {
  const response = await sendApiRequest(
    request,
    'POST',
    endpoint(endpoints.login),
    {
      data: {
        email: user.email,
        username: user.username,
        password: user.password
      }
    }
  );

  const body = await attachApiResponse(
    response,
    'Login API Response'
  );

  expect(response.status())
    .toBe(expectedStatus.login);

  validateCommonResponse(
    response,
    apiSchemas.login,
    body
  );

  return {
    response,
    body,
    token: extractAccessToken(body)
  };
}


// =====================================================
// API AUTOMATION TEST SUITE
// =====================================================

test.describe('User Management API Tests', () => {

  // ---------------------------------------------------
  // API-01: GET ALL USERS
  // ---------------------------------------------------

  test(
    'API-01 - Get all users and validate response',
    async ({ request }) => {

      const response = await sendApiRequest(
        request,
        'GET',
        endpoint(endpoints.allUsers)
      );

      const body = await attachApiResponse(
        response,
        'Get All Users API Response'
      );

      // Status code validation.
      expect(response.status())
        .toBe(expectedStatus.getAllUsers);

      // Common API validations.
      validateCommonResponse(
        response,
        apiSchemas.getAllUsers,
        body
      );

      // Response body validation.
      expect(body).toHaveProperty('data');

      expect(Array.isArray(body.data))
        .toBe(true);

      expect(body.data.length)
        .toBeGreaterThan(0);

    }
  );


  // ---------------------------------------------------
  // API-02: REGISTER NEW USER
  // ---------------------------------------------------

  test(
    'API-02 - Register a new user',
    async ({ request }) => {

      const uniqueUser = createUniqueUser(
        testData.newUser
      );

      const { response, body } = await registerUser(
        request,
        uniqueUser
      );

      // Response header validation.
      expect(response.headers()['content-type'])
        .toMatch(/application\/(?:[\w.-]+\+)?json/i);

      // Response body validation.
      expect(body).toBeTruthy();

      if (Object.hasOwn(body, 'success')) {
        expect(body.success).toBe(true);
      }

      if (Object.hasOwn(body, 'message')) {
        expect(body.message)
          .toMatch(/User registered successfully/i);
      }

    }
  );


  // ---------------------------------------------------
  // API-03: LOGIN WITH REGISTERED USER
  // ---------------------------------------------------

  test(
    'API-03 - Login with a registered user',
    async ({ request }) => {

      // Create a unique user.
      const uniqueUser = createUniqueUser(
        testData.newUser
      );

      // Register user before login.
      await registerUser(
        request,
        uniqueUser
      );

      // Login using registered credentials.
      const {
        response,
        body,
        token
      } = await loginUser(
        request,
        uniqueUser
      );

      // Response header validation.
      expect(response.headers()['content-type'])
        .toMatch(/application\/(?:[\w.-]+\+)?json/i);

      // Response body validation.
      expect(body).toBeTruthy();

      if (body.data?.user) {
        expect(body.data.user.username)
          .toBe(uniqueUser.username);
      }

      console.log(
        'Authentication Token Available:',
        Boolean(token)
      );

    }
  );


  // ---------------------------------------------------
  // API-04: PUT REPLACE EXISTING USER
  // ---------------------------------------------------

  test(
    'API-04 - Replace an existing user account using PUT',
    async ({ request }) => {

      // Create unique user.
      const uniqueUser = createUniqueUser(
        testData.newUser
      );

      // Register user.
      await registerUser(
        request,
        uniqueUser
      );

      // Login user.
      const loginResult = await loginUser(
        request,
        uniqueUser
      );

      const suffix = Date.now();

      // Updated user information.
      const updatedUser = {
        fullname: testData.updatedUser.fullname,
        email: `${testData.updatedUser.emailPrefix}.${suffix}@example.com`,
        username: `${testData.updatedUser.usernamePrefix}_${suffix}`
      };

      // Authentication headers.
      const headers = loginResult.token
        ? {
            Authorization: `Bearer ${loginResult.token}`
          }
        : {};

      // Send PUT request.
      const response = await sendApiRequest(
        request,
        'PUT',
        endpoint(endpoints.replaceAccount),
        {
          data: updatedUser,
          headers
        }
      );

      const body = await attachApiResponse(
        response,
        'Replace Account API Response'
      );

      // Status code validation.
      expect(response.status())
        .toBe(expectedStatus.replaceAccount);

      // Common API validations.
      validateCommonResponse(
        response,
        apiSchemas.replaceAccount,
        body
      );

      // Response body validation.
      if (body.data?.user) {

        expect(body.data.user.username)
          .toBe(updatedUser.username);

        expect(body.data.user.email)
          .toBe(updatedUser.email);

      }

    }
  );


  // ---------------------------------------------------
  // API-05: DELETE AUTHENTICATED USER
  // ---------------------------------------------------

  test(
    'API-05 - Delete an authenticated user account',
    async ({ request }) => {

      // Create unique user.
      const uniqueUser = createUniqueUser(
        testData.newUser
      );

      // Register user.
      await registerUser(
        request,
        uniqueUser
      );

      // Login user.
      const loginResult = await loginUser(
        request,
        uniqueUser
      );

      // Authentication headers.
      const headers = loginResult.token
        ? {
            Authorization: `Bearer ${loginResult.token}`
          }
        : {};

      // Send DELETE request.
      const response = await sendApiRequest(
        request,
        'DELETE',
        endpoint(endpoints.deleteAccount),
        {
          headers
        }
      );

      const body = await attachApiResponse(
        response,
        'Delete Account API Response'
      );

      // Status code validation.
      expect(response.status())
        .toBe(expectedStatus.deleteAccount);

      // Common API validations.
      validateCommonResponse(
        response,
        apiSchemas.deleteAccount,
        body
      );

    }
  );

});