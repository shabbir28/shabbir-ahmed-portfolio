import assert from 'node:assert/strict';
import test from 'node:test';
import { isSending, sendMessage, submissionStatus, validate } from '../src/contact.js';

const draft = { name: ' Test Visitor ', email: 'visitor+demo@example.com', message: ' Hello!\nHow can we work together? ' };

test('requires all fields and checks email addresses', () => {
  assert.deepEqual(validate(draft), {});
  assert.deepEqual(Object.keys(validate({ name: ' ', email: '', message: '\n' })), ['name', 'email', 'message']);
  for (const email of ['a@local', 'a@b..com', 'a b@c.com', 'user@example.com\ncc:me@example.com']) {
    assert.ok(validate({ ...draft, email }).email);
  }
});

test('sends trimmed fields and a reply address to Web3Forms', async t => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://api.web3forms.com/submit');
    assert.equal(options.method, 'POST');
    const body = JSON.parse(options.body);
    assert.ok(body.access_key);
    assert.equal(body.name, draft.name.trim());
    assert.equal(body.message, draft.message.trim());
    assert.equal(body.email, draft.email);
    assert.equal(body.ccemail, undefined);
    return Response.json({ success: true });
  });
  await sendMessage({ ...draft, ccemail: 'other@example.com' });
});

test('an unsuccessful or unconfirmed submission never counts as sent', async t => {
  const responses = [
    Response.json({ success: false }),
    Response.json({ success: true }, { status: 429 }),
    new Response('Bad gateway'),
    Response.json({}),
  ];
  t.mock.method(globalThis, 'fetch', async () => {
    if (!responses.length) throw new TypeError('Offline');
    return responses.shift();
  });
  while (responses.length) await assert.rejects(sendMessage(draft));
  await assert.rejects(sendMessage(draft), /Offline/);
});

test('only the dialog that submitted a message shows its confirmation', () => {
  const pending = submissionStatus('idle', 'submit');
  assert.equal(submissionStatus(pending, 'success'), 'sent');
  assert.equal(submissionStatus('sent', 'close'), 'idle');

  const dismissed = submissionStatus(pending, 'close');
  assert.equal(submissionStatus(dismissed, 'success'), 'idle');
  // Reopening does not reset a pending request or enable another click.
  assert.ok(isSending(dismissed));
  const dismissedAgain = submissionStatus(dismissed, 'close');
  assert.ok(isSending(dismissedAgain));
  assert.equal(submissionStatus(dismissedAgain, 'success'), 'idle');
});

test('late failures still allow editing and retrying the draft', () => {
  const failed = ['submit', 'close', 'failure'].reduce(submissionStatus, 'idle');
  assert.equal(failed, 'error');
  assert.equal(isSending(failed), false);
  assert.equal(submissionStatus(failed, 'edit'), 'idle');
  assert.equal(['submit', 'success'].reduce(submissionStatus, failed), 'sent');
});
