import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const booking = homeSource();
const calculator = readFileSync(new URL('../quote/index.html', import.meta.url), 'utf8');

test('live quote marks outside-metro car delivery in calculator and checkout, in both languages', () => {
  for (const source of [booking, calculator]) {
    assert.match(source, /outsideBangkokMetro === true/);
    assert.match(source, /ขาส่งนอกพื้นที่กรุงเทพฯและปริมณฑลใช้รถยนต์/);
    assert.match(source, /Outbound deliveries outside Bangkok and its metropolitan area use a car/);
  }
  assert.match(booking, /Delivery: \$\{outbound\} · Return: \$\{inbound\}/);
  assert.match(booking, /ส่ง: \$\{outbound\} · รับคืน: \$\{inbound\}/);
  assert.match(calculator, /quote.returnServiceType !== quote.serviceType/);
  assert.match(calculator, /r\[3\] === 'delivery' && quote && quote\.outsideBangkokMetro === true/);
  assert.match(booking, /outsideMetroDeliveryNote\(quote, en\)/);
});
