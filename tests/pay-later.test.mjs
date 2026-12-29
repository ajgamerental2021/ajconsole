import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test('the order page no longer explains the Delivery App, in either language', () => {
  assert.doesNotMatch(html, /หลังยืนยันยอดชำระ Delivery App จะย้ายรายการจาก Console Pending/);
  assert.doesNotMatch(html, /After payment is confirmed, Delivery App creates the Booking from Console Pending/);
});

test('no extra button: the pay-later email goes out after step 3 is confirmed', () => {
  assert.doesNotMatch(html, /id="demoPayLater"/);
  assert.doesNotMatch(html, /ชำระภายหลัง — ส่งลิงก์ชำระเงินทางอีเมล/);
  assert.doesNotMatch(html, /Pay later — email me a payment link/);
  const fn = html.slice(html.indexOf('function maybeSendPayLaterEmail()'), html.indexOf('const payResume = {'));
  assert.match(fn, /demoDelivery\.status !== "ready"/, 'waits for the live delivery price');
  assert.match(fn, /Promise\.resolve\(consolePendingWrites\)/, 'after the row with the final figures');
  assert.match(fn, /\/api\/rentals\/pay-later/);
  assert.doesNotMatch(fn, /ensureBookingHold|ensureBeamPaymentLink/);
  assert.match(html, /scrollToDemoOrderTop\(\);\n\s*maybeSendPayLaterEmail\(\);/);
  assert.match(html, /void queueConsolePendingUpsert\(\)\.catch\(error => console\.warn\("Console Pending update deferred until payment", error\)\);\n\s*maybeSendPayLaterEmail\(\);/);
});

test('under the pay button: the email comes in 15 minutes, or has been sent (TH/EN)', () => {
  assert.match(html, /\$\{demoPayLaterNoteHtml\(\)\}/);
  assert.match(html, /หากยังไม่สะดวกชำระตอนนี้ ร้านจะส่งอีเมลพร้อมรายละเอียดและลิงก์ชำระเงินให้ภายใน 15 นาที/);
  assert.match(html, /Not ready to pay now\? AJ will email you the details and a payment link within 15 minutes/);
  assert.match(html, /result\.scheduled \|\| result\.sent/);
  assert.match(html, /สามารถชำระเงินภายหลังได้ ทางร้านส่งอีเมลพร้อมรายละเอียดและลิงก์ชำระเงินให้แล้ว/);
  assert.match(html, /You can also pay later\. AJ has emailed the details and a payment link/);
});

test('opening the payment link checks the queue at once and says so in a pop-up', () => {
  // A direct Beam link skips this look: launchPayResume checks the authoritative queue itself (d3e5336).
  assert.match(html, /const queueReady = wantsBeam && startCheckout \? true : await checkPayResumeQueue\(startCheckout\);/);
  const check = html.slice(html.indexOf('async function checkPayResumeQueue('), html.indexOf('function payResumeContext('));
  assert.match(check, /evaluateAvailability\(ctx\)/);
  assert.match(check, /if\(popup\) showPayResumeQueuePopup\(message\)/);
  assert.match(html, /คิวเครื่องไม่ว่าง รบกวนติดต่อร้านทางแชทครับ/);
  assert.match(html, /These devices are no longer available for your dates\. Please contact the shop via chat\./);
  assert.match(html, /showPayResumeQueuePopup\(error\.message\)/);
  assert.match(html, /id="payResumePay" type="button" \$\{payResume\.queueBlocked \? "disabled" : ""\}/);
});

test('LINE reservation action checks a fresh queue before automatically opening Beam', () => {
  const open = html.slice(html.indexOf('function openPayResume('), html.indexOf('function showPayResumeQueuePopup('));
  assert.match(open, /let startCheckout = autoCheckout;/);
  assert.match(open, /if\(startCheckout && queueReady && !payResume\.queueBlocked\)/);
  assert.doesNotMatch(open, /payResume\.method = "cash"/, 'preserve the method selected for this rental');
  assert.match(open, /await launchPayResume\(\{requireAuthoritativeQueue:wantsBeam\}\)/);
  assert.match(html, /autoCheckout:\["selected", "reservation"\]\.includes\(payParams\.get\("checkout"\)\)/);
  assert.match(html, /focusPayment:payParams\.get\("focus"\) === "payment"/);
  assert.match(html, /id="payResumePayment"/);
  assert.match(html, /const snapshot = await fetchAvailability\(requireFresh\)/);
  assert.match(html, /!snapshot\?\.fresh/);
  const launch = html.slice(html.indexOf('async function launchPayResume('), html.indexOf('async function notifyDemoLine()'));
  assert.match(launch, /const verifiedQueue = await fetchAvailability\(true\)/);
  assert.match(launch, /\(requireAuthoritativeQueue && state\.availability\.source !== "bot"\)\) throw new Error\("queue_check_failed"\)/);
  assert.match(launch, /if\(!verifiedQueue\?\.fresh/);
  assert.match(launch, /const gate = evaluateAvailability\(ctx\)/);
  assert.ok(launch.indexOf('await ensureBookingHold') < launch.indexOf('/api/rentals/payment-page/link'));
});

test('the payment page opens from the email link and pays through the server', () => {
  assert.match(html, /payParams\.has\("pay"\)/);
  assert.match(html, /if\(payLink\) openPayResume\(payLink\.code, payLink\.token, \{\s*autoCheckout:/);
  assert.match(html, /\/api\/rentals\/payment-page`/);
  const launch = html.slice(html.indexOf('async function launchPayResume('), html.indexOf('async function notifyDemoLine()'));
  assert.match(launch, /await ensureBookingHold\(r\.rentalCode, ctx, \{requireAuthoritativeQueue\}\)/);
  assert.match(launch, /\/api\/rentals\/payment-page\/link/);
  assert.match(launch, /body:JSON\.stringify\(\{token:payResume\.token, method:payResume\.method\}\)/);
  assert.doesNotMatch(launch, /amount:/, 'the page never names the amount');
  assert.match(html, /body\.pay-resume-open main > section:not\(#payResumeSection\)\{display:none!important\}/);
  // No My rental before it is paid.
  const page = html.slice(html.indexOf('function payResumeHtml()'), html.indexOf('function renderPayResume()'));
  assert.doesNotMatch(page, /myRental|คิวเช่าของฉัน|My rental/);
});

test('the queue check takes the rental it is asked about', () => {
  assert.match(html, /function evaluateAvailability\(ctx = calcRentalContext\(\)\)/);
  assert.match(html, /async function ensureBookingHold\(rentalCode, ctx = calcRentalContext\(\), \{requireAuthoritativeQueue = false\} = \{\}\)/);
  assert.match(html, /consoleId: String\(c\.id \|\| ""\),/);
});

test('the payment page lists the device\'s own lines, as the booking page does', () => {
  const page = html.slice(html.indexOf('function payResumeHtml()'), html.indexOf('function renderPayResume()'));
  assert.match(page, /\.\.\.consoleDetails\(item, en \? "en" : "th"\),/);
});

test('the unpaid email page edits the same rental through the original step controls', () => {
  assert.match(html, /data-pay-resume-edit="\$\{esc\(kind\)\}"/);
  assert.match(html, /openDemoEditModal\(section === "customer" \? 2 : 1\)/);
  assert.match(html, /openCalendar\("start", \{fromOrder:true\}\)/);
  assert.match(html, /if\(payResume\.active\) await savePayResumeEditModal\(\)/);
  assert.match(html, /payResume\.active && payResume\.code\) return payResume\.code/);
  const save = html.slice(html.indexOf('async function savePayResumeChanges('), html.indexOf('async function savePayResumeEditModal('));
  assert.match(save, /await fetchAvailability\(true\)/);
  assert.match(save, /!verifiedQueue\?\.fresh/);
  assert.match(save, /await ensureBookingHold\(payResume\.code, calcRentalContext\(\)\)/);
  assert.match(save, /await fetchDemoDeliveryQuote\(\)/);
  assert.match(save, /\/api\/rentals\/payment-page\/update/);
  assert.match(save, /rentalSheetPayload\(summary, payResume\.code/);
  assert.match(html, /if\(savePayResumeDates\) void savePayResumeChanges\("dates"\)/);
  assert.match(html, /payResumeSaveSuccess:"บันทึกการแก้ไขและอัปเดตให้ร้านแล้ว"/);
  assert.match(html, /payResumeSaveSuccess:"Changes saved and updated for AJ"/);
});

test('no floating "เช็คคิว & คำนวณค่าเช่า" button', () => {
  assert.doesNotMatch(html, /id="floatCalc"/);
  assert.doesNotMatch(html, /\.float-calc/);
});

test('payment resume times out and sends English Wise to manual transfer, not Beam', () => {
  assert.match(html, /bookingFetch\(`\$\{CONFIG\.apiBase\}\/api\/rentals\/payment-page`, \{[\s\S]*?\}, 15000\)\.then/);
  assert.match(html, /inputName:"payResumeChoice", allowWise:en && !!r\.plan\?\.methods\?\.wise/);
  const launch = html.slice(html.indexOf('async function launchPayResume('), html.indexOf('async function notifyDemoLine()'));
  assert.ok(launch.indexOf('if(payResume.method === "wise")') > 0 && launch.indexOf('if(payResume.method === "wise")') < launch.indexOf('/api/rentals/payment-page/link'));
  assert.match(launch, /\/api\/rentals\/payment-page\/wise/);
  assert.match(launch, /wiseTransferHtml\(\{upfront:result\.amount\}, r\.rentalCode\)/);
});

test('same-day rentals close at 18:00, from one setting, in both languages', () => {
  assert.match(html, /const RENTAL_CUTOFF_DEFAULT = "18:00";/);
  assert.match(html, /\/api\/site-content\/booking-settings/);
  assert.match(html, /\/api\/admin\/site-content\/booking-settings/);
  assert.match(html, /body:JSON\.stringify\(\{content:\{rentalCutoffTime:value\}\}\)/);
  assert.match(html, /id="adminQueue">\$\{adminRentalCutoffHtml\(\)\}/);
  assert.match(html, /void loadBookingSettings\(\);/);
  assert.match(html, /current\.hour \* 60 \+ current\.minute >= rentalCutoffMinutes\(\)/);
  assert.doesNotMatch(html, />= 20 \* 60/);
  assert.match(html, /cutoffStartNotice:"หลัง \{time\} น\. เริ่มเช่าได้วันถัดไป"/);
  assert.match(html, /cutoffStartNotice:"After \{time\}, choose tomorrow or later\."/);
  assert.doesNotMatch(html, /tr\("cutoffStartNotice"\)(?!\.replace)/);
});
