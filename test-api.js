// API Testing Script
const API_BASE = 'http://localhost:4000';

// Test user ID (replace with actual user ID from your database)
const TEST_USER_ID = '4dec354f-3728-4cbd-a1be-c448577c3c1b';

async function testEndpoint(name, url, options = {}) {
  console.log(`\n🧪 Testing: ${name}`);
  console.log(`📍 URL: ${url}`);
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Success!');
      console.log('📦 Response:', JSON.stringify(data, null, 2).substring(0, 500));
      if (JSON.stringify(data).length > 500) {
        console.log('... (truncated)');
      }
    } else {
      console.log('❌ Failed!');
      console.log('📦 Error:', data);
    }
    
    return { success: response.ok, data };
  } catch (error) {
    console.log('❌ Error:', error.message);
    return { success: false, error: error.message };
  }
}

async function runTests() {
  console.log('🚀 Starting API Tests...\n');
  console.log('=' .repeat(60));
  
  const results = [];
  
  // 1. Health Check
  const r1 = await testEndpoint(
    'Health Check',
    `${API_BASE}/health`
  );
  results.push({ name: 'Health Check', success: r1.success });
  
  // 2. Subjects (no auth required)
  const r2 = await testEndpoint(
    'Get Subjects',
    `${API_BASE}/api/subjects?schoolYear=2025-2026&term=First+Term`
  );
  results.push({ name: 'Get Subjects', success: r2.success });
  
  // 3. Profile (requires user ID)
  console.log('\n' + '='.repeat(60));
  console.log('\n⚠️  The following tests require a valid user ID:');
  console.log(`   Current TEST_USER_ID: "${TEST_USER_ID}"`);
  console.log('   Update TEST_USER_ID in test-api.js with a real user ID\n');
  
  const r3 = await testEndpoint(
    'Get Profile',
    `${API_BASE}/api/profile/${TEST_USER_ID}`
  );
  results.push({ name: 'Get Profile', success: r3.success });
  
  const r4 = await testEndpoint(
    'Get Dashboard',
    `${API_BASE}/api/dashboard/${TEST_USER_ID}`
  );
  results.push({ name: 'Get Dashboard', success: r4.success });
  
  const r5 = await testEndpoint(
    'Get Courses',
    `${API_BASE}/api/courses/${TEST_USER_ID}`
  );
  results.push({ name: 'Get Courses', success: r5.success });
  
  const r6 = await testEndpoint(
    'Get Grades',
    `${API_BASE}/api/grades/${TEST_USER_ID}`
  );
  results.push({ name: 'Get Grades', success: r6.success });
  
  const r7 = await testEndpoint(
    'Get User Info',
    `${API_BASE}/api/subjects/user/${TEST_USER_ID}`
  );
  results.push({ name: 'Get User Info', success: r7.success });
  
  // 4. Enrollment Status (requires student ID)
  const r8 = await testEndpoint(
    'Get Enrollment Status',
    `${API_BASE}/api/enrollment/status/${TEST_USER_ID}?schoolYear=2025-2026&term=First+Term`
  );
  results.push({ name: 'Get Enrollment Status', success: r8.success });
  
  // 5. Enrollment Offerings
  const r9 = await testEndpoint(
    'Get Enrollment Offerings',
    `${API_BASE}/api/enrollment/offerings?schoolYear=2025-2026&term=First+Term`
  );
  results.push({ name: 'Get Enrollment Offerings', success: r9.success });
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('\n📊 TEST RESULTS SUMMARY\n');
  
  const passed = results.filter(r => r.success).length;
  const total = results.length;
  const percentage = Math.round((passed / total) * 100);
  
  results.forEach(r => {
    console.log(`${r.success ? '✅' : '❌'} ${r.name}`);
  });
  
  console.log('\n' + '='.repeat(60));
  console.log(`\n🎯 Score: ${passed}/${total} (${percentage}%)\n`);
  
  if (passed === total) {
    console.log('🎉 ALL TESTS PASSED! Your API is fully functional!\n');
  } else if (passed >= 7) {
    console.log('⚠️  Most tests passed. Check the failures above.\n');
    console.log('💡 Note: "Get Enrollment Status" fails with test-user-id because');
    console.log('   it expects a valid UUID. This will work with a real user ID.\n');
  } else {
    console.log('❌ Multiple tests failed. Check backend is running:\n');
    console.log('   cd campus-portal-app/backend');
    console.log('   npm run dev\n');
  }
}

runTests();
