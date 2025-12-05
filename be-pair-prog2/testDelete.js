// testDelete.js - Test script for DELETE endpoint
const http = require('http');

const BASE_URL = 'http://localhost:4000';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = body ? JSON.parse(body) : {};
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: parsed,
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body,
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test DELETE endpoint
async function testDeleteEndpoint() {
  console.log('🧪 Testing DELETE /tours/:tourId endpoint\n');
  console.log('='.repeat(50));

  try {
    // Step 1: Create a tour first so we have something to delete
    console.log('\n📝 Step 1: Creating a tour to delete...');
    const createResponse = await makeRequest('POST', '/tours', {
      name: 'Test Tour for Deletion',
      info: 'This tour will be deleted in the test',
      image: 'https://www.course-api.com/images/tours/tour-1.jpeg',
      price: '1,995',
    });

    if (createResponse.statusCode !== 201) {
      console.error('❌ Failed to create tour:', createResponse.body);
      return;
    }

    const createdTour = createResponse.body;
    const tourId = createdTour.id;
    console.log('✅ Tour created successfully!');
    console.log('   Tour ID:', tourId);
    console.log('   Tour Name:', createdTour.name);

    // Step 2: Verify the tour exists
    console.log('\n🔍 Step 2: Verifying tour exists...');
    const getResponse = await makeRequest('GET', `/tours/${tourId}`);
    if (getResponse.statusCode === 200) {
      console.log('✅ Tour found:', getResponse.body.name);
    } else {
      console.error('❌ Tour not found!');
      return;
    }

    // Step 3: Delete the tour
    console.log('\n🗑️  Step 3: Deleting the tour...');
    console.log(`   DELETE ${BASE_URL}/tours/${tourId}`);
    const deleteResponse = await makeRequest('DELETE', `/tours/${tourId}`);

    console.log('\n📊 DELETE Response:');
    console.log('   Status Code:', deleteResponse.statusCode);
    console.log('   Response Body:', JSON.stringify(deleteResponse.body, null, 2));

    if (deleteResponse.statusCode === 200) {
      console.log('\n✅ SUCCESS! Tour deleted successfully!');
      console.log('   Message:', deleteResponse.body.message);
    } else {
      console.log('\n❌ FAILED! Unexpected status code:', deleteResponse.statusCode);
    }

    // Step 4: Verify the tour is actually deleted
    console.log('\n🔍 Step 4: Verifying tour is deleted...');
    const verifyResponse = await makeRequest('GET', `/tours/${tourId}`);
    if (verifyResponse.statusCode === 404) {
      console.log('✅ Confirmed: Tour no longer exists (404 Not Found)');
      console.log('   Message:', verifyResponse.body.message);
    } else {
      console.log('⚠️  Warning: Tour still exists!');
      console.log('   Response:', verifyResponse.body);
    }

    // Step 5: Test deleting a non-existent tour
    console.log('\n🧪 Step 5: Testing DELETE on non-existent tour...');
    const deleteNonExistent = await makeRequest('DELETE', '/tours/99999');
    console.log('   Status Code:', deleteNonExistent.statusCode);
    console.log('   Response Body:', JSON.stringify(deleteNonExistent.body, null, 2));
    
    if (deleteNonExistent.statusCode === 404) {
      console.log('✅ Correctly returned 404 for non-existent tour');
    } else {
      console.log('⚠️  Expected 404, got:', deleteNonExistent.statusCode);
    }

    console.log('\n' + '='.repeat(50));
    console.log('✨ All DELETE endpoint tests completed!');

  } catch (error) {
    console.error('\n❌ Error during testing:', error.message);
    console.error('\n💡 Make sure the server is running:');
    console.error('   Run: npm run dev');
  }
}

// Run the test
testDeleteEndpoint();

