import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const base = process.argv[2] ?? 'http://localhost:8080/api';
const expectedMode = process.argv[3] ?? 'local-fallback';
const tag = randomUUID().slice(0, 8);

async function request(path, status, { method = 'GET', body } = {}) {
  const response = await fetch(base + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000)
  });
  const data = await response.json();
  assert.equal(response.status, status, `${method} ${path}: ${JSON.stringify(data)}`);
  return data;
}

const learner = { name: `Aluno fictício ${tag}`, email: `aluno-${tag}@example.com`, age: 56, city: 'Aracaju' };
const teacher = { name: `Instrutor fictício ${tag}`, email: `instrutor-${tag}@example.com`, age: 61, city: 'Aracaju' };
await request('/users', 400, { method: 'POST', body: { ...learner, age: 49 } });
const a = await request('/users', 201, { method: 'POST', body: learner });
const b = await request('/users', 201, { method: 'POST', body: teacher });
await request('/users', 400, { method: 'POST', body: learner });
assert.equal((await request(`/users/${a.id}`, 200)).email, learner.email);

const skill = { name: 'Bordado', type: 'TEACH', memberId: b.id };
await request('/skills', 400, { method: 'POST', body: { ...skill, memberId: 2147483647 } });
const offered = await request('/skills', 201, { method: 'POST', body: skill });
await request('/skills', 201, { method: 'POST', body: { ...skill, type: 'LEARN', memberId: a.id } });
assert.ok((await request('/skills?type=TEACH', 200)).some(item => item.id === offered.id && item.memberId === b.id));

const exchange = { requesterId: a.id, receiverId: b.id, subject: 'Aprender bordado' };
await request('/exchanges', 400, { method: 'POST', body: { ...exchange, receiverId: a.id } });
const created = await request('/exchanges', 201, { method: 'POST', body: exchange });
assert.equal(created.status, 'PENDING');
await request(`/exchanges/${created.id}/status`, 200, { method: 'PATCH', body: { status: 'ACCEPTED' } });
assert.ok((await request(`/exchanges?memberId=${a.id}`, 200)).some(item => item.id === created.id && item.status === 'ACCEPTED'));

const ai = await request(`/ai/recommendations/${a.id}`, 200, { method: 'POST' });
assert.equal(ai.mode, expectedMode);
assert.ok(ai.recommendation?.trim());
if (expectedMode === 'local-fallback') {
  assert.ok(ai.candidates.some(candidate => candidate.includes(teacher.name)));
} else {
  assert.ok(!ai.recommendation.startsWith('Não foi possível obter'));
}
console.log(`OK: perfis, validações, habilidades, trocas e recomendação (${ai.mode}). Perfis criados: ${a.id} e ${b.id}.`);
