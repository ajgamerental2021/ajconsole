import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test('VIP member PII is not embedded in the public booking page', () => {
  assert.doesNotMatch(html, /0905145645|0952509905|ตรีทิพย์ โรจน์ประเสริฐกุล|พฤทธิ เกษร/);
  assert.doesNotMatch(html, /const VIP_CUSTOMERS/);
});

test('Admin can load, add, edit, delete, and save VIP members server-side', () => {
  assert.match(html, /\/api\/admin\/vip-customers/);
  assert.match(html, /id="addVipCustomer"/);
  assert.match(html, /id="saveVipCustomers"/);
  assert.match(html, /data-vip-remove/);
  assert.match(html, /function readVipCustomersFromAdmin/);
});

test('VIP phone entry allows international numbers and validates length before saving', () => {
  assert.match(html, /data-vip-field="phone" type="tel" inputmode="tel" maxlength="32"/);
  assert.match(html, /เบอร์ไทยหรือเบอร์ต่างประเทศ 7–15 หลัก/);
  assert.match(html, /Every member needs a name and a valid Thai or international phone number/);
  assert.doesNotMatch(html, /data-vip-field="phone"[^>]*maxlength="10"/);
});

test('VIP drafts survive admin redraws and no-identity deposits stay per member', () => {
  assert.match(html, /if\(vipDraftDirty && byId\("adminVip"\)\?\.querySelector\("\[data-vip-row\]"\)\) state\.vipCustomers\.items = readVipCustomersFromAdmin\(\)/);
  assert.match(html, /if\(!vipDraftDirty\) state\.vipCustomers\.items =/);
  assert.match(html, /data-vip-noid-base="15000"/);
  assert.match(html, /data-vip-noid-base="10000"/);
  assert.match(html, /depositByBase, noIdentityDepositByBase, deviceRates/);
  assert.match(html, /vipNoIdentityDeposit = state\.calc\.noContract/);
});

test('VIP rules support all or selected deposit devices and per-device rental rates', () => {
  assert.match(html, /data-vip-field="depositAllDevices"/);
  assert.match(html, /data-vip-deposit-device/);
  assert.match(html, /data-vip-rate-daily/);
  assert.match(html, /data-vip-rate-weekly/);
  assert.match(html, /data-vip-rate-all/);
  assert.match(html, /vip\?\.deviceRates\?\.\["\*"\]/);
  assert.match(html, /vip\.depositAllDevices \|\| vip\.depositDeviceIds\.includes\(deviceId\)/);
});

test('normal visits start at Before rent while direct rental links keep their context', () => {
  assert.match(html, /state\.beforeRentActive = lineConnectReturn \|\| lineProofReturned \|\| lineSelectionRestored \? false : !hasRentalContext\(\)/);
  assert.doesNotMatch(html, /body\.unified-flow-demo #beforeRentBack/);
  assert.match(html, /body\.unified-flow-demo \.demo-banner\{display:none!important\}/);
});

test('VIP members show a LINE Unique ID the Bot filled from the sheets, and look one up while typing', () => {
  assert.match(html, /function vipLineMatchHintHtml\(match\)/);
  assert.match(html, /ใส่อัตโนมัติจาก\$\{source\} \(\$\{by\}\)/);
  assert.match(html, /Filled automatically from \$\{source\} \(\$\{by\}\)/);
  assert.match(html, /\/api\/admin\/vip-customers\/line-lookup/);
  assert.match(html, /if\(event\.target\.matches\('\[data-vip-field="name"\],\[data-vip-field="phone"\]'\)\)\{\n        void lookupVipLineForRow/);
  // A value already in the field is never replaced.
  assert.match(html, /if\(!lineInput \|\| lineInput\.value\.trim\(\)\) return;/);
});
