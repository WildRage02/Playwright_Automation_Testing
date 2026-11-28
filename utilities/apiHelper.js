
import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

// Initialize JSON Schema validator.
const ajv = new Ajv({
  allErrors: true,
  strict: false
});

// Store response execution times.
const responseTimings = new WeakMap();

/**
 * Sends HTTP requests using Playwright APIRequestContext.
 * Supports GET, POST, PUT, PATCH and DELETE.
 * Measures the time taken to receive each response.
 */
export async function sendApiRequest(
  request,
  method,
  url,
  options = {}
) {
  const normalizedMethod = method.toLowerCase();

  const supportedMethods = [
    'get',
    'post',
    'put',
    'patch',
    'delete'
  ];

  if (!supportedMethods.includes(normalizedMethod)) {
    throw new Error(`Unsupported API method: ${method}`);
  }

  const startTime = Date.now();

  const response = await request[normalizedMethod](
    url,
    options
  );

  const responseTime = Date.now() - startTime;

  responseTimings.set(response, responseTime);

  return response;
}

/**
 * Reads and attaches API response to Playwright and Allure reports.
 */
export async function attachApiResponse(
  response,
  attachmentName
) {
  let responseBody;

  try {
    responseBody = await response.json();
  } catch {
    responseBody = await response.text();
  }

  const formattedBody =
    typeof responseBody === 'string'
      ? responseBody
      : JSON.stringify(responseBody, null, 2);

  await test.info().attach(attachmentName, {
    body: Buffer.from(formattedBody),
    contentType:
      typeof responseBody === 'string'
        ? 'text/plain'
        : 'application/json'
  });

  return responseBody;
}

/**
 * Validates API response against a JSON Schema.
 */
export function validateJsonSchema(
  responseBody,
  schema
) {
  const validate = ajv.compile(schema);

  const isValid = validate(responseBody);

  if (!isValid) {
    const errors = ajv.errorsText(
      validate.errors,
      {
        separator: '\n'
      }
    );

    throw new Error(
      `JSON Schema Validation Failed:\n${errors}`
    );
  }

  expect(isValid).toBe(true);
}

/**
 * Validates common API response headers.
 * All endpoints in this framework are expected to return JSON.
 */
export function validateResponseHeaders(response) {
  const headers = response.headers();

  expect(headers['content-type'])
    .toBeDefined();

  expect(headers['content-type'])
    .toMatch(/application\/(?:[\w.-]+\+)?json/i);
}

/**
 * Validates API response execution time.
 */
export function validateResponseTime(
  response,
  limitMs
) {
  const responseTime = responseTimings.get(response);

  expect(responseTime)
    .toBeDefined();

  console.log(
    `API Response Time: ${responseTime} ms`
  );

  expect(responseTime)
    .toBeLessThan(limitMs);

  return responseTime;
}

/**
 * Creates unique user details for independent API tests.
 */
export function createUniqueUser(
  userData,
  suffix = Date.now()
) {
  return {
    fullname: userData.fullname,
    email: `${userData.emailPrefix}.${suffix}@example.com`,
    username: `${userData.usernamePrefix}_${suffix}`,
    password: userData.password
  };
}

/**
 * Extracts authentication token from API response.
 */
export function extractAccessToken(responseBody) {
  return (
    responseBody?.accessToken ??
    responseBody?.token ??
    responseBody?.data?.accessToken ??
    responseBody?.data?.token ??
    responseBody?.data?.user?.accessToken ??
    null
  );
}