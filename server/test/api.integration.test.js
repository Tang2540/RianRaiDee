const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.closeAllConnections();
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test('registration rejects invalid input with field errors', async () => {
  const response = await fetch(`${baseUrl}/auth/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', connection: 'close' },
    body: JSON.stringify({ email: 'not-an-email', password: 'short' })
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.ok(body.errors.some((error) => error.field === 'displayName'));
  assert.ok(body.errors.some((error) => error.field === 'email'));
  assert.ok(body.errors.some((error) => error.field === 'password'));
});

test('review creation requires an authenticated session', async () => {
  const response = await fetch(`${baseUrl}/api/review/1`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', connection: 'close' },
    body: JSON.stringify({})
  });
  const body = await response.json();

  assert.equal(response.status, 401);
  assert.equal(body.message, 'Authentication required');
});

test('profile updates require an authenticated session', async () => {
  const response = await fetch(`${baseUrl}/api/profile/changeName`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', connection: 'close' },
    body: JSON.stringify({ displayName: 'New Name' })
  });
  const body = await response.json();

  assert.equal(response.status, 401);
  assert.equal(body.message, 'Authentication required');
});

test('current-user endpoint requires an authenticated session', async () => {
  const response = await fetch(`${baseUrl}/api/profile/me`, {
    headers: { connection: 'close' }
  });
  const body = await response.json();

  assert.equal(response.status, 401);
  assert.equal(body.message, 'Authentication required');
});
