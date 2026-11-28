
# Official Playwright image with pre-installed browsers and dependencies
FROM mcr.microsoft.com/playwright:v1.65.0

# Set working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Copy project source code
COPY . .

# Create directories for test results and logs
RUN mkdir -p allure-results test-results logs

# Execute all Playwright tests
CMD ["npx", "playwright", "test"]