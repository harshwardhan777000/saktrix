// Simple syntax test for all our backend files
import fs from 'fs';

console.log('Testing syntax for all backend files...\n');

// Test server.js
try {
  await import('./server.js');
  console.log('✓ server.js - Syntax OK');
} catch (error) {
  console.log('✗ server.js - Syntax Error:', error.message);
}

// Test config files
try {
  await import('./config/db.js');
  console.log('✓ config/db.js - Syntax OK');
} catch (error) {
  console.log('✗ config/db.js - Syntax Error:', error.message);
}

// Test model files
try {
  await import('./models/Contact.js');
  console.log('✓ models/Contact.js - Syntax OK');
} catch (error) {
  console.log('✗ models/Contact.js - Syntax Error:', error.message);
}

try {
  await import('./models/Service.js');
  console.log('✓ models/Service.js - Syntax OK');
} catch (error) {
  console.log('✗ models/Service.js - Syntax Error:', error.message);
}

try {
  await import('./models/Portfolio.js');
  console.log('✓ models/Portfolio.js - Syntax OK');
} catch (error) {
  console.log('✗ models/Portfolio.js - Syntax Error:', error.message);
}

// Test controller files
try {
  await import('./controllers/contactController.js');
  console.log('✓ controllers/contactController.js - Syntax OK');
} catch (error) {
  console.log('✗ controllers/contactController.js - Syntax Error:', error.message);
}

try {
  await import('./controllers/serviceController.js');
  console.log('✓ controllers/serviceController.js - Syntax OK');
} catch (error) {
  console.log('✗ controllers/serviceController.js - Syntax Error:', error.message);
}

try {
  await import('./controllers/portfolioController.js');
  console.log('✓ controllers/portfolioController.js - Syntax OK');
} catch (error) {
  console.log('✗ controllers/portfolioController.js - Syntax Error:', error.message);
}

// Test route files
try {
  await import('./routes/contactRoutes.js');
  console.log('✓ routes/contactRoutes.js - Syntax OK');
} catch (error) {
  console.log('✗ routes/contactRoutes.js - Syntax Error:', error.message);
}

try {
  await import('./routes/serviceRoutes.js');
  console.log('✓ routes/serviceRoutes.js - Syntax OK');
} catch (error) {
  console.log('✗ routes/serviceRoutes.js - Syntax Error:', error.message);
}

try {
  await import('./routes/portfolioRoutes.js');
  console.log('✓ routes/portfolioRoutes.js - Syntax OK');
} catch (error) {
  console.log('✗ routes/portfolioRoutes.js - Syntax Error:', error.message);
}

console.log('\nSyntax test completed.');