// scripts/test-lab.js
// Automated verification suite for Apex AI Solutions Lab

async function runTests() {
  const baseUrl = 'http://localhost:3000';
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`✓ PASS: ${message}`);
      passed++;
    } else {
      console.error(`✗ FAIL: ${message}`);
      failed++;
    }
  }

  console.log('--- STARTING AI SOLUTIONS LAB TEST SUITE ---\n');

  // Test 1: Lab Hub UI
  try {
    const res = await fetch(`${baseUrl}/lab`);
    assert(res.status === 200, 'GET /lab returns 200 OK');
    const text = await res.text();
    assert(text.includes('AI Solutions Lab') || text.includes('Lab'), 'Hub page contains Lab title');
  } catch (err) {
    assert(false, `GET /lab failed: ${err.message}`);
  }

  // Test 2: Audit Scanner UI
  try {
    const res = await fetch(`${baseUrl}/lab/audit`);
    assert(res.status === 200, 'GET /lab/audit returns 200 OK');
  } catch (err) {
    assert(false, `GET /lab/audit failed: ${err.message}`);
  }

  // Test 3: Demo Dental Report Fetch
  try {
    const res = await fetch(`${baseUrl}/api/lab/audit/report/demo-dental`);
    assert(res.status === 200, 'GET /api/lab/audit/report/demo-dental returns 200');
    const data = await res.json();
    assert(data.success === true, 'Report response success is true');
    assert(data.report && data.report.scorecard.overallScore > 0, `Report score is valid (${data.report?.scorecard?.overallScore}/100)`);
    assert(data.report.verifiedFindings.length > 0, `Has verified findings count: ${data.report?.verifiedFindings?.length}`);
    assert(data.report.hypotheses.length > 0, `Has AI hypotheses count: ${data.report?.hypotheses?.length}`);
  } catch (err) {
    assert(false, `GET /api/lab/audit/report/demo-dental failed: ${err.message}`);
  }

  // Test 4: Demo Analyze POST
  try {
    const res = await fetch(`${baseUrl}/api/lab/audit/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'demo',
        presetId: 'demo-solar',
      }),
    });
    assert(res.status === 200, 'POST /api/lab/audit/analyze (demo mode) returns 200');
    const data = await res.json();
    assert(data.success === true, 'Demo analyze returns success true');
    assert(data.report && data.report.id === 'demo-solar', 'Loaded correct demo solar report');
  } catch (err) {
    assert(false, `POST demo analyze failed: ${err.message}`);
  }

  // Test 5: SSRF Protection - Localhost Loopback Block
  try {
    const res = await fetch(`${baseUrl}/api/lab/audit/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'live',
        url: 'http://127.0.0.1:8080/internal-status',
      }),
    });
    assert(res.status === 422 || res.status === 400, `SSRF Block: 127.0.0.1 rejected with status ${res.status}`);
    const data = await res.json();
    assert(data.error && data.message.includes('private or restricted'), 'SSRF Block details returned properly');
  } catch (err) {
    assert(false, `SSRF test failed: ${err.message}`);
  }

  // Test 6: SSRF Protection - Cloud Metadata IP Block
  try {
    const res = await fetch(`${baseUrl}/api/lab/audit/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'live',
        url: 'http://169.254.169.254/latest/meta-data',
      }),
    });
    assert(res.status === 422 || res.status === 400, `SSRF Block: 169.254.169.254 rejected with status ${res.status}`);
    const data = await res.json();
    assert(data.error && data.message.includes('private or restricted'), 'SSRF Metadata IP blocked properly');
  } catch (err) {
    assert(false, `SSRF metadata test failed: ${err.message}`);
  }

  // Test 7: Consultation Booking
  try {
    const res = await fetch(`${baseUrl}/api/lab/audit/consultation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auditId: 'demo-dental',
        domain: 'brightsmile-dental.example',
        name: 'Apex Automated Test',
        email: 'test@apexcore.io',
        company: 'Apex Quality Assurance',
        primaryRecommendationId: 'rec-receptionist',
        message: 'Requesting custom implementation timeline.',
      }),
    });
    assert(res.status === 201 || res.status === 200, `POST /api/lab/audit/consultation returns ${res.status}`);
    const data = await res.json();
    assert(data.success === true, 'Consultation recorded successfully');
    assert(data.referenceId && data.referenceId.startsWith('REF-'), `Issued valid referenceId: ${data.referenceId}`);
  } catch (err) {
    assert(false, `Consultation test failed: ${err.message}`);
  }

  // Test 8: Admin Authentication & Metrics
  try {
    const unauth = await fetch(`${baseUrl}/api/lab/admin?key=wrong-key`);
    assert(unauth.status === 401, 'Admin with invalid key returns 401 Unauthorized');

    const auth = await fetch(`${baseUrl}/api/lab/admin?key=apex-lab-secret-2026`);
    assert(auth.status === 200, 'Admin with valid key returns 200 OK');
    const data = await auth.json();
    assert(data.success === true, 'Admin reports success true');
    assert(data.metrics.totalAudits >= 4, `Admin tracks total audits: ${data.metrics.totalAudits}`);
    assert(data.consultations.length >= 1, `Admin tracks consultations: ${data.consultations.length}`);
  } catch (err) {
    assert(false, `Admin test failed: ${err.message}`);
  }

  console.log(`\n--- TEST SUMMARY: ${passed} PASSED, ${failed} FAILED ---`);
  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

// Run test suite
runTests();
