## PLANNED, not built: a separate return place on the booking page and calculator

29/12/2026 (Claude): the game picker opened from a LINE card (`game_index.html?api=bot&t=…`): the Bot signs the token and looks the rental up in every store (Bot `src/services/game-selection-links.js`, Delivery App `game-selection/current`). The page asks again when a server does not answer and shows `showGameLinkNotice` (TH/EN) instead of a toast; `gamePickerVersion` 20261229-1.

29/12/2026 (Claude): "receive it today instead" card (Delivery App `services/receiveToday.ts`, Bot `src/services/receive-today.js`, postback `aj_today:`): a rental starting tomorrow may move to today; dates, time and amount can change on that day. Nothing on the website changes.

29/12/2026 (Claude): LINE card pay buttons open `?pay=…&checkout=selected`; the Bot counts every device before it makes a checkout. A rental with `serverQueue` skips the page's own queue check; `queue_full` opens `showPayResumeQueuePopup` ("คิวเครื่องไม่ว่าง รบกวนติดต่อร้านทางแชทครับ").

29/12/2026 (Claude): Rental Terms version 2026-12-29 (Bot `rental-terms-default.js`) adds "Game Save Retention"; the FAQ has the same rule as `GAME_SAVE_FAQ` in `assets/home/core.js`, right after "Can I update my game list?". Change both together.

29/12/2026 (Claude): full recheck. English pages: tab titles, game ID page titles/notes and day counts read in English (`localizeGameText`, `dayCountEn`); rebuild the Switch page with `scripts/build-switch-id-page.mjs` after changing the PS5 one

28/12/2026 (Claude): separate return place is on the website: a tick and a second place box in the booking page, the payment page edit and `/quote/`. Names: `returnMaps`, `returnAddress`, `deliveryQuote.outboundAmount/returnAmount`; `costs` keeps one delivery line; without the tick nothing changes. Tests: `tests/separate-return-place.test.mjs`. Needs Bot 3e192f1 and Delivery App 82bc364 or later. Plan: Bot repo, `docs/SEPARATE-RETURN-PLACE-PLAN.md` (change after booking is part 4: built in the Delivery App, switched off; details in its CHANGELOG). 29/12/2026: with the tick on, the fee box sits under the return place and the note reads "Delivery/return note"; one note then goes to both drivers (Delivery App CHANGELOG).

## Rentals AJ arranged: several devices, a return place, a fare each way

28/12/2026: the payment page reads `shopArranged`, `deviceNames`, `returnPlace` and `deliveryQuote.outboundAmount/returnAmount` from the Bot, shows them, and hides the edit buttons (changes go through AJ). Made in the Delivery App's Console Pending; details in its CHANGELOG.

Same day: the LINE card with the amounts has a new layout and a QR PromptPay button (Bot `booking-card-layout.js`, `shopPayQr`); the reservation follows the number of devices (Delivery App). Nothing changed on the website.

## Extra controllers per model (Admin), and the add-more-games card

27/12/2026: Admin tab "อุปกรณ์เสริม · Bundle" sets PS5, PS5 Pro, Switch 2 and Switch 1; the numbers live in the Delivery App (Bot `/api/admin/controller-stock`). Until the owner saves them, stock is shared as before. The card for lists under 10 games is in the Delivery App (`services/moreGamesCard.ts`).

## Set 1: free alternatives, book again, overdue returns; 15:00 return follow-up

Set 1 live (25/12/2026) except the waitlist (tell me when it is free), not started. Real LINE sends of the 15:00 card not yet confirmed by the owner.

## Bot: its own cards go to WhatsApp as the LINE card

Both sides of the WhatsApp cards are on main, still switched OFF (25/12/2026). Waiting for aj_rental_status to be Approved as Utility, then Render values, credits and one test message.

## WhatsApp: queued game account card, and which template to use

WhatsApp still switched OFF (25/12/2026), waiting for aj_rental_status to be Approved as Utility; then the Render values, credits and one test message. Bot branch fc7a704 not on main.

## WhatsApp: the LINE cards through the shop's own Gupshup account

WhatsApp cards deployed in the DA, switched OFF (25/12/2026): no real WhatsApp sent yet. Waiting for the owner: template IDs and the Gupshup sign-in in Render, credits, one test message; Bot branch to main.

## Verify again button (identity check over a year old)

Verify-again wording and button live (24/12/2026). Checked in a local browser against a stub bot, TH and EN; not yet used by a real renter.

## Trip ETA: no swing on long runs (Bangkok→Pattaya)

Live. Existing open trips pick it up on next refresh.

## Full add-on: date it is free again (TH/EN)

Live; endpoint verified live (24–27/12: joy full, free from 28/12).

## Website: full add-on greyed with red 'คิวเต็ม' tag

Pushed. Stock calendar PS5-5 question (Inventory formula holds until 24/12) set aside per owner.

## Review and event carousels

- The home page advances both review rows one card every five seconds, reverses at each end, and pauses while visitors interact or opt out. Reduced motion keeps the rows manual.
- Admin → Reviews has one switch for both rows. It defaults to on for older catalogues and is stored as `socialProof.autoplay` in the existing local and Gist flows. A save reports whether Gist synced. The daily review sync preserves the field.
- Chrome fixture checks covered both directions and pausing for the Thai mobile and English desktop layouts, both admin switch states, a fresh visit, manual arrows, and reduced motion. No live Gist data was written during testing.

## Bookings: why a booking's LINE account cannot receive cards (718)

Live. Production reason for 718 unknown until owner refreshes. Fix path: 'ผูก LINE' link sent in the LINE chat. Note: dark theme commits by another agent landed in DA (theme/controls).

## Bookings: LINE link status in words (booking 718)

Pushed (frontend-only). Production data for 718 not inspected (no admin access); unlink button presence implies linked.

## Beam mark in the admin dark preview

- The footer uses a white backing behind the original Beam mark in the dark preview. Light mode uses the same artwork and dimensions as before. Checked both appearances on Thai mobile and English desktop with fixtures.

## Dark preview contrast in the booking site

- The admin preview now uses readable colors for the menu panel titles, device names, included-games badges, no-ID deposit lists, locked booking steps and device selects. The contrast rules apply only in the dark theme.
- Tested the populated preview in Thai and English at 390 and 1280 pixels. The affected text measured at least 7:1 and axe-core found no contrast issues in those elements. The public booking site still loads light.

## Website theme is an admin-only preview

- Only the home page at `/?admin=1` with a verified admin session can apply dark mode. The menu provides one light/dark switch and remembers the choice per device. The public site and Delivery App remain light during this preview.
- At `/?admin=1`, open Admin and choose Settings to allow the preview. The menu links to the setting while it is off. The authenticated Bot API saves the setting under `website-admin-theme`. The shop can disable it there and `BOOKING_DARK_THEME_ENABLED=false` also overrides it if set in Render. Public booking features always report `darkTheme:false` to protect older public tabs.
- Verified the permission switch, per-device preference, sign-in and exact URL restriction, server-off fallback, Thai mobile and English desktop using fixtures. Publishing the changes leaves the server setting off for the owner to turn on.

## Dark appearance preview — 21/12/2026

- The website starts in light and the Thai/English top menu shows Light, Dark and System for a verified admin session. While the server flag is off, the controls remain visible as disabled with a Thai or English status. The device preference is local. `BOOKING_DARK_THEME_ENABLED` defaults to false. The pages fall back to light on an unavailable flag and apply an off response at once. Open pages check the flag every ten seconds and recheck on return to the page.
- Shared tokens cover the booking site, Quick Quote, rental catalogue, and the My Rental and admin entry pages. Print uses light styles. The bot and Delivery App still generate customer cards, emails, PDFs and signed customer pages with their established styles.
- Playwright used fixtures for both languages at 390 and 1280 pixels. Booking steps 1 through 3, customer verification and payment found no dark color-contrast violations. The legacy light findings matched their baseline. A second independent Chrome comparison waited for initial booking scroll and compared the five initially different captures again. All five match main exactly in standard Chrome. In the software raster comparison, every changed pixel appeared in the same-build control comparisons, with identical computed styles and geometry. The web suite passed 575 tests, with one existing skip. The theme flags remain off.

## Finance 'รับคืนแล้ว รอโอนคืน' tile + code-wide review

Tile live. Review findings reported to owner; nothing removed yet (awaiting decision). Live switch check: refundQrAtBooking ON, referral/giftCards OFF.

## Customers: 'ลูกค้าเสี่ยง' tick and red badge on names

Live. Not checked visually in the browser (staff app needs login). Badge also shows job flags (late return etc.).

## Identity check lasts a year (old agreements too) + shop renewal for open rentals

Live. Verified live: customer from 20/12 lookup now 'expired' (form 30/12/2024, valid until 30/12/2025). Renewal only before delivery. Residual: server trusts page masterAgreementStatus at booking submit (pre-existing).

## Returning-customer discount: recorded reason and evidence in the staff app

Live. Reason only for bookings made from now on; older ones show 'ไม่มีบันทึก'. Frontend box needs app update. Customer lookup 20/12 (name+phone given by owner): web check matched via Delivery App Customers tab, no confirmed web booking, no Contracts-tab agreement; legacy_verified agreement.

## Finance: deposit not yet returned = rentals out now

Done and live. Not verified against production numbers (admin-only endpoint). Returned-but-not-yet-refunded rentals are excluded per owner rule.

## Trip page: unlock video on delivery, lock video on pickup

Done and live; trip-pay-first pass.

## Trip page: AJ padlock how-to video buttons

Done and live. trip-pay-first pass, lalamove-dispatch 520 pass. Open question to owner: delivery page has both buttons; switch to lock-only if preferred.

## Padlocks: AJ how-to video button and clearer return steps

Done and live. Tests: my-rental-link 374, delivery-card 103, return-day-card 81, line-flex-fit pass. WhatsApp Meta templates unchanged (fixed text); WhatsApp renters see it in My rental.

## Weekly audit 20/12; evidence popup + save all photos

Live. Next audit 27/12 from the SHAs in the 20/12 report. Save-all not yet tried on a real iPhone.

## Customer link without booking; identity box; PromptPay QR at booking (switch off)

All live. QR at booking switch OFF until the owner tests a real booking at ajgamerental.com/?refundqr=1 and turns it on in Admin → Growth. index-depth-demo.html not updated (noindex demo).

## Card language ticks on bookings; staff-added returning customers; past customer added

Live on backend; web app rebuilding on Render. Card-language tick not yet used on a real booking.

## Dispatch: out of the motorcycle area always goes by car

Live on backend (works even with the old web bundle). Not yet tried on a real out-of-area job.

## Refund QR live; production build fix

Refund QR feature live. Migration 073 not directly observable from here; if it had failed, uploads answer 503 and nothing else is affected. Not yet tried with a real customer / real bank QR / real phones.

## Deposit refund: PromptPay QR picture instead of a typed Thai account

Live check pending deploy. Not yet tried with a real customer, a real bank-app QR, or on a real iPhone/Android LINE.

## Decision: return pickup contact stays the customer

Closed. Open question left to owner: neutral wording for swap and transfer notes (not requested).

## Lalamove returns: shop-ordered note removed; neutral round-trip wording

Placed by on returns still the customer (API limit); owner to choose: shop as pickup contact, or keep customer.

## Booking-confirmed welcome no longer sent for the balance paid at delivery

Fix live. Next pay-on-delivery customer should get only the payment-verified card.

## Booking message options: safe when the table is missing; retry on read errors

Booking switches live. Not yet tried by staff on a real booking.

## Dispatch card: blank line between driver notes

Done.

## Lalamove: customer is the pickup contact on returns again

Owner informed; offer name suffix option.

## Driver notes: customer notes on problem pickups/swaps/round trips; driver-match line on every order

Done.

## DI invoice template; PS5 Pro shares PS5 game accounts

Owner to make one quotation and check the invoice.

## Genre tags auto-English; quotation joins the same model into one line

Done; waiting on owner.

## Game picker AJ helper is live

Live. Packs in Admin need GitHub Sync token on the device.

## Demo picker: ชุดเกม renamed แพ็คเกม

Waiting for owner go-live decision.

## Demo picker: Ask AJ box above the iPhone keyboard

Waiting for owner to retry on iPhone, then go-live decision.

## Demo picker option A: one pill + bottom sheet; live picker size label i18n fix

Waiting for owner to try the demo and say go live.

## Demo picker: packs in Admin, remove a whole pack; space-saving options proposed

Waiting for owner to choose A/B/C for the helper entry point.

## Demo picker: AJ helper strip (occasions, packs, Ask AJ AI) with scroll arrows

Waiting on owner to try demo. Possible next: packs editable in Admin (Gist field).

## Demo game picker with occasion chips at /demo-game-selection

Waiting for owner to try the demo and say go live. Players field only filled for ~83 games in the fallback data; owner can improve chips via genre tags/players in Admin.

## Lalamove: shop is the orderer on every leg; game-discovery mockups

Waiting on owner to choose which game-discovery phase to build.

## Admin login: trims pasted password; Broadcast page shows the real reason

Deployed. Owner to retry sign-in; if locked wait 15 min.

## Review proof admin page: in-page photo viewer with close button

Deployed (commit live on backend).

## Model pages: removed the 'delivered in about 2 hours' claim

Pushed and checked live.

## Locked the 4 PS5-Pro rows' amounts; Postgres formula check all-match; Finance decision

Postgres 6.4(a): one-week watch to 24/12/2026, then 6.4(b) bookings write to Postgres first. Finance moves like the other tables after 6.4(b).

## Web app: identity-review alert link no longer reopens Booking Log at every load

Pushed; web app redeploys from main (delivery-app-web host is proxy-blocked here, live not verified). Owner choice pending for the 4 PS5-Pro rows.

## Reliability pass 17/12: queued cross-system forwards, LINE push retry, proactive rule, Postgres status

Deployed. Open: customer profile edit forward still single-shot (needs latest-value queue); LINE quota alert via a non-LINE channel; owner decisions: 4 PS5-Pro rows (unblocks Postgres 6.4a), Finance hand edits, contract search 3.1/3.2.

## Thai mobile + passport: Thai ID default, 'Are you Thai?' dialog, shop 'ขอบัตรประชาชนแทน'

Deployed. Not yet tried on the real R0005 booking. The contract keeps the passport number; record the Thai ID number with the shop identity form after review if needed.

## Game accounts: copyable customer page, TH/EN in-page switch

Deployed. Owner to try the copy button on a real booking.

## LINE status: earlier bookings of the same phone link the next one; sent cards bind Customers

Deployed. Booking 718 needs a check in the app after deploy; if it still shows unlinked, its LINE account is held by another phone in Customers and must be re-linked by staff.

## Three-stop trips: editable last stop, arrow driver note, numbered round-trip card

Done and pushed. Live round-trip test with a real order still pending the owner.

## Round trip: neutral Thai driver note; folded queue card

Round trip note + folded card (DA f528c10).

## Round trip cards use device names; identity save says why it failed

Round trip device names (DA 58aa06b); identity save reason (bot 44691b1, site 3256e2d).

## Round trip (งานไป-กลับ): one car for delivery + return

Round trip dispatch live (DA d701a7e).

## No more offline Rental IDs (R0001-JRPE incident)

Offline Rental ID path removed (site aa76399, DA 4b21507); R0001-JRPE renter must re-confirm.

## 2026-12-14 — หลักฐานรีวิวและคิวรับเครื่องมีปัญหา

- Delivery App `037df8e`, migration 069 แยก Google Maps/Facebook ระหว่างส่วนลดตอนจองกับรีวิวตอนคืน ลูกค้าดูรูปที่ส่งแล้ว แอดมินสองคนเปิดรูปและตัดสินรายช่องทางจาก LINE ยอดคืนคำนวณจากแต่ละขั้นตามเดิม
- Booking มีคิวรับเครื่องไปตรวจสอบ ใช้ระบบติดตามเที่ยวรับคืนและรูปอุปกรณ์ชุดเดิม เมื่อถึงร้านจะบันทึกในเคส พนักงานส่งข้อเสนอได้หลายแบบ ลูกค้าเลือกตอบรับหนึ่งข้อหรือปฏิเสธ ระบบแจ้งลูกค้าและแอดมินสองคน การตอบรับบันทึกผลเพื่อให้พนักงานดำเนินการตามข้อเสนอ
- WhatsApp ใช้ข้อความไทย/อังกฤษในช่วงแชทเปิด สำหรับนอกช่วงตั้ง Template ที่อนุมัติใน Gupshup ให้ตรงกับภาษาและกิจกรรมที่ส่ง หรือใช้ `WHATSAPP_TEMPLATE_EQUIPMENT_UPDATE_TH` / `WHATSAPP_TEMPLATE_EQUIPMENT_UPDATE_EN` ร่วมกันสำหรับอัปเดตเคส

## 2026-12-13 — การ์ดเครื่องกลับถึงร้านแล้วหลังจัดส่งไม่สำเร็จ

ฝั่ง Delivery App ส่งการ์ดไทยหรืออังกฤษเมื่อพนักงานยืนยันว่าเครื่องกลับถึงร้านแล้วและเที่ยวขาส่งที่ติดต่อลูกค้าไม่ได้มีสถานะจบ มีปุ่มนัดจัดส่งใหม่ที่ใช้กฎล่วงหน้า 2 ชั่วโมงเดิม คิวเช่ายังเปิด งานรับคืนปกติไม่เข้าเงื่อนไขนี้

## 2026-12-13 — นัดจัดส่งใหม่และค่าใช้จ่ายจากเที่ยวที่ประสานลูกค้าไม่ได้

- ลูกค้าเปิดหน้าปรับเวลาจัดส่งเดิมได้จากการ์ดแจ้งเหตุขาส่ง ลิงก์มีขอบเขตเฉพาะเที่ยวดังกล่าวและเลือกช่วงครึ่งชั่วโมงในวันเดิมที่ยังเหลือเวลานำอย่างน้อย 2 ชั่วโมง ร้านส่งปุ่มนี้ได้จากคิวจัดส่ง
- ค่ารอของงานรับคืนและค่าใช้จ่ายขาส่งบันทึกจากหน้าติดตาม มีสรุปก่อนส่ง LINE / WhatsApp ภาษาไทยและอังกฤษ การจ่ายออนไลน์ใช้หน้าชำระเดิมผ่าน QR PromptPay บัตรเครดิต E-Wallet หรือ Wise สำหรับภาษาอังกฤษ ขาส่งเก็บเงินรอบใหม่ได้ และทั้งสองขาหักจากยอดคืนเงินโอนได้ (Delivery App `4c3fdd5`, `6703641`, migration 068)

## 2026-12-13 — Unsuccessful delivery and pickup attempts

The Delivery App tracking panel lets staff report an unreachable customer before the rider closes the carrier order. It sends a bilingual notice with the fees for that leg, keeps the rental open, and holds scheduled reminders until a replacement trip succeeds (Delivery App `14ca497`, `f7c40d5`). The staff controls are in Thai. Carrier completion leaves the rental open, and the guard also applies to Guest Mode and AJ Office (Delivery App `6e51192`).

## Rental change: pay the balance on delivery day

Rental change: pay-on-delivery option, group page in-page TH/EN (DA d20bfd0).

## Rental change confirmation: in-page language button

Rental change confirm: in-page TH/EN toggle (DA 9a93225).

## Weekly audit 13/12

Weekly audit 13/12: report in DA backend/audit-reports/2026-12-13.md (DA 3ff3b63). No production code changed.

## Wise review: admin switch waits for live value; bot preloads it

Wise weekend: reviewed again (bot ab1d586, site 848a9be); live Saturday check passed.

## Wise open on weekends and Thai bank holidays; Admin switch

Wise open on weekends/holidays; switch in website Admin > Settings (bot ecbbbff, site a859215, DA d9e6455).

## Extension-done cards: per-device amounts for group rentals

### 2026-12-12 — Route LINE notices to the current account

- Delivery App reads the latest Customers LINE binding before sending reminders and dispatch notices. Duplicate customer rows are ordered by binding time. A deliberate unlink pauses LINE notices until a staff-issued invitation is redeemed. Self-service can link for the first time in Thai or English, and an already bound customer must ask staff to change accounts.

### 2026-12-12 — Review proof and deposit refund notices

- Delivery App `0033f93` shows bilingual rental details on the review upload page, stores each batch together and queues a LINE receipt. A second LINE card reports the reward and the Booking Log refund after every submitted channel is approved. Migration 067 records notification retries and in-progress refund adjustments. Existing images were verified through the live staff app.

### 2026-12-12 — Rental equipment and device-level proof galleries

- Delivery App `fb773ae` shows Bundle and selected accessories on the shop confirmation. Before-delivery proof and both LINE return-status cards stack the group's devices vertically with separate, signed photo galleries. WhatsApp before-delivery messages link to the grouped page.

### 2026-12-12 — Earlier return pickup with existing accessories

- Delivery App `10b2eee` lets customers bring an active rental's pickup forward with its existing accessories. Stock remains allocated through check-in. The shared Thai and English pickup page serves links from LINE and WhatsApp.

### 2026-12-12 — Return pickup vehicles

- Delivery App calculates the vehicle from the current return queue for manual, automatic and AJ Office dispatch, using a motorcycle for up to three physical devices and a car for four or more or any Logitech G29. Controllers do not count as additional devices. Lalamove/Grab use the quoted class and the server checks it again before creating an order.
- Bot and the web booking and quick quote distinguish the outbound and return vehicles and fare, with Thai and English labels. The rule applies to new requests and uses the existing status for trips already placed.

DA: group extension done cards show per-device amounts (f44c529).

## Extension request card shows each device's share; greeting gap

DA 8cddfb5; omnichannel ff0aea8.

## Extension cards list a group's devices as numbered lines

Extension card device list: DA c3acab0.

## Group extensions say they cover every device

Group extension labels: DA 45b1113.

## Group extensions can be paid from the deposits, device by device

Group extension from deposits: DA 663bd3a. See the DA CHANGELOG.

## Greeting date lines one size down

Greeting date block balanced (omnichannel main).

## Greeting date block tighter, machines and dates larger

Greeting date block: omnichannel 404230e.

## Greeting: next-available dates framed inside the LINE card

Greeting availability box inside the LINE card (omnichannel 59a7023).

## Language button hover fixed; clearer label

Website language button: ajconsole 0263d38.

## Website language button: the flag fills the button

Website language button uses flags (ajconsole 82a4a19).

## Return-edit link: the server serves the page; the expired copy is kept outside

Card link expired-page issue: server OK, suspected edge cache. See the DA CHANGELOG.

## Customer pages are never cached; the old return-edit link checked

Customer card links work until the job is done; /c is no-store. See the DA CHANGELOG.

## Card buttons work until the job is done (expired return-edit link)

Expired card link fix is live (fd9021a). See the DA CHANGELOG.

## Back-to-back rentals can extend again

Back-to-back rentals can extend again. The LINE re-bind approval question is open. See the DA CHANGELOG.

## Phase 6.4 (a): Booking Log formula columns computed in code and checked live

Phase 6.4 (a) running. See the DA CHANGELOG and docs/POSTGRES_MIGRATION.md.

## Slip of a payment already recorded is no longer booked on another rental

Slip repeat guard (Beam QR slip sent after the webhook) is live in the Bot and the DA. See the DA CHANGELOG.

## 11/12/2026 — ?console= links open each model's calendar (Viture Pro 2 fixed)

11/12/2026: ?console= calendar links, all 18 models (ajconsole 5fe218e).

## 11/12/2026 — Who changed what covers Inventory and customers; welcome text for tomorrow

11/12/2026: audit Inventory/customers + welcome text. Phase 6 (PG write master) awaits owner decision 6.2. See DA CHANGELOG.

## 11/12/2026 — Who changed what in detail (open the booking); saved drafts keep undo/redo

11/12/2026: audit detail + draft history (migration 062). See DA CHANGELOG.

## 11/12/2026 — Stock calendar: saved, named drafts

11/12/2026: stock calendar saved drafts (migration 061). See DA CHANGELOG.

## 11/12/2026 — Extension request page switches language without reloading

11/12/2026: extension request page in-place language switch. See DA CHANGELOG.

## 11/12/2026 — Calendar moves proven on Booking Log + Finance, background saves; extension fee on top of a set amount

11/12/2026: calendar moves sheet-proven + background jobs; extension fee on set amounts (DA 4837361). See DA CHANGELOG.

## 11/12/2026 — Calendar moves: owner can save over clashes; ordered, detailed review

11/12/2026: calendar moves owner clash override + ordered review. See DA CHANGELOG.

## 11/12/2026 — Review discount card gets the screenshot button

11/12/2026: screenshot button on the review discount card. See DA CHANGELOG.

## 11/12/2026 — Calendar moves: what a new unit or new date means for games

11/12/2026: calendar moves review notes for unit/date changes. See DA CHANGELOG.

## 11/12/2026 — Calendar moves: fixes from a second check

11/12/2026: calendar moves hardened (DA 4def8e9). See DA CHANGELOG.

## 11/12/2026 — Stock calendar รายเครื่อง: drag-and-drop draft moves with review before confirm

11/12/2026: stock calendar draft moves + confirm (DA 985a62f). See DA CHANGELOG.

## 11/12/2026 — After-return review card moves to right after 'AJ has received your rental'

11/12/2026: after-return review card timing moved to the return-completed card. See DA CHANGELOG.

## 11/12/2026 — Review screenshot page: both channels, several images, TH/EN switch; website opens on Before rent

11/12/2026: review screenshot page reworked (DA 68a0681); website first paint fixed (ajconsole 45ec337). See DA CHANGELOG.

## 10/12/2026 — Lalamove by zone; referral and gift cards (off until set in website Admin)

- DA 2e87636/712fbcc, Bot 8fad087/21fa843, ajconsole d13ddb0: Lalamove zones and referral/gift cards; all off until set in website Admin. Details in DA CHANGELOG.

## 10/12/2026 — LINE cards: altText facts, after-return review card, quick replies, merged trip cards (DA 4082da2 + next)

- DA: LINE card improvements (altText facts, after-return review card with screenshot upload, quick replies, merged trip cards). Details in DA CHANGELOG.

## 10/12/2026 — Extension offer 2 days before return; days-left band (DA)

- DA: extension offer card 2 days before return; days-left band. Details in DA CHANGELOG.

## 10/12/2026 — All 18 models get pages; homepage links removed (ajconsole 743864f)

- ajconsole 743864f: 18 model pages + hubs; homepage links removed. Details in DA CHANGELOG.

## 09/12/2026 — Customers/Inventory already on Postgres; diagnostics fixed (DA e059664)

- DA e059664: bookings/customers/inventory confirmed on Postgres; diagnostics corrected. Expo upgrade pending. Details in DA CHANGELOG.

## 09/12/2026 — Weekly booking funnel on LINE (Bot)

- Bot: weekly booking funnel report on LINE, Monday 09:00. Details in DA CHANGELOG.

## 09/12/2026 — Per-model pages, structured data, sitemap (ajconsole 085b600)

- ajconsole 085b600: per-model pages TH/EN, structured data, sitemap, robots. Owner: Search Console. Details in DA CHANGELOG.

## 09/12/2026 — Payment return fallback when a site is down (Bot f40cb19)

- Bot f40cb19: payment return falls back when ajgamerental.com or app.ajgamerental.com is down. Details in DA CHANGELOG.

## 09/12/2026 — Device upkeep, AirTags, damage claims, risk flags, owner dashboard (DA 2300b2e)

- DA 2300b2e: device upkeep, AirTags, damage claims, risk flags, owner dashboard. Details in DA CHANGELOG.

## 09/12/2026 — Owner/staff roles and audit log (DA a9a3648)

- DA a9a3648: owner/staff roles and who-changed-what log. Details in DA CHANGELOG.

## 09/12/2026 — Customer chats with AI draft replies (DA 3987546, Bot 390e458)

- DA 3987546 + Bot 390e458: customer chat screen with AI draft replies; staff send. Owner: AI key on Render. Details in DA CHANGELOG.

## 09/12/2026 — Review discounts checked by staff (DA af31a82)

- DA af31a82: staff approve review discounts on delivery/return jobs and Booking Log; refund adjusts. Details in DA CHANGELOG.

## 09/12/2026 — Uptime watchdog both ways (Bot 4c125ca, DA watchdog)

- Bot 4c125ca + DA botWatchdog: services watch each other and alert the shop when one stops answering. Details in DA CHANGELOG.

## 09/12/2026 — Website first load lighter (ajconsole c764fa0)

- ajconsole c764fa0: homepage first load lighter (catalogue file only, lazy images). Owner: Cloudflare cache rule for /assets. Details in DA CHANGELOG.

## 09/12/2026 — Staff accounts hashed in Postgres; JWT_SECRET required (DA 819c299, 64f2773)

- DA 819c299, 64f2773: staff logins are hashed accounts; passwords removed from code; JWT_SECRET required. Owner: change passwords in Profile. Details in DA CHANGELOG.

## 09/12/2026 — Guest Mode: one revocable link per driver (DA 183abe7)

- DA 183abe7: Guest Mode now uses a link per driver; staff turn the requirement on in Profile once links are sent. Details in DA CHANGELOG.

## 09/12/2026 — Bot: high-memory alert to the shop; capped maps (Bot 38c73c3)

- Bot 38c73c3: high-memory alert to the shop, peak memory in /healthz, growing maps capped. Details in DA CHANGELOG.

## 09/12/2026 — Sale-job dispatch settings save; trip page pay button

- DA 35e9cb7: sale jobs' auto-dispatch settings (pickup point, payment) now save; pay button on the trip page is blue with an emoji, TH/EN. Details in DA CHANGELOG.

## 2026-12-09 — Booking Log: send the booking-confirmed card by hand (DA 009bd53)

- "✅ ส่งการ์ดจองเรียบร้อย" on each booking with a Rental ID sends only the welcome card (`paidRentalWelcomeMessages`' first message), in the renter's language, to linked LINE and opted-in WhatsApp. `sendBookingWelcomeCardManually` in DA `services/paidRentalWelcome.ts`; route `POST /api/payment-summary/send-booking-welcome`.
- **Tests:** DA `test:manual-booking-welcome` 12/12.
- **Deploy:** DA 009bd53 only.

## 2026-12-08 — Private review page (encrypted) and self-hosted Sarabun font

- `contract-review-089ff379aa9beb2ba893.html`: owner-only page, noindex. Page code is public; its content is AES-GCM encrypted and opens only with the private link the owner holds (key in the URL fragment, never committed). Comments and report settings stay in the owner's browser (localStorage), with JSON backup/import. PDFs are printed by the browser; the key is removed from the URL while printing.
- `assets/fonts/sarabun/` (OFL): Sarabun 400/600/700 woff2, about 32 KB each.
- **Tests:** website 516/516.

## 2026-12-08 — Queue cards show the rental length collapsed (DA 10bd18e)

- "📅 เช่า N วัน · start → return" under the device on collapsed delivery/return cards. `frontend/src/utils/rentalDaysLabel.ts` in DA.
- **Tests:** DA `test:queue-card-days` 7/7.
- **Deploy:** DA 10bd18e only.

## 2026-12-08 — Delivery balance card: pay-timing as two lines (DA a8e4693)

- Owner's wording, TH/EN: "pay now or at handover in front of the driver", a blank line, then "never take it first and pay later". `PAY_TIMING_PARTS` in DA `services/deliveryMessage.ts`; used by the LINE card, text copy/WhatsApp and trip page.
- **Tests:** DA `test:promptpay-delivery` 65/65 plus 7 delivery suites.
- **Deploy:** DA a8e4693 only.

## 2026-12-08 — Queue cards show the review discounts the customer chose (DA 3dd425e)

- Each delivery/return task carries `reviewDiscounts` (Google Maps / Facebook with amounts), from `reviewDiscountsOf` in DA `services/bookingService.ts`, merged per channel in `groupBookingTasks`.
- Staff app: `components/ReviewDiscountBadge.tsx` on the queue card (collapsed and opened); a marker on the dashboard job list.
- **Tests:** DA `test:review-discount-tasks` 12/12 plus queue suites.
- **Deploy:** DA 3dd425e (after 8f9cb43).

## 2026-12-08 — Delivery balance card: pay-timing line in its own box (DA 8f9cb43)

- LINE card TH/EN: the "pay now or at handover" line moved out of the red balance box into a separate amber box below it. Code: `balanceBlock` in DA `services/deliveryMessage.ts`.
- Text copy and WhatsApp session: a blank line before it. Trip page and its saved image: same separate box.
- **Tests:** DA `test:promptpay-delivery` 64/64 plus 7 delivery suites.
- **Deploy:** DA 8f9cb43 only.

## 2026-12-08 — Delivery balance card: pay now or at handover, never later (DA dba991a)

- One line, TH/EN, under every non-cash balance: the LINE card, its text copy, and the trip page that WhatsApp links to. Code: `PAY_TIMING` in DA `services/deliveryMessage.ts`.
- The QR PromptPay note is shorter.
- WhatsApp "delivery details" sends the full text inside the 24-hour window.
- **Tests:** DA `test:promptpay-delivery` 62/62 plus 7 delivery suites.
- **Deploy:** DA dba991a only.

## 2026-12-08 — Bot exceeded Render's 512 MB memory; fixed (Bot bb51ffd)

- **Cause:** identity watermark copies were made at full resolution. Two 24 MP photos peaked at 716 MB, measured. glibc arena fragmentation also kept growth from being returned.
- **Fix:**
  - The watermark copy is now at most 2,400 px, and photos are processed one at a time (`imageTask`).
  - sharp runs with concurrency 1 and no cache.
  - Start command: `MALLOC_ARENA_MAX=2 node --max-old-space-size=320`.
  - `/healthz` reports memory, and a log line is written above 380 MB.
- **Checked:** live after deploy, RSS 177 MB. Bot tests 975/975.
- **Deploy:** Bot bb51ffd (live).

## 2026-12-08 — A paid rental change no longer adds to the balance due; R0114 repaired; #799 reservation ฿500 (DA ca535ce)

- **Cause:** the "balance follows the price" rule (`keepBalanceInStep`) ignored a payment recorded in the same save. Now `balanceAfterPriceMove` subtracts it.
- **One-time repair after boot** (`services/bookingDataRepairs.ts`), with a marker and a shop alert:
  - Paid changes since 15/11 whose booking is out by exactly the paid amount (R0114: 5,060 → 4,160).
  - #799's ฿500 reservation recorded for the popup.
- **Tests:** DA `test:paid-change-balance` plus 71 related suites, tsc pass.
- **Deploy:** DA ca535ce only.

## 2026-12-08 — ชำระค่าจองแล้ว: the amount comes from the payment link the customer opened (DA f4b480f)

- A request sent before the hold remembered its amount still fills the field, from the base amount of the payment link the customer opened (card, e-wallet, PromptPay).
- A bank-transfer request sent before 08/12 has no stored amount, so the shop types it.
- **Deploy:** DA f4b480f only.

## 2026-12-08 — Console Pending: "✅ ชำระค่าจองแล้ว" for bookings waiting for their reservation (DA ff9669c)

- A held booking gets a confirm popup. It shows the amount the customer was asked to pay, editable, with a received-money tick.
- **On confirm:** the booking moves into Booking, the reservation is recorded as paid, and the balance is kept.
- **Customer notices:** the confirmation card goes out on LINE and WhatsApp with the reservation shown as paid, and the confirmation email is queued.
- Code: DA `services/heldReservationPaid.ts`.
- **Tests:** DA `test:reservation-paid` plus 46 related suites, both tsc pass.
- **Deploy:** DA ff9669c only. The web app and the backend build from main; Android gets it on the next build.

## 2026-12-07 — My rental: a customer sees only their own rentals (DA 39f03dc)

- A first-time customer's My rental showed someone else's old open rental.
- Matching is now strict:
  - A rental with no phone matches by name only when the full name is spelled exactly and no other phone or LINE account carries it.
  - A shared contract name joins two phone numbers only when no ID number contradicts it.
- Every match other than the customer's own phone is logged with its rule.
- **Tests:** DA `test:my-rental-ownership` plus 19 suites that use the matcher.
- **Deploy:** DA 39f03dc only.

## 2026-12-07 — My rental: Rental Terms and the game list open in a popup (DA ca3016b)

- "View Rental Terms" and "View game list" open in one popup with ✕ and Close (TH/EN), so the page no longer reloads.
- The terms open with `embed=1` on app.ajgamerental.com.
- After an answer in the game list, closing the popup refreshes My rental.
- **Tests:** DA `test:my-rental-popups`, `test:my-rental-link`, `test:game-installation`.
- **Deploy:** DA ca3016b only.

## 2026-12-06 — Identity updates: LINE cards and the renter's receipt (DA 5eb997e)

- **Request new photos:** the renter gets a LINE card. Its button opens My details with the update form open (`?identity=update`); WhatsApp and email carry the same link.
- **After the renter sends new photos:** a "sent, AJ is checking" card on LINE, plus the "received" template on WhatsApp, and email.
- **Approval:** also sent as a card.
- **Shop panel:** refreshes every 30 seconds.
- Code: DA `services/identityNotice.ts`.
- **Tests:** DA `test:identity-on-file` plus 6 related suites, tsc pass.
- **Deploy:** DA 5eb997e only.

## 2026-12-06 — Identity follow-ups: shop review of updates, reminders, expired-document check at booking (Bot 7cd56b4, DA ab09745, website d63183f)

- **Shop review:** photos a renter sends from My details now wait for review. Booking Log and Customers have the 🪪 panel with approve and request-new-photos (a reason is required). The renter is told on LINE, WhatsApp and email. Code: DA `services/identityOnFileService.ts`, `identityUpdateService.ts`, `identityNotice.ts`.
- **Reminders:** only for returning renters with a paid open booking, when the document or the yearly update falls due within 30 days. Sent once per date. Code: DA `services/identityUpdateReminder.ts`.
- **Booking:** the Bot checks the document expiry itself and refuses `identity_document_expired` (`services/identity-document-gate.js`). The page asks a covered renter with no date on file for it once.
- **Removed photos** open the update, after the server confirms with the Bot.
- **Tests:** Bot 971/971, website 516/516, DA `test:identity-on-file` plus 19 related suites, both tsc pass.
- **Deploy:** Bot 7cd56b4, then DA ab09745, then the website d63183f.

## 2026-12-06 — Booking Log: deposit switch button no longer fills the card (DA 6f5c2a5)

- The "no-verification deposit" button in Booking Log reused a row style (`actionFull`). In the column card it took the card's full height. It now has its own compact style, and `test:identity-deposit` guards it.
- **Deploy:** DA web app picks up 6f5c2a5 from main.

## 2026-12-06 — My details: identity photos view-only; update yearly or after expiry (Bot a0136e8, DA 11620b9, website 7ffb8af)

- **My details** (My rental, link and LIFF): a verified renter sees their own document photo and selfie, view only. Sources: their own update, a rental the shop approved, or their signed agreement. Code: DA `services/identityOnFileService.ts`.
- **Update photos:** opens once a year after the latest photos, or when the document has expired. An expired document is flagged as needed before the next rental. The shop is alerted on each update.
- **Booking page:** the Bot answers `document_expired` for a still-valid agreement on an expired document, so the page asks for the new one.
- **Tests:** Bot 969/969, website 514/514, DA `test:identity-on-file` plus related suites, both tsc pass.
- **Deploy:** Bot a0136e8, then DA 11620b9; the website is independent.

## 2026-12-06 — Identity verification entry points; all customer links on app.ajgamerental.com (DA 7714d50, b46418a; Bot 9fac8a4)

- **Customer links:** every link sent to customers is on app.ajgamerental.com. Bot `env.customerBaseUrl` covers the identity follow-up, payment method, no-contract terms, contract PDFs, rental terms, the game-picker link and broadcast clicks. The DA relays those Bot pages. The WhatsApp LIFF form stays on the Bot, because LINE checks the LIFF endpoint's address.
- **My rental:** every open rental still owing identity photos shows "Verify identity". On the no-verification deposit the button reads "Verify identity to lower the deposit".
- **Shop sends the verify link:** by LINE, WhatsApp or email.
- **Shop deposit switch:** the shop can put a rental on the no-verification deposit, which lets it dispatch. The hold stays, so photos sent later are still reviewed. Approving the photos restores the standard deposit and emails the renter (Thai and English).
- **Open:** identity photos in My details, with updates allowed after one year or document expiry. This waits on the owner's answers.
- **Tests:**
  - Bot 963/963.
  - DA: test:customer-link-relay, test:identity-deposit and 45 related suites.
  - Relay checked against the live Bot.
- **Deploy:** DA 7714d50 (live, checked), then Bot 9fac8a4, then DA b46418a.

## 2026-12-06 — Weekly audit done

- Report: delivery-app `backend/audit-reports/2026-12-06.md` (Profile → weekly audit).
- Tests: Bot 957/957, website 512/512, DA backend 200/200 scripts, both tsc pass.
- Fix: DA 94c79b5 (staff app dependency update). Owner decisions remain open (see the report).
- **Deploy:** DA web app picks up 94c79b5 from main; Android gets it on the next build.

## 2026-12-05 — Render bandwidth over the 5 GB plan (Bot 5b66777, DA 087f526, website 2ad2c6b)

- Render emailed on 05/12 that the workspace used all 5 GB of included bandwidth. Extra usage is billed at $0.15/GB and the count resets on the 1st.
- **What one visit used:** a first website visit pulled about 4.4 MB. About 2.3 MB came from Render (website about 1.5 MB, Bot about 0.8 MB). The Bot's 300 KB logo loaded four times per visit, three of them from the rental-terms frame. Images had max-age=0.
- **LINE cards:** a 1 MB Krungthai mark (payment cards) and 1.5–1.9 MB game-account pictures went out in LINE cards.
- **Fixes:**
  - Every served image is shrunk and kept small by tests.
  - Bot /assets and DA /c/assets images are cached for a day.
  - The Wise QR is unchanged.
- **Owner, in the Render dashboard:**
  1. See which service uses the most bandwidth.
  2. On the website static site, add the header `/assets/*` → `Cache-Control: public, max-age=604800`.
  3. Optionally move the website to Cloudflare Pages (free bandwidth; the domain is already on Cloudflare).
- **Deploy:** Bot, DA backend, website.

## 2026-12-05 — Identity photo failures and the "confirmed with different details" dead end (website b92f23c, Bot 8df9f89)

- **Rental ID:** choosing Verify later after a failed photo upload no longer counts as a rental change, so the Rental ID stays.
- **Real changes:** a rental that is not yet confirmed and whose details really changed is offered "Continue with a new Rental ID", with LINE and WhatsApp contact.
- **Photo failures:** each failure now tells the renter the reason and what to do, in Thai and English, with the error code.
- **Bot:** only a pair stored on Drive counts towards the three uploads per booking. The shop gets a LINE alert with the reason when an upload fails.
- **Tests:** website 511/511, Bot 955/955.
- **Deploy:** Bot (8df9f89), then the website (b92f23c).

## 2026-12-05 — FAQ: Admin edits kept; reservation fee note (website b194823)

- **Admin FAQ:** saving replaced every built-in question with the copy in the code, so edits such as "ต้องโอนจองไหม?" disappeared. An edited question is now marked as the shop's and keeps its words. Its position stays fixed. Untouched built-ins still follow the code.
- **Reservation answer:** after a blank line, "โดยค่าจองจะนำไปหักจากค่าเช่า ไม่ใช่ค่าใช้จ่ายเพิ่มเติม" / "The reservation fee is deducted from your rental fee. It is not an extra charge."
- **Tests:** 509/509; checked the FAQ popup in both languages.
- **Weekly audit:** still runs Sunday 00:30 Bangkok in the main session. Next run 06/12.
- **Deploy:** website only.

## 2026-12-05 — Returning-customer prompt, slip account match, quote button hover (DA 02e6bab, Bot 70cfa19, website 821b913)

- **Returning customer:** a customer whose returning discount was verified at booking no longer gets the "tap to confirm" card after paying. The booking welcome follows the receipt by itself, in Thai or English.
- **Slip check:** when EasySlip cannot tie a slip to a registered account, the masked account printed on the slip is now checked against the shop's accounts. An unmatched slip gets a calm reply ("the shop is checking, the card follows, don't pay again"). The shop alert adds the receiving bank, masked account and checker.
- **Quick quote:** "calculate delivery" is blue. Both buttons lift on hover, press down on click, and show a focus ring.
- **Tests:** Bot 955/955, website 508/508, DA welcome test passes.
- **Deploy:** DA backend (02e6bab), Bot (70cfa19), website (821b913).

## 2026-12-05 — Same-day delivery time later only; quote buttons (DA e52dbc2, website e67c35e)

- **Same-day delivery time:** a rental-day time set for games, or for a booking made on the delivery day, is now the earliest time and no longer frozen. The edit page offers that time or later, never earlier, and saving refuses earlier times. Thai and English; LINE and WhatsApp use the same page.
- **Card button:** the place-only button reads "แก้ไขเวลาและสถานที่ส่ง" / "Edit delivery time & place".
- **Quick quote:** "calculate delivery" is outlined again (1d79a6b had dropped its style). "Check the queue and book" is solid, larger and shadowed.
- **Tests:** DA games-before-delivery 18 checks and 17 related suites pass; website 508/508.
- **Deploy:** DA backend (e52dbc2), then the website (e67c35e).

## 2026-12-05 — Quick quote: booking button only

- The rental/delivery calculator (`/quote/`, also the booking page's pop-up) no longer has "send this price on LINE" or "copy the quote", in Thai and English. "Check the queue and book this" stays.
- Tests 507/507; checked the page loads in both languages without errors.
- **Deploy:** website only. The Bot's `/api/quick-quote` stays for links already sent.

## 2026-12-04 — FAQ: same-day receipt question

- New built-in FAQ right under the 1–2 day question: "เริ่มเช่าวันนี้ จะได้รับเครื่องภายในวันนี้เลยไหม?" / "If my rental starts today, will I receive the equipment today?" Thai and English. normalizeFaq keeps one copy in place, like the rental-day count question.
- Tests 508/508; checked both languages in the FAQ popup at 390 px.
- **Deploy:** website only.

## 2026-12-04 — Payment request balance, device name in email, identity link retry (DA 39c4b3e, 8af8503, 7c2f9f6; Bot 4923f11, a4af1cb)

- **Payment request with an on-delivery part:** sending it records the whole outstanding amount in ยอดโอนก่อนส่ง when that field is empty, so the pay-now payment leaves the on-delivery amount. Thai and English.
- **Confirmation email:** the subject and rented-device row use the Inventory device name, not the unit code. The payment summary page and card use the same name.
- **Identity link:** the Bot asks the Delivery App again on a missed answer, and the page retries twice before showing the error.
- **Tests:** Bot 951/951; DA backend suites green after the 01–04/12 changes.
- **Deploy:** DA backend (39c4b3e, 8af8503, 7c2f9f6), then the Bot (4923f11, a4af1cb).

## 2026-12-01 — Reservation fees and rental-day FAQ

- Website Admin → Pricing stores separate Thai and international reservation fees through the Bot's authenticated reservation settings. Defaults are ฿200 and ฿1,000.
- The website FAQ and checkout, Bot checkout and cards, and Delivery App's new payment requests read the policy. Saved quotes, issued links and recorded payments keep the booking's own amounts. WhatsApp payment requests link to the same signed payment terms as LINE.
- The FAQ explains rental-day counting directly below the preparation-time answer in both languages.

## 2026-12-01 — Homepage booking subtitle and banner uploads

- Give the booking button subtitle enough line height for Thai vowel marks while keeping the subtitle on one line.
- Accept JPG, PNG and WebP up to 20 MB at any aspect ratio. The uploader scales them within 1600 × 800, and the carousel keeps a 2:1 frame with the full image visible.
- Tested the two supplied 1672 × 941 JPGs through the admin upload and English replacement against a mock Gist, and checked both languages at 375, 1024 and 1440 px.

## 2026-12-01 — Booking welcome for existing LINE chats (Bot 217058f, DA 530cf88)

- After LINE accepts the website Beam receipt, the Bot reports whether it could verify an earlier message from the customer. Delivery App can then send the bilingual welcome for that booking without another tap. First-time chats still wait for the customer's payment message as well as the receipt.
- Tested on disposable Postgres with mock LINE delivery for both languages, first-time chats and repeated receipt events.

## 2026-12-01 — Payment fees on combined Booking Confirm (DA 7c9d204)

- Amounts paid above one booking's charges no longer become payment fees. The combined preview and LINE card use payment records for the fee and count delivery once.
- Tested Thai and English with simulated PromptPay and card payments. No customer payment records were changed.

## 2026-11-30 — Driver note: the customer's note or the typed address (DA 5ded96f)

- **Customer's note:** if there is one, only it goes to the driver.
- **No note:** the address typed when booking goes instead, at the same place only.
- **Pickup moved:** never the typed address.
- **Deploy:** DA backend.

## 2026-11-30 — Lalamove note carries the address typed when booking (DA 35b83a9)

- **Before:** the driver got only the map pin and the delivery instructions. The address the customer typed (house number, soi, village) was on the staff card only.
- **Now:** the note starts with "ที่อยู่ปลายทาง:" on a delivery, or "ที่อยู่ต้นทาง:" on a return picked up at the same place. It is not repeated when a note or the staff's text already has it.
- **Deploy:** DA backend.

## 2026-11-30 — Return-day card after a confirmed return: edit only (DA 3092145)

- **When:** a customer confirmed the return on the day-before card ("พรุ่งนี้มีคิวคืนเครื่อง").
- **Return-day card:** no "ยืนยันเวลาและสถานที่คืน" and no "เช่าต่อ" any more; only "แก้ไขเวลา/สถานที่คืน" and the line "ยืนยันแล้ว".
- **Where:** the scheduled reminder and the staff's manual reminder, TH and EN.
- **Comes back:** if the shop changes the time or place, the confirmation no longer matches and the buttons return.
- **WhatsApp:** its return messages have only a Details button, so nothing changed.
- **Deploy:** DA backend.

## 2026-11-29 — Buttons for delivery balance checkout

- Delivery App uses the current booking balance and verified payments when a customer opens an existing delivery card or trip link. A recorded booking deposit with a partial ledger cannot block the outstanding delivery balance.
- Bot commit `5819f66` forwards the signed checkout idempotency key for QR PromptPay, cards and e-wallets. Retries reuse the same Beam request. Delivery balances keep untimed links.

## 2026-11-29 — My rental guide and game profile cards

- Delivery App `e1b0295` adds the Thai/English My rental guide and screenshots, and moves weekly reports below Web Notification with a collapsed default.
- Bot `4247020` forwards the paid-chat message to Delivery App for the verified customer welcome. Delivery App also provides the Booking and delivery-queue actions for game profiles and additional controllers.
- See Delivery App `SHARED-WORKSPACE.md` and `docs/WHATSAPP-TEMPLATES-2026-11-29.md` for the implementation and the two new WhatsApp templates under review.

## 2026-11-29 — Weekly audit: status for every chat; reports by month and year (DA 1455973, Bot 5afebc5)

- **Status:** every chat reads section 0 of DA `SHARED-WORKSPACE.md` ("งานตรวจระบบรายสัปดาห์"). It lists what the weekly audit fixed, what waits for the owner, and how to update it.
- **Delivery App → Profile → 🩺:** browse by year, month and week; a whole month or year opens as one report and PDF.
- **Bot 5afebc5:** the LINE contract page's guide pictures load from ajgamerental.com, not GitHub Pages.
- **Before this repo goes private:** move the Delivery App APK download off this repo's GitHub Releases, and check that nothing still uses its GitHub Pages. Steps are in DA `SHARED-WORKSPACE.md` section 0.
- **Deploy:**
  - DA backend and web: up to 1455973.
  - Bot: 5afebc5.

## 2026-11-29 — Weekly audit done (first run)

- **Report:** in the private DA repo, `backend/audit-reports/2026-11-29.md` (DA 706562e). Read it in Delivery App → Profile → 🩺. The details are not repeated here, because this repo is public.
- **Fixes:**
  - Bot: ea56fc6, d963baf.
  - DA: 2e49e1c, e953100, 9abf87f.
  - Website: 3ba02ea (one-time links stay on the Render address, game picker version bumped with a guard test) and bbcd36b ("Check the details" reaches the ID photos).
- **Open:** items that need the owner's decision are listed in the report, sections 3 and 6.
- **Deploy:**
  - DA backend and web: cd1acb0 → 706562e.
  - Bot: ea56fc6, d963baf.
  - Website: 3ba02ea, bbcd36b.

  They are independent; deploy the DA and the Bot first.
- **Test suites:** Bot 935/935, DA backend 186/186, website 506/506, tsc on both DA packages.

## 2026-11-29 — Weekly audit reports in the Delivery App Profile (DA cd1acb0)

- **Profile → "🩺 รายงานตรวจระบบประจำสัปดาห์":**
  - lists the reports;
  - "📖 อ่านรายงาน" shows one full screen;
  - "📄 PDF" gives a Thai/English PDF through a 30-minute link.
- **Where reports live:** the private DA repo, `backend/audit-reports/`. They never go in this public repo.
- **Notice:** each new report is announced once, by web push and a LINE text to the shop admins (date and health only).
- **Deploy:** DA backend and DA web.

## 2026-11-29 — Trip picture: amount to pay top right (DA 3ed224e)

- **Saved trip picture:**
  - the total box sits top right, beside the title and the method, the same as the page;
  - a bank account goes below it;
  - TH and EN.
- **Deploy:** DA backend only.

## 2026-11-29 — Weekly full-system audit (scheduled task)

- **Schedule:** "AJ weekly full-system audit" runs every Sunday 00:30 Bangkok, in a fresh session. The first run started 29/11/2026 00:30.
- **What it does:**
  - reviews the last 7 days of commits in all three repos;
  - runs every test, checks the public pages, the cards, Render config and security;
  - fixes small and medium bugs with tests;
  - writes the report (TH, then EN) to the private DA repo `backend/audit-reports/YYYY-MM-DD.md` (changed 29/11: this website repo is public, so reports never go here).
- **Never on its own:** deploys, customer messages, payment, schema or auth changes. Those are only proposed.

## 2026-11-28 — Trip page: amount to pay top right (DA 8909b5f)

- **Payment card on the customer trip page:**
  - the total box sits top right, beside the title and the method, so the card is shorter;
  - phone and PC, TH and EN.
- **Deploy:** DA backend only.

## 2026-11-28 — Trip page: pay at the top when the rental is close (DA b9838d4)

- **Customer trip page on a phone:**
  - when the delivery is within 15 minutes or 2 km, or has arrived, and a balance is owed, the payment card (balance and pay button) sits right under the status;
  - the customer sees it without scrolling, in TH and EN.
- **Unchanged:** a return, nothing to pay, and large screens.
- **Test:** `test:trip-pay-first` (15 checks).
- **Deploy:** DA backend only.

## 2026-11-26 — Padlock terms spaced, WhatsApp return-day template with them, special-rate link expiry

- **Padlock terms (DA `00968b7`):** the charges are rows with the price on the right, with space between title, terms, charges and note. Applies to the LINE card and My rental, TH/EN.
- **WhatsApp (DA `00968b7`, `a6a6ee4`):**
  - new template `return_today_padlock`: the return-day message with the padlock terms;
  - sent instead of `return_today` when the rental has a padlock code and `WHATSAPP_TEMPLATE_RETURN_TODAY_PADLOCK` is set;
  - submit `docs/WHATSAPP-TEMPLATES-2026-11-26.md` to Meta first.
- **Special-rate link expiry (Bot `84c11c2`, website `c9a25f5`):**
  - four kinds: hours from making it (any number), a set Bangkok day and time, minutes from the customer's first open, or never;
  - the admin list shows unopened / opened at / no end;
  - campaigns with 24/48/72 hours keep working.
- **Checked:**
  - DA return-day card, My rental (Playwright), WhatsApp templates (now in the suite), WhatsApp consent (own DB), reminders, tsc;
  - Bot 928/928; website 484/484;
  - the expiry field driven in Chromium for all four kinds.
- **Deploy:**
  1. DA backend;
  2. Bot, then the website (the website reads linkExpiry; the Bot accepts both shapes);
  3. after Meta approval, set `WHATSAPP_TEMPLATE_RETURN_TODAY_PADLOCK` on DA.

## 2026-11-28 — Refund waits for the account; PS5 placement picture; website when the domain is blocked

- **Refund (DA `3d47a9e`):**
  - a return closed without a refund account sends the shop "⏳ รอลูกค้าแจ้งเลขบัญชี";
  - when the customer gives the account on My rental, the shop gets "อัปเดตเลขบัญชีแล้ว คืนค่าประกันได้" with the account and the copy / slip buttons.
- **PS5 placement picture:**
  - the new picture is on the LINE card (TH/EN) and My rental;
  - the shop can change it in Profile (🧭 รูปวิธีวางเครื่อง PS5).
  - **Deploy the website `66bd0c3` before the DA backend.**
- **Website `4b8b7b2`, ERR_CONNECTION_RESET on ajgamerental.com:**
  - **Cause:** the customer's network (it reached the Render address, which is the same server). The usual causes are office/school Wi-Fi blocking "games" sites or a carrier security filter.
  - **Fix:** the Render address no longer forces the move when the domain does not answer.
  - **Send such a customer:** `https://ajgamerental.onrender.com/?stay=1&allConsoles=1&lang=th`, and ask them to try mobile data or another Wi-Fi.

## 2026-11-28 — Web Notification never spins forever (DA a77c19a, frontend)

- **Problem:** on an iPhone the Profile switch kept loading and never came on.
- **Fix:** every step of turning it on now has a time limit:
  - permission;
  - the phone's service worker (no longer waits on `serviceWorker.ready`, which can hang on iOS);
  - the push subscription;
  - the server.
- When a step fails, the app says which one and what to do.
- A subscription made with an older key is replaced.
- **Deploy:** the Delivery App web (frontend).
- **Owner's next step:** if the message says to reopen the app, close it from the home screen and open it again.

## 2026-11-27 — How to rent: summary only (website 3b9c99a)

- **Shown:** only the "ทำรายการเช่าผ่านเว็บไซต์" summary, with the booking button.
- **Removed:** steps 1–7, the step label, and the back/next buttons (TH/EN).

## 2026-11-27 — LINE buttons never cut; refund account hint

- **Delivery App `bb9b00d`, Bot `35cfbd4`:**
  - every button on every LINE card shrinks its text to fit instead of showing "…" (e.g. "Change delivery time / locat…");
  - it is applied where each system sends to LINE, so new cards are covered too.
- **Website `6551261` and My rental:** a hint under the account field says to enter the bank account number, not the ATM/debit card number (TH/EN).
- **Deploy:** the Delivery App and the Bot, then the website.

## 2026-11-27 — Refund account number up to 20 digits

- **Change (website 8d80877, Bot bd6a4a4):** a 16-digit account could not be entered, so the limit went from 13 to 20 digits on the website and in the Bot's checks.
- **My rental:** already had no limit.
- **Deploy:** the Bot first, then the website.

## 2026-11-27 — Games delivery card easier to read (DA 71b945e)

- On the card, the new time stays on one line.
- The "keep" button reads "ไม่รับเกมที่อัปเดตและส่งเวลาเดิม", without the time that LINE cut.
- Shorter lines and more spacing, in Thai and English, on LINE, the page and My rental.
- The WhatsApp template is in paragraphs (still to submit).

## 2026-11-27 — Games: "Rented" is not "delivered" (DA c42a0f0)

- **What happened:** the staff card button refused today's booking ("ไม่พบ Booking ที่ยังรอส่งเครื่อง"). Status reads "Rented" from the first rental day, before delivery, and the game rules took it as delivered. Lists sent on the delivery morning never moved the time either.
- **Fix:** now only the delivery-done tick, End, or a cancellation count as delivered.
- **Deploy:** DA c42a0f0.

## 2026-11-27 — Staff button for the "new delivery time (games updated)" card

- **DA `9d2d89f`:** under the chosen games in the Delivery App, "🚚 ส่งการ์ดเวลาจัดส่งใหม่ (อัปเดตเกม)" (delivery today or tomorrow).
- **The staff:**
  - picks the new time (13:00 by default);
  - ticks the games the customer added.
- **Then:**
  - the Booking time moves;
  - the card goes to the customer on LINE (or as text to send another way);
  - if the customer keeps the old time, the ticked games come off and the time goes back.
- After a deploy, it is how the shop sends the card for a list the system did not catch.

## 2026-11-27 — FAQ "อัปเดตรายการเกมได้ไหม?" wording

- Website `ec18c97`: "ถ้าไม่ตอบ" became "ถ้าไม่ได้แจ้งว่าไม่รับเกมที่อัปเดต ร้านจะส่งเครื่องตามเวลาใหม่พร้อมเกมที่อัปเดต" (EN too).
- Customer PS5-2 (games added 08:23 on the delivery day): the owner asked for the new-time card now. It cannot be sent from the cloud session (no LINE/production access, and the card's page is not deployed yet). The owner changes the time to 13:00 in the app and sends the message by hand.

## 2026-11-27 — Games sent after hours: delivery moves to 13:00, with confirm or keep the old time

- **Rule (all three repos):**
  - games sent or updated from 18:00 the evening before delivery, or on the day before the shop opens, are installed from 10:00, which takes about 3 hours;
  - a delivery booked before 13:00 moves to 13:00;
  - dropping games alone moves nothing.
- **Delivery App `50f41ae`:**
  - moves the booking;
  - the game card says why;
  - a new card "🚚 เวลาจัดส่งใหม่ (อัปเดตเกม)" shows the customer, device, Rental ID, and the old and new date and time, with two buttons:
    - ✅ confirm;
    - "ไม่รับเกมที่อัปเดตและส่งเวลาเดิม xx:xx", which puts back the previous games and time, until 10:00 that day;
  - the note under them says that without it the console comes at 13:00 with the updated games;
  - the page behind the buttons also shows the customer's name and the console;
  - My rental shows it;
  - the shop is told every time.
  - Kept in Postgres (`game_delivery_changes`, migration 034).
  - WhatsApp uses the new template (6 parameters, with the customer's name and the console) once Meta approves it.
- **Bot `bbc8f42`:**
  - the game card's reason line;
  - Rental Terms item 10 (version 2026-11-27), which appears in new agreement PDFs.
- **Website `e457c3c + b066884`:**
  - the picker popup;
  - the FAQ "อัปเดตรายการเกมได้ไหม?".
- **Deploy:** DA backend first (migration 034 runs on start), then the Bot, then the website.
- **WhatsApp status (from the handover notes; the dashboards cannot be reached from here):**
  - templates are still in Meta review, and Meta shows "Missing valid payment method";
  - Gupshup KYC/invoicing is still pending;
  - `WHATSAPP_BOOKING_NOTIFICATIONS` is off;
  - so nothing goes out on WhatsApp yet.
- **Submit:** `delivery-app/docs/WHATSAPP-TEMPLATES-2026-11-27.md`.

## 2026-11-27 — Games pill in full, logo rows without the bank emoji

- **Website `e5cd493`:**
  - the pill on each device picture reads "รวม 10 เกม" / "Incl. 10 games" in full;
  - the footer and rental-steps logo rows no longer have the 🏦 emoji.

## 2026-11-27 — Payments footer, checkout logos, popups that point at the field, rental steps; no cash

- **Website `e2f87cf`:**
  - the footer reads "Payments powered by Beam" followed by every payment logo;
  - Balance on delivery shows the QR PromptPay mark;
  - the full-payment options are just their names;
  - "ตรวจสอบข้อมูล" in every "can't continue" popup takes the customer to the field, with a red frame, and opens the calendar for a date;
  - dividers between the device prices and the two review sections;
  - the "how to rent" popup now starts with "ทำรายการเช่า" and shows the payment logos.
- **Bot `5bd8d61`:** the English booking message no longer offers cash.
- **Checked:** website 495/495, Bot 929/929, browser TH/EN at phone and desktop width.

## 2026-11-26 — Website: promotions, payment FAQ, QR PromptPay

- **Website `a71560b`:**
  - "โปรโมชั่น" is hidden when every promotion is off in admin;
  - the FAQ lists every way to pay, one per line with its logos, then "รับชำระด้วยเงินสดไหม?": no cash, not even to the driver;
  - the full-payment "Thai Bank Transfer" option is now "QR PromptPay" with the Thai QR logo, TH/EN.
- **Open:**
  - the Bot's English booking message still says "Cash or Thai QR scan" for the balance on delivery, which contradicts the no-cash FAQ;
  - the Bot's labels for this option still say bank transfer.
- **Checked:** website 489/489, plus the FAQ and the picker in a browser at phone width.

## 2026-11-26 — My rental: padlock terms folded until the return is near

- **DA `a5fbe9b`:**
  - the padlock return terms on My rental fold to one line, the title plus "ค่าใช้จ่ายสูงสุด ฿1,500 · แตะเพื่ออ่าน" / "Charges up to ฿1,500 · Tap to read";
  - they open by themselves from the day before the return (Bangkok date), and the customer can open them any day;
  - TH/EN; LINE and WhatsApp unchanged.

## 2026-11-26 — เช่าต่อ: returning-customer 10% switch

- **DA `ad64bea`:**
  - the staff "เช่าต่อ" modal has a "ส่วนลดลูกค้าเก่า 10%" switch: on to start for regular rentals, off for VIP or special rate, not shown for company;
  - the server prices and charges by it; the copied message, the offer page and the LINE card show the rental, the discount and the total, TH/EN.
- **Checked:** DA tsc (backend and frontend), full suite 181/181.

## 2026-11-26 — Padlock return terms in the owner's words, LINE card and My rental (DA `6cb3a76`)

- **Ask:** replace the padlock charges box on the return-day card with the owner's text "⚠️ เงื่อนไขการคืนแม่กุญแจ" (TH, and translated to EN), on LINE and WhatsApp.
- **Done:**
  - one text, `PADLOCK_RETURN_TERMS` in `services/padlocks.ts`;
  - the return-day LINE card uses it;
  - My rental shows it under the padlock code for running rentals. That is the page every WhatsApp message opens ("Details"); the WhatsApp template text itself is Meta-approved and unchanged.
- **Checked:**
  - `test:return-day-card` 63;
  - `test:my-rental-link` (Playwright TH/EN, none on finished rentals);
  - reminder and WhatsApp tests;
  - tsc;
  - the card was rendered in TH/EN and looked at.
- **Deploy:** DA backend.

## 2026-11-26 — Special rate: several days conditions (exactly / at least / at most)

- **Ask:** add "ไม่เกิน" (at most) to the campaign's number of days, and allow several conditions at once (e.g. at least 7 and at most 7), more than two if needed.
- **Bot `d84aba9`:**
  - `dayRules` is a list, all of which must hold;
  - `validateCampaign` refuses conditions that leave no length;
  - `specialDatesProblem` holds rentals to the range;
  - legacy `lockDays` / `lockDaysMode` still read as one rule.
- **Website `ee562ae`:**
  - admin rows with "+ เพิ่มเงื่อนไขจำนวนวัน" and a ✕ per row (up to 10), with a live sentence and a conflict warning;
  - the calendar blocks return days past the maximum;
  - the customer text is TH/EN.
- **Checked:** Bot 927/927, website 483/483 (including VM tests of the page's own functions).
- **Deploy:** Bot first (it accepts both shapes), then the website.

## 2026-11-25 — Override history, offline header-guard test, demo page shut, Bot server.js split

- **Ask:** do four of the audit recommendations: shut index-demo.html, keep the owner's clash overrides and show them in the app, make header-guard run without credentials, split the Bot's server.js by flow.
- **DA `7c84969`:**
  - every owner override is kept in `clash_overrides` (migration 033), after the save succeeds;
  - Booking → "ประวัติข้ามคิว" is shown to the owner's login only;
  - `test:clash-override-log` checks it, with and without a database.
- **DA `5ba0b85`:** `test:header-guard` uses an in-memory sheet; the full DA suite is 180/180.
- **Website `ae20fbc`:** `index-demo.html` has noindex and a TH/EN demo banner, and sends nothing: no Sheet row, payment link, LINE card, contract or chat message.
- **Bot `d44d9eb`:**
  - `src/server.js` (10,942 → 7,424 lines) is split into `src/routes/payment.js`, `identity.js` and `contract.js`, code unchanged;
  - `server.js` mounts each route group where it was registered;
  - the Express stack is identical (221 layers), TypeScript checkJs finds no undefined names, and 24 requests answer the same on the old and new server;
  - tests read the source through `test/helpers/server-source.js`;
  - `npm test` 926/926.
- **Deploy:**
  1. DA backend (migration 033 runs on start);
  2. staff app web/OTA (history screen);
  3. Bot;
  4. website.

## 2026-11-25 — Full audit: queue clashes, TH/EN, recommendations (DA `6f25107`, `042e1cb`)

- **Ask:** check the website, the Delivery App, the Bot, the LINE cards and everything else in detail, for both languages; fix what is wrong; check queue clashes (the shop moves bookings in the DA); recommend what to add or remove.
- **Queue clashes:**
  - every Booking Log write goes through `GuardedBookingRepo`;
  - fixed: an owner's over-the-queue staff extension was refused by the guard once paid (the money was in and the date stayed), and now applies under the owner override;
  - fixed: special-rate rows are checked when moved or widened after placement.
- **TH/EN:**
  - fixed: two Thai-only errors on the customer time/place page;
  - LINE cards (DA and Bot), /c/ pages, the trip page, emails, website `index.html` and its subpages were checked and are bilingual.
- **Website `7ea5f8c`:** fixed: `payment-failed.html` retry with no history sent customers to `index-demo.html`; it now goes to `index.html?myRental=<code>`.
- **Open risk (not changed; owner's decision):** Guest Mode endpoints (`/api/public/bookings/*`: done, proofs, run confirmation) have no login; anyone with the app headers can tick or untick a job done (which also sends the refund review card to the shop admins) and upload or delete proof photos.
- **Checked:** DA full suite 178/179 (header-guard needs Sheets credentials, as before), backend and frontend tsc clean, Bot 918/918, website 478/478.
- **Also not changed:** `index-demo.html` is public, has no `noindex` and still submits rentals to the sheet.
- **Deploy:** DA backend (`042e1cb`), then the website (`7ea5f8c`).

## 2026-11-25 — WhatsApp now mirrors every LINE customer card (DA `3816f9d`, Bot `75bfbe5`)

- **Ask:** check again for missing event cards, and make WhatsApp exactly what a LINE customer receives.
- **Audit:** every customer-facing LINE push in the Delivery App and the Bot was mapped.
- **Added:** 26 Utility templates (48 in total), each wired where its LINE card goes and before any LINE-only exit, so a WhatsApp-only renter gets them.
  - **Trip:** almost there (minutes), at the door, delivered, balance due, equipment collected, pickup photo, overdue return update, changing driver, request cancelled, delivery and return photos, return pickup time, delivery details.
  - **Rental:** date change proposed or withdrawn, rental cancelled, choose games, games saved, payment request or summary, manual reminder, device swap, extension cancelled, details received.
  - **From the Bot:** unpaid reservation, identity verification, agreement ready, deposit lowered, booking revised, website choices.
- **Staff send buttons:** they now report success when only WhatsApp reached the customer.
- **Links:** links off `app.ajgamerental.com/c/` use a signed, AJ-only redirect.
- **Not sent on WhatsApp:** LINE-only flows (account link, slips sent in chat, chat replies) and the marketing review card.
- **Checked:** `test:whatsapp-rental-events` 33, the Bot test, Bot suite 918, DA full suite except header-guard. No real WhatsApp was sent.
- **To enable:**
  - submit the 26 templates in `delivery-app/docs/WHATSAPP-TEMPLATES-2026-11-25.md` and set each `WHATSAPP_TEMPLATE_<EVENT>` after approval;
  - set `WHATSAPP_BOOKING_NOTIFICATIONS=true` on both the Delivery App and the Bot (plus the payment method in Meta and KYC in Gupshup);
  - test with the shop's own number first.
- **Deploy:** DA backend first, then the Bot (the Bot only calls the new endpoint when its switch is on).

## 2026-11-25 — WhatsApp: the six missing booking events wired (DA `5f521a7`)

- **Ask:** after reviewing the WhatsApp code, add the six events the sender lacked.
- **Added:** `services/whatsappRentalEvents.ts` sends through the existing `notifyBookingOnWhatsApp`, so consent, STOP, once-per-key and the off switch all apply.
  - **`paid`:** new money on an existing booking.
  - **`schedule_updated`:** the customer's own handoff edit, or a modification.
  - **`delivery_driver_at_shop`:** fresh GPS within 200 m of the shop.
  - **`extension_requested`, `extension_confirmed`, `extension_expired`:** sent whether or not the renter has LINE.
- **Review fix:** a return's "on the way" was sent together with "driver assigned" because `ON_GOING` is acceptance. It now waits until the driver moves 300 m.
- **Checked:** `test:whatsapp-rental-events` (21 checks), including the real sender on local Postgres with Gupshup faked. The DA full suite passes except header-guard. No real WhatsApp was sent.
- **Live status:** nothing changes until the env switch is on and Meta has approved each event's template (`WHATSAPP_TEMPLATE_<EVENT>`). See Delivery App `SHARED-WORKSPACE.md` → "WhatsApp booking updates" for the full list and the remaining activation steps.
- **Deploy:** DA backend.

## 2026-11-25 — Staff extension offer: readable copy text (DA `e44c5cf`)

- **Ask:** the copied extension-request text was 11 lines run together. Split it into sentences and blocks, add emoji, in TH and EN.
- **Change:** `staffExtensionDetails().message` is built by `staffExtensionMessage`. It has five blocks separated by blank lines:
  - the title;
  - rental ID, customer and device;
  - days, original return and new return;
  - payment method, amount and deadline;
  - "👉 View details and pay here:" with the signed link.
- **Unchanged:** `rows`, `title` and `deadlineText`, which feed the signed summary page.
- **Checked:** `test:extension-stale` asserts the block layout. The DA full suite passes except header-guard.
- **Deploy:** DA backend.

## 2026-11-25 — Usage guide for unit AJ2 (a PS4) found through Inventory (DA `adf2547`, tests `b28f6f6`)

- **Report:** "ส่งวิธีใช้งาน" on AJ2's delivery card said no guide existed, although the PS4 guide is there.
- **Cause:** guides matched only the booking's device name and code, and "AJ2" doesn't say PS4.
- **Fix:**
  - Each rented unit code, including a bundle partner's, adds Inventory's `deviceName` and `category`, placed right after the code so guides keep the rented order (`inventoryDeviceNames`).
  - `GuideSenderDeps.units` defaults to `inventoryUnitNames()`. A failed read only leaves those names out.
  - Covers the queue and Booking Log buttons, the automatic send at delivery close, and the customer's My rental page.
  - `GET /api/usage-guides/booking/:rowIndex` also returns `devices`, so the "no guide" dialog names what was matched or says which guide is switched off.
- **Tests:**
  - `test:usage-guides` adds AJ2: alone, any case, bundle order, unknown code, through the sender with and without Inventory, and with an Inventory failure.
  - `test:special-rate` and `test:booking-line-status` were red at `0d64f08` before this change. They were asserting pre-refactor code shapes from `b83cd56` (the extension submit quote moved into `extensionQuoteForContext`, which still adds `specialPerDay`) and `70cc240` (`withBookingChannels` wraps `withLineLinked`). Both are updated to check the same behaviour.
  - DA full suite passes except header-guard.
- **Deploy:** DA backend, then the staff app web build/OTA (the dialog wording).

## 2026-11-23 — Active-trip ETA: always shown, counted down live (DA `f94587c`)

- **Ask:** show a time even without a fresh route, updated in real time from the actual position, instead of hiding it.
- **`tripLive` tiers:**
  1. The fresh `liveRoute` (at most 5 minutes old).
  2. Otherwise the last `liveRoute` worked out from the same fix (`fixAt` equals the current fix, up to 60 minutes), counted down.
  3. Otherwise `estimateEta` from the current fix, at city speed, measured from the fix time.
- **Estimates:** tiers 2 and 3 set `etaApprox` and never show less than 1 minute. They never use `job.eta`, the customer's promise.
- **New fields:** `etaAt`, `etaApprox`, `locationAt`.
- **App:**
  - `tripEtaText(trip, now)` counts down from `etaAt`.
  - An estimate reads "ประมาณ" and is shown in amber. When the position is more than 3 minutes old, it adds "ตำแหน่งล่าสุด HH:MM".
  - `TripEtaLine` re-renders every 10 seconds, on the card and in the map popup.
- **Checked:**
  - `test:trip-live` (46) and `test:live-route` (19).
  - Rendered through react-native-web and Playwright at 390 px: the time went from 6 to 5 minutes without a refresh.
  - DA full suite passes except header-guard.
- **Deploy:** DA backend, then the staff app web build/OTA.

## 2026-11-23 — Active-trip ETA now the shop's live route, never the customer's promise (DA `ea72c33`)

- **Report:**
  - On AJ-20261111-R0039, a return on its way back, the card said "in 3 minutes" while the map said 28. A later look said 2 minutes against 20.
  - `tripLive` counted down `job.eta`. On a return that is the time promised to the customer at pickup, which never moves.
  - The card's km was straight-line; the map's is road distance.
- **Fix:** `job.liveRoute` is the driver's road route with traffic to the current stop: the pickup, the drop-off, or the shop on a swap's way back.
  - Refreshed in `refreshJobUnlocked` every 90 s, from a fix at most 3 min old.
  - Reuses `job.route` / `job.returnRoute` when they are newer.
- **Readers:**
  - `tripLive` shows it only while it is at most 5 min old and for the same driver and stop; otherwise no time.
  - `staffMapState` takes its minutes and km from it.
  - `staffArrivalEta` prefers it.
  - `sendOverdueReturnEta` reuses it for the same fix; otherwise its own route request becomes the live route, so there is one route request per look.
- **Checked:** `test:live-route` (19: the R0039 case through `refreshJob`, the promise left untouched, card and map equal, the 90 s cadence, a stale fix, the overdue card, completion clears it) and `test:trip-live` (39). Updated `test:staff-arrival-alerts`. The DA full suite passes (177, except header-guard).
- **Deploy:** DA backend only.

## 2026-11-23 — Live clock on each active-trip card (DA `beb35b1`)

- **Ask:** a real-time HH:MM:SS clock, clearly visible in the top-right corner of each called-trip card.
- **How:**
  - `TripClock` in `ActiveTripsBar` has its own 1-second interval, so the list itself still re-renders only on its 20-second refresh.
  - `tripTimer` / `elapsedClock` (in `utils/tripLiveText.ts`) count from `driverAcceptedAt`. While there is no driver they count from `calledAt`, shown in amber with the label "รอคนขับ".
  - Hours run past 24 rather than wrapping.
  - The start line now shows only the clock time.
- **Layout:** the customer name and rental ID wrap under the leg badge, so on a phone the clock never cuts the ID.
- **Checked:**
  - `test:late-driver-change` (63) and `test:trip-live` pass.
  - Rendered the real component through react-native-web and Playwright with stub data, at 960 px and 390 px: the clock went from 00:28:13 to 00:28:15 in 2 s, and the ID was fully visible.
  - The DA full suite passes except header-guard.
- **Deploy:** the staff app web build/OTA only. No backend change.

## 2026-11-23 — Late drivers changed automatically; trip and card times (DA `e115734`)

- **Ask:** change the driver when they are late: not moved from where they took the trip for 10 minutes, or not within 4–7 km of the shop after 15 minutes. Show when the driver took each trip (active-trips cards and the job detail, plus the date the trip was called) and when each customer card was sent. The customer's driver-change card should just say the driver is changing.
- **Rules (Lalamove only, `ON_GOING`):**
  - `job.driverWatch` pins the first fresh fix (≤ 90 s) for each driver; `movedAt` is set once they are more than 300 m from it.
  - 10 min not moved: `driver_late` warning to the shop.
  - 15 min (Lalamove's change window, so a 10-minute change is not possible): change if still not moved, or if more than `DISPATCH_AUTO_CHANGE_RADIUS_KM` (default 4) from the pickup. The pickup is the shop on a delivery and the customer on a return. Never within 500 m of the pickup.
  - At most 2 automatic changes per trip (`autoDriverChanges`); after that the shop gets a `driver_late` alert to decide. A refused change sets `failedAt` (no retry for that driver) and alerts the shop.
  - `DISPATCH_AUTO_DRIVER_CHANGE=off` turns it off.
  - Lalamove's status can lag, so a driver at the customer can still read `ON_GOING`. The rules skip a driver once seen within 500 m of the pickup (`reachedPickupAt`), within 1 km of `job.to` (on a return only after moving), or with `gpsArrival`. "Not moved" needs at least 8 min (warning) or 13 min (change) actually watched. An existing `test:lalamove-dispatch` case caught this.
  - A staff "change driver" press that lands on a look that just changed the driver returns the changed trip instead of `driver_required`.
- **Code:** `changeDriverUnlocked` and the automatic change share `releaseDriver` (reason `DRIVER_LATE`). The shop sees "🔄 เปลี่ยนคนขับอัตโนมัติ" with the reason. `driver_late` is a popup kind.
- **Customer card:** "กำลังเปลี่ยนคนขับ จะแจ้งข้อมูลคนขับใหม่ทางแชทนี้" / "Your driver is being changed. The new driver's details will follow in this chat."
- **Times:** `tripLive` adds `driverAcceptedAt` and `calledAt`. New `sent.driverDetailsAt` and `sent.nearAt`. The active-trips card shows the start time and elapsed time. The tracking modal shows the called date, the accepted time, elapsed or total time, and the change count, plus a sent time on each card row.
- **Checked:** `test:late-driver-change` (57 checks: the rules, whole trips through `refreshJob` including the limit, a refused change and the off switch, both cards, the time formatting). DA full suite and both `tsc` runs.
- **Deploy:** DA backend, then the staff app web build/OTA as usual. No new secrets; the two env vars are optional.

## 2026-11-22 — Rental Terms 2026-11-22 (clause 4); terms window no longer reloads (Bot `dd44d0d`, website `b4f0e32`)

- **Terms:**
  - New shipped version `2026-11-22`, effective 2026-11-22 12:35 +07:00. Clause 4 (damage, loss or defects) uses the owner's Thai wording, with English to match. It allows up to 3 business days to check a fault found at return, with the deposit refund pending the result and no automatic extension.
  - `2026-10-20` stays as `DELIVERY_TIMING_RENTAL_TERMS_VERSION` for renters who accepted it.
  - The live sheet was on 2026-10-20, so no admin-published edits are superseded.
  - The website reads the version from `/api/rental-terms`, so open pages ask renters to accept again.
- **Terms window:** `render()` runs on every data refresh and called `renderInfoModal()`, which replaced the body (a new terms iframe) each time. It now writes only when its html changes; the close function clears the record.
- **Deploy:** Bot, then website.

## 2026-11-22 — Shop alerts: goods arriving in about 5 minutes, and arrived (DA `7b2ea67`)

- **Ask:** notify the admin only, on PC and mobile, when goods are about 5 minutes away and when they have arrived, for deliveries and returns.
- **How:**
  - Two new `StaffAlertKind`s, `arriving_soon` and `arrived`, sent through the existing `notifyStaff`: Expo push to phones, web push to PCs, and the in-app feed.
  - The dispatch poller (every 30 s) runs `alertStaffArrival` on each refresh.
  - The target is `job.to` while `PICKED_UP` (the customer on a delivery, the shop on a return), or `job.from` on a swap coming back. The swap's customer stop is announced when `swapReturning` is set, if GPS has not already done so.
- **Rules:**
  - "Soon" fires at ETA ≤ 5 min, or a fresh fix (≤ 90 s old) within 1 km.
  - "Arrived" fires at a fresh fix within 150 m.
  - Each fires once per trip (keys in `job.staffAlerts`). "Arrived" also marks "soon" as done.
- **ETA:** a return's ETA to the shop is asked once a minute, within 8 km, into `job.staffEta`. It never goes into `job.eta`, which is the customer's promised time read by the overdue-ETA card. Writing to it broke 5 `test:lalamove-dispatch` checks, which are now passing.
- **Completed alerts:** a return already announced as at the shop skips its "completed" alert. A delivery still gets "ส่งสำเร็จ" at handover.
- **Checked:** `test:staff-arrival-alerts` (28 checks: pure rules plus a whole delivery and a whole return through `refreshJob`), `test:lalamove-dispatch` 458, `test:device-swap`. The DA full suite passes except header-guard.
- **Deploy:** DA only (backend; the frontend change is a type only).
- **PCs:** a PC shows the alerts only when the browser allows notifications for the app.

## 2026-11-21 — Verify Beam checkout from the delivery tracking page

- The delivery card was caching Beam links by the amount and channel. Card and e-wallet links previously used the booking-site return page, so the Bot applied the booking site's ten-minute lifetime.
- Trip Pay now opens the Delivery App's checkout route, checks the live balance and provider status, and renews expired links. New delivery links use their own return page. A successful payment is reconciled using its rental reference before the app offers another checkout.
- The shop-provided receipt from the incident was verified and reconciled to the existing rental. The real trip showed a zero balance and the payment route reported paid in both languages. The scoped repair was removed after verification.
- Delivery App `586338d`, Bot `114e8bc`. Existing website checkout and extension expiry use their own payment windows.

## 2026-11-21 — Extension payment windows expire after ten minutes

- Delivery App reads the same deadline for the extension hold, the payment countdown and expiry. New Beam checkouts get the deadline as an absolute timestamp from the app (Bot `9c6d8da`, Delivery App `dbd2512`).
- An unpaid extension releases its extra days at the deadline. The expiry sweep sends a bilingual LINE card with a new-request button, retries temporary failures with the same LINE retry key, and checks Beam for payment before notifying.
- Existing bank-transfer extensions still holding a slot move to the same ten-minute window. A verified payment timestamp inside the window can be reconciled if confirmation arrived late, with the normal queue guard before changing the return date.
- Tested live customer page copy in both languages and confirmed PS5-17 no longer has the pending one-day extension on 3 Dec; the original return on 2 Dec remains in the queue.

## 2026-11-21 — Extension offered days over a full queue (DA `81c977a`)

- **Case:** PS5-3. The customer returns on 22/11 and the next rental starts on 23/11, yet the extension page offered up to 30 days.
- **Cause:** `dateDay` read only a bare `dd/mm/yyyy` or `yyyy-mm-dd`. A start with a time ("23/11/2026 10:00"), a sheet apostrophe, or an ISO time read as null, so the row was skipped. This affected both `extendableDays` and the save-time clash guard (`bookedDays`/`heldDays`).
- **Fix:**
  - `dateDay` accepts those forms.
  - `extendableDays` treats a live row on the unit whose start still cannot be read as starting at the return day (offers 0 days).
- **Checked:** `test:extension-queue` now has these cases. The DA full suite passes except header-guard.
- **Deploy:** DA only.
## 2026-11-21 — Direct Beam checkout and extension PromptPay

- Console Pending and its email preview can copy either the private rental summary or a direct Beam checkout link with the selected payment method. The latter opens the provider after checking the current rental, queue hold and price. Regular rentals require the live queue. Campaign rentals use the saved campaign and the Bot checks its hold. Opening a link does not settle the booking.
- The verified Beam webhook uses the original Rental ID for Booking creation. With a conflicting booking, the existing pending/reconciliation workflow applies.
- The Delivery App extension form adds no-fee Beam QR PromptPay in Thai and English. Its checkout uses the extension request reference. Verified payments recheck the assigned physical units before changing the return date. The Beam return pages show the extension reference and the right language. Company extensions keep the agreed bank-transfer option.
- Browser fixtures covered both copy buttons, both languages, mobile and desktop checkout, sold-out and already-paid rentals, and missing authoritative queue data. No real customer payment was used for QA.

## 2026-11-21 — Console Pending payment links and extension availability

- The staff picker on Console Pending and its email preview copies the rental's private payment page with `pay_method` set to the selected channel. The page validates the choice against the server quote, scrolls to payment and keeps the normal queue check and customer confirmation.
- The Bot's signed pay-later preview supports a link-only response for unpaid rentals, including rentals without an email address. This does not send email or create a Beam checkout.
- Delivery App extension limits now follow the assigned unit, including campaign rentals, all held days covering or following the return, and bundle devices. Unavailable dates are refused again on quote, create, edit, payment and application.
- Public queue verification: PS5-3 was held Nov 19–22 and the next booking starts Nov 23. Browser QA for preselected payment methods used synthetic rentals in Thai and English at mobile and desktop widths.

## 2026-11-21 — Special-rate countdown; checkout closes with the 10-minute hold (website `8cce31b`, Bot `cfacfac`)

- **Owner's ask:** a 10-minute payment window, synced with the calendar's hold; a campaign never tied to the device queue.
- **Already in code:**
  - Stock checkout holds are capped at 10 minutes (`BOOKING_HOLD_MINUTES` ≤ 10).
  - Special holds are 10 minutes (24 h for Wise).
  - Special mode skips the stock queue on the website calendar and gate, in the Bot's holds, and in DA unit checks (`!item.specialRate`).
- **Website:** `lockOrderSlot` and `demoHoldCountdownHtml` now run at a special rate too. The countdown text says the payment page closes at the same time.
- **Bot:**
  - `createBeamPaymentLink({ lifetimeMs })`. The booking site's checkout link (payment-success return, not `deliveryAppPayment`, not an extension) and the pay-later page's link expire after `bookingHolds.ttlMs` instead of 48 h.
  - Delivery-app links and extensions keep 48 h.
  - The special hold's fallback expiry is 10 min.
- **R0066** (`?pay=AJ-20261121-R0066`): made while the customer's page had lost the special token, so it is a normal-rate rental. Its pay-later page checks the stock PS5 queue, which is full. The `?pay=` link needs the email's private `t` token, so it does not open without it (by design).
- **Deploy:** Bot `cfacfac`, website `8cce31b`.

## 2026-11-21 — Special rate lost after the LINE round trip (website `15e14f5`, Bot `21c5508`)

- **Symptom:** the same customer's next screenshot showed the normal PS5 calendar ("In progress · retry in 9 min" on 21–28/11), not the special one.
- **Cause:** the special token lived in `sessionStorage` (one tab). LINE connect returns in a new tab with only the booking draft, so the page was the normal site with the special dates, against a full PS5 queue.
- **Website:**
  - The token is also kept in `localStorage` (`aj_special_rate_device_v1`) until the link's `expiresAt`.
  - It goes in the LINE booking draft (`specialToken`) and is restored from it.
  - A remembered token whose link is used, expired, revoked, invalid, closed or past its start day is dropped quietly (no error banner on a later plain visit).
- **Bot:** `publicView` counts the link's own live hold as the customer's from any browser (it used to say "full" to the same customer in a second browser).
- **Deploy:** Bot (`c229261` → `21c5508`) and website (`d63f05c` → `15e14f5`).

## 2026-11-21 — Special rate: a returning customer could not pay (Bot `c229261`, website `d63f05c`)

- **Cause:**
  - The returning-customer check sets `state.calc.ret` (and the review ticks can stay on).
  - At a special rate these give no discount and their checkbox is hidden, but `bookingStructured` still sent them as `returningCustomer`/`reviewGoogle`/`reviewFacebook`.
  - The Bot's booking context refused the booking with `special_no_discounts`; the customer saw "Unable to open the payment page".
  - The same tick changed `rentalSignature` after step 3, so `ensureRentalCode` threw `rental_details_changed`: the English WhatsApp button showed "could not open WhatsApp".
- **Bot:** at a special rate the three flags are cleared before `specialPricingProblem`, on booking and on a pay-later edit. Real discount rows are still refused. Customers on an older page are covered by the Bot alone.
- **Website:**
  - At a special rate the flags are not sent, not part of the signature, and not a confirmed-rental change.
  - The signature reconcile accepts an older saved signature that differs only at positions 9–11.
  - A special refusal at payment opens its own message.
  - The English contact step says LINE/WhatsApp are optional.
- **Deploy:** Bot first (this unblocks the customer even before the website), then the website.
- **Also open:** the campaign still reads full (`remaining 0`). Check the Admin links for another link holding or paid in `sp-mwps8o66`.

## 2026-11-21 — Special-rate customer could not pay: the campaign's unit was taken (website `15b2395`, Bot `40fb74d`)

- **Case:** link `g0wJ…` (campaign `sp-mwps8o66` "GTA6 22nd Nov", 1 unit, start fixed on 22/11, at least 7 days).
  - The link itself is valid.
  - `/api/special-rate/:token` reported `remaining 0, full true` from 09:41 to at least 09:54, well past a 10-minute hold.
  - So another link in the campaign holds the unit (a Wise hold lasts 24 h) or has paid, or the customer kept retrying.
  - The page showed "Unable to open the payment page" on top of the special-rate message.
- **Bot:**
  - `createLink` returns `campaignFull`, `units` and `holders` (note, paid or held, `holdUntil`).
  - `adminView` links carry `holdUntil`.
  - `releaseHold` sets the hold's `until` to 0 (a late payment is still picked up by `settle`), via `POST /api/admin/special-rates/links/:id/release`.
- **Website:**
  - Admin links show "กันเครื่องถึง …" and a "ปล่อยเครื่อง" button (with a confirm warning).
  - Creating a link into a full campaign alerts the shop with who holds the unit.
  - `data-sp-release` and `data-sp-links-toggle` were missing from the special tab's click selector. This means the "ดูทั้งหมด" button from `689ff3e` did nothing; both are now wired.
  - `launchDemoBeamPayment` returns quietly on a special refusal, whose modal already explains.
- **Deploy:** Bot, then website.

## 2026-11-21 — Calendar showed free days that were not (website `de846c7`, Bot `e48f60c`, DA `788839b`)

- **Symptom:** the PS5 calendar showed every day "ว่าง". A moment later the same days showed "ไม่ว่าง".
- **Cause:** when the Bot is slow (the website hedges after 6 s) or the delivery app fails (inside the Bot), the queue comes from the sheet's Apps Script. That copy lists a LOCKED unit (PS5-7, -16, -17) as a bare status with no bookings, and the website rule only rejected END, so locked units read as free every day. The real queue then replaced it.
- **Website:**
  - `rowAvailableForRange` rejects `/lock|ล็อค/`.
  - A sheet payload (`_ajSource` `sheet`, or `apps-script` from the Bot) is never cached to localStorage.
  - The Bot is asked again up to 4 times (4 s, 8 s, 12 s, 16 s).
- **Bot:**
  - `holdLockedRows` holds the sheet's LOCKED rows from today for a year.
  - A calendar read when the app fails keeps the app's recent answer (`_ajKept`, at most 15 min old) instead of overwriting the cache with the sheet's.
  - `requireFresh` (the final check before payment) never takes the kept answer.
- **DA:** the Booking picker shows a locked unit as just "🔒 ล็อค".
- **Not changed:** the Apps Script itself (not in either repo). It still ignores unpaid-request and checkout holds, so it remains a stand-in only.
- **Deploy:** website, Bot, DA (any order).

## 2026-11-21 — Promotion off per model; special-rate admin folds; game catalogue stays fresh (website `689ff3e`, Bot `a77b52c`, DA `d145f74`)

- **Rental promotions:**
  - Each campaign has a tick per model. Under "all devices", an unticked model is saved in `excludedDeviceKeys` and keeps its normal price.
  - It is honoured by the website `promotionFor`, the quick quote, Bot `promotionFor`/LIFF, and DA `rentalPromotionFor`.
  - Fixed prices per model had been saved under the key `undefined` (wrong data attribute). They are now saved under the model's key.
- **Special rates admin:**
  - Campaigns are folded `<details>`, newest first. A new campaign opens and scrolls into view.
  - The links card sits above the campaigns and shows only the latest link until "ดูทั้งหมด".
- **GTA6 missing in a customer's LINE browser:**
  - The catalogue (Gist `ajgame-data.json`) loaded once per page. A picker kept open since before a game was added never re-read it.
  - The picker now reloads the catalogue on `AJ_PICKER_OPEN` when it is over 60 s old, and when the page becomes visible again when it is over 2 min old. A failed load retries up to 3 times.
  - Catalogue saves are serialised and three-way merged against the latest Gist copy, so a stale admin device cannot drop games added elsewhere.
  - `gamePickerVersion` is now 20261121-1.
- **Deploy:** website, then Bot, then DA (DA only reads `excludedDeviceKeys`; no migration).

## 2026-11-20 — Locked units selectable by the shop in the Booking form (DA `0d1954a`)

- **Cause:** `groupInventoryUnits` (sheet) and `pgInventoryRepo.groupUnits` sorted units into active and END only. LOCKED units went to neither, so the Booking device picker (fed by the grouped inventory) never listed PS5-16/PS5-17.
- **Fix:** groups carry `lockedUnits`, which are kept out of `activeUnits`/`totalUnits`. `BookingLogScreen` lists them with a 🔒 label ("ร้านเลือกได้ ลูกค้าจองเองไม่ได้").
- **Customers unchanged:** the website calendar (`publicAvailability` holds locked units), My rental date change/extension (`startDayOptions`, `findUnitForDates`), and website/LINE requests (`unitForNewBooking`, `detectDeviceCode`) still never pick a locked unit.
- **Deploy:** DA only.
- **Checked:** DA full suite passes except header-guard. Seven DB tests had failed only because Postgres stopped mid-run; they pass when rerun.

## 2026-11-20 — Confirmation email layout, swap trip back to the shop, days on the shop card, customer email on the Booking card (Bot `df09708`, DA `97adb33`)

- **Deploy:** Bot `df09708` first, then DA `97adb33`. Without the Bot, stops carry no `delivered` flag and the swap trip never switches to the return leg.
- **Email:** the rental-confirmation table now splits label 40% / value 60% with `table-layout:fixed`, and labels wrap. The campaign row spans the full width. A long special-rate label squeezed every value.
- **Swap trip:**
  - The Bot's `summariseOrder` reports `stops[].delivered`.
  - The DA sets `job.swapReturning` when the middle stop is delivered. ETA, staff map and tripLive (`to_shop`) then head to the shop.
  - The customer's near/arrival cards are skipped, and the public track page shows "arrived".
  - Auto-close stays at COMPLETED (back at the shop) → `completeSwap`.
- **Shop booking card:** "จำนวนวันเช่า" (booking days, else the date span).
- **Booking card:** `GET /api/bookings/:rowIndex/customer-email` (the request log's `ข้อมูลจอง.email`, else the profile email) feeds `CustomerEmailLine`; tap to copy. It loads only when details are opened.
- **Checked:** DA full suite passes except header-guard; `test:device-swap` 12; Bot 899.

## 2026-11-20 — LOCKED unit leaked to a customer date change (fixed); swap trip hand-over wording (DA `f6a6bbe`)

- **Deploy:** DA `f6a6bbe`, after website `85f361e`, Bot `4b4aa82` and DA `740532e`. No Bot or website change in this one.
- **Incident:**
  - PS5-16 was LOCKED, yet AJ-20261120-R0064's date change (28/11–05/12) was moved onto it.
  - Cause: `findUnitForDates` looked for another unit of the same model and skipped only END units, not LOCKED ones.
  - The website calendar was already correct (`publicAvailability`).
  - **R0064 is still on PS5-16.** The shop must move it by hand.
- **Fix:**
  - `isLocked`/`offerable` in `bookingExtrasService`, used by `findUnitForDates`, `unitForNewBooking` and `startDayOptions`, and in `consolePendingService.detectDeviceCode`.
  - A customer's own unit is not used either once it is locked.
  - Staff paths opt in with `allowLocked`: the Booking save `unitClash`, queue-resume and `agentTools`. Even there, no automatic switch onto a locked unit.
- **Not covered:**
  - Extending a rental that already sits on a unit locked later (the unit is with the customer).
  - The Apps Script availability fallback, used when the DA is down.
- **Swap trip:**
  - The delivery cards (requested, driver, picked up, near) carry "🔁 งานเปลี่ยนเครื่อง" in TH/EN: have the current device ready and hand it to the driver.
  - The driver's note says to bring it back to the shop.
- **Checked:** DA full suite passes except header-guard; `test:console-pending-unit-by-dates` 6; `test:device-swap` 12.

## 2026-11-20 — PS5 Pro guide, PS5 placement picture after the guide card, clearer swap card/email (website `85f361e`, Bot `4b4aa82`, DA `740532e`)

- **Deploy order:**
  1. Website `85f361e`, which hosts `assets/usage-guides/ps5-placement.jpg` and its preview.
  2. Bot `4b4aa82`.
  3. DA `740532e`.
- **Usage guides:**
  - `followImages` per guide: LINE image messages sent right after the card, in the same push, once the device is delivered.
  - Sent once per rental (`usage-guide-images:` marker).
  - If staff sent the card earlier, closing the delivery sends only the pictures.
  - New default guide `ps5-pro`. PS5 Pro used to match the PS5 guide; the `ps5p` match word catches codes like PS5P-1.
  - Saved settings are seeded once (`seeded`), so a removal by the shop sticks.
  - Thai, English and company renters alike: the image is bilingual and the recipient comes from `lineUserIdForBooking`.
- **Swap card/email:**
  - In one sentence: what happens, when, the padlock, the cost (or "no extra charge"), and what to have ready.
  - The email has no emoji.
  - Bot `sendCustomerEmail` now turns non-BMP characters in the HTML into references; emoji had arrived as "?" in Gmail through the Apps Script.
- **Swap trip dispatch (owner's question):** one Lalamove order, shop → customer → shop. Grab is refused.
- **Checked:**
  - DA full suite passes except header-guard (sheet-tables-pg-sync failed only in parallel; passes alone);
  - `test:usage-guides` 11; `test:device-swap` 11;
  - Bot 898.

## 2026-11-20 — Swap email and My rental history; swap modal fix; Inventory LOCKED (Bot `065104b`, DA `cc61b77`)

- **Deploy:** Bot `065104b` first (new endpoint `/api/integrations/delivery-app/device-swap-email`), then DA `cc61b77`. No website change.
- **Swap email:**
  - `applySwap` asks the Bot to email the renter: the card's lines in their language, the amount and its payment link, the new padlock code, and the My rental link.
  - Once per swap (durable key). The address comes from the booking record; the profile email is used only when the record has none.
  - The result and the shop alert say whether the email went.
- **My rental:** each rental card (active and past) has "🔁 ประวัติการเปลี่ยนเครื่อง / Device changes":
  - each swap's title, day, trip (or "paid by AJ"), extra or refund, new padlock and status, in TH/EN;
  - a "📷 photos" link when the swap job has photos;
  - model names only, never shelf codes; cancelled swaps are not shown.
- **Swap modal bug (owner's video):**
  - Picking a model was undone at once: `load` depended on the parent's inline `onClose`, so every re-render of the Booking screen re-ran the reset effect.
  - Fix: `onClose` is now kept in a ref.
- **Inventory status:**
  - Available, Rented and Booked are the sheet's formula, so choosing them was never saved; only END was.
  - New status **LOCKED**: `publicAvailability` holds the unit for the next 365 days for customers (website and Bot `/check`). The shop view (Stock, `{ shop: true }`) counts its bookings only, and booking or swapping onto it still works.
  - The app offers อัตโนมัติ (clears a hand-set status, the formula returns) / 🔒 LOCKED / END.
- **Checked:**
  - DA full suite: all pass except header-guard;
  - `test:device-swap` 11; `test:my-rental-link` 245; `test:public-availability` (locked case);
  - Bot 897 (`device-swap-email` 4 new).

## 2026-11-20 — Device swap to another unit of the same model: photos, unit choice, new padlock (DA `f365135`)

- **Commit:** DA `f365135` (migration 029 runs on start). No Bot or website change. Deploy the DA only.
- **What it does:**
  - Booking → ⋯ → 🔁 เปลี่ยนเครื่อง now lists the customer's own model first ("เครื่องใหม่รุ่นเดิม"), every model with the units free for the whole rental, and lets the staff pick the unit.
  - Same model: the booking's charges are kept exactly. Only the trip is added, and only when the customer pays it. "ร้านออกค่ารถ" works for both kinds; it is the default for the same model.
  - Optional new padlock code. The swap job in the queue shows it, and the delivery card uses it.
  - When the swap job is done (by hand or Lalamove auto-close), `completeSwap` moves the booking to the new unit and the new padlock, once (`applied_at`). A clash is refused with the reason.
  - Until then `swapHoldRows`, through `withExtensionHolds`, holds the unit the booking does not carry yet, so the calendar and the website see it:
    - same model: the new unit, for the whole rental;
    - model swap: the old unit, until the swap day.
  - Swap-job photos are stored as `swap.<swapId>-…`. The swap job sees only its own photos, as delivery photos; the rental's own lists leave them out.
  - Edit the unit and padlock of an open swap from the modal or from the queue card button. A same-model swap with nothing charged can be cancelled. One open swap per booking.
- **Checked:** `test:device-swap` 10 (4 new, with real Postgres); DA full suite all pass except header-guard (sheet-tables-pg-sync only failed in parallel on the migration race; passes alone).

## 2026-11-20 — Slow app (memory leak in the Sheets cache, server timing), faster proof photos; full-queue review

- **Commits:** DA `69c89eb`; website `204bca6` (follow-up to `2c6e752`). No Bot change. Deploy the DA and the website, in either order.
- **Full-queue payment, review:**
  - Every caller of `ensureBookingHold` now throws `queueFullText`: "full for A – B, earliest start X". The callers are the order page's slot lock and countdown box, the step-3 handoff, the order-page update, and the payment link's save. They used to show `gate.message`, which could read "ready on 02/12" for a 02/12 start.
  - `nextReturn` in the "ready on" hint must now be after the requested start.
  - The server side already excludes the asking rental: the Bot passes `rental` to `/availability/check` and `freeUnitsFor` ignores its own request.
- **Slow app:**
  - `config/googleSheets` readCache only dropped an entry when its tab was written, so every distinct range stayed for the life of the process. That fits the slow GC near the 384 MB cap and the exit 134 on 05/11.
  - Fix: `cacheEntry`/`pruneReadCache`, a minute sweep (past max(ttl, STALE_MAX_MS)) and a cap of `SHEET_CACHE_MAX_ENTRIES` 400.
  - `services/serverHealth.ts`: a request timer (route shapes, 1-hour p95/max, `[slow]` log lines at ≥ 3 s), event-loop delay and memory, shown on the DbHealthCard ("เซิร์ฟเวอร์ · …").
  - `sheetTabMirror.timedPass`: owned tabs are read whole from Google every 10 min (`SHEET_TAB_OWNED_PASS_MS`); the others stay at 2 min.
  - **Next:** after deploy, read Profile → 🗄️ ฐานข้อมูล during a slow moment.
    - High heap or event-loop p99: the server itself. Render starter is 512 MB and 0.5 CPU; consider Standard.
    - One slow route: fix that route.
- **Proof photos:**
  - 1280 px at 0.68 (was 1440 at 0.7);
  - 5 parallel uploads (was 3);
  - builds without expo-image-manipulator: quality 0.5. The iOS minimum build 20260823 predates the resizer (1 Nov); such phones send full-size photos;
  - `[proof] … KB in … ms` per upload in the Render log (Apps Script time).
  - The Apps Script still does `setSharing` per file; sharing the folder once would save time, but needs a redeploy of the Apps Script.
- **Checked:** website tests 460; DA full suite all pass except header-guard (`test:server-health` 3 new; `test:my-rental-link` case 541 now uses `soon(2)`: it failed nightly on the UTC vs Bangkok day); tsc on backend and frontend.

## 2026-11-19 — Pay with a full queue: the reason shown, the customer picks new dates (website `2c6e752`)

- **What happened:**
  - A customer pressed Pay for AJ-20261119-R0262, PS5 02/12–11/12.
  - On the booking page they saw only "เปิดหน้าชำระเงินไม่สำเร็จ".
  - The emailed payment page then said "เครื่องอาจไม่ว่าง (พร้อมวันที่ 02/12)" and sent them to LINE.
  - Live queue: the only PS5 free around then (PS5-7) is held through 02/12, the other rental's return day. The DA and the website both hold the return day: the website's `normalizeAvailabilityRows` already stores the return day plus one. So 02/12 was really full and 03/12–12/12 was free.
- **Causes:**
  1. `launchDemoBeamPayment` had no branch for `booking_hold_conflict`, so the queue refusal fell through to the generic toast.
  2. `evaluateAvailability`'s `nextReturn` message showed a rental's return date that happened to fall on the start date, which read as "ready on 02/12".
  3. The payment-link page checked the queue with `state.calc.rentalCode` (the booking page's rental). The customer's own 10-minute request hold could therefore count against them.
- **Fix:**
  - `queueFullText`: "{device} คิวเต็มช่วง A – B แล้ว เช่า N วันได้เร็วสุดเริ่ม X (คืน Y)", with EN. A checkout hold by another customer, or a closed queue, keeps its own message.
  - `earliestFreeStart`: the same number of days, up to 180 days ahead, using `evaluateAvailability`.
  - Booking page: `showQueueFullPopup` adds a "เลือกวันเช่าใหม่" button (`data-queue-back-to-dates` → step 1) and LINE as a second option. The other failures now say whether the connection dropped, and that no payment was started.
  - Payment-link page: the popup has "เลือกวันเช่าใหม่" (`data-pay-resume-new-dates` → `openCalendar`) when the editor is ready. The field note points to "แก้ไขข้อมูล" under ช่วงเวลา.
  - `queueOwnRentalCode` and `withOwnQueueCode(r.rentalCode, …)` wrap the page's queue check and its `ensureBookingHold`.
- **Checked:**
  - Website tests 460, including the new `queue-full-message` (3) and a new same-day case for the link's own code.
  - The popup itself was not opened in a browser here (the local browser check was not permitted).

## 2026-11-19 — Device swap mid-rental: price difference, new confirmation card, round-trip ride

- **Commits:** Bot `aad6d82`, then DA `af8a0f6` (migration 028 `device_swaps` runs at start). **Deploy order:** Bot first, then DA. The DA's swap trip needs the Bot's leg `swap`. The app (frontend) ships with the DA web build; a native build is needed for the phone app.
- **Where:** Booking card → ⋯ เพิ่มเติม → 🔁 เปลี่ยนเครื่อง. Uses `DeviceSwapModal` and `/api/device-swap/:rowIndex/{options,fare,quote,apply}`.
- **Price** (`deviceSwapService.priceSwap`):
  - the new model's normal base fee for the rental's dates, with the booking's own discount flags, worked out by `bookingCharges`. In the shop's example, Viture Pro 2 had returning 10% and both reviews, and the old total was ฿2,826 (checked in the test);
  - plus the new deposit, the old delivery fee (it still covers the return), and the swap trip fee (paid by the customer in full; Lalamove 3-stop quote or typed by staff);
  - less paid so far: the booking's or the ledger's figure. If neither has one and the device was delivered, it counts as paid in full. Staff can edit it.
  - The result is the amount to pay, or the amount the shop owes back.
- **Apply:**
  - booking: `deviceCode` → a free unit of the new model, the `financialCorrectionJson` (source `device_swap`) price snapshot, and `paidAmount`;
  - a `device_swaps` row;
  - the customer's card (`deviceSwapFlex` = `paymentRequestFlex` + title and summary, TH/EN by `languageForBooking`) with a signed payment link for the net and the chosen method (bank, Beam, credit, e-wallet, or Wise for EN). With no LINE linked, the link is returned for the staff to copy;
  - an entry in the Rental Change Log (action `swap`) and a shop alert.
- **Ride:**
  - The swap trip is a queue job on its day: row 8,500,000 + seq, and it only appears on `/api/bookings` today, tomorrow and range, so no reminders are sent for it.
  - `GuardedBookingRepo` keeps its time, place and done state on `device_swaps` and never writes those rows to the Booking Log.
  - Dispatch quotes a `deviceSwap` booking with leg `swap`. The Bot quotes it as shop → customer → shop, and the order's recipients are the customer at the middle stop and the shop at the last. Grab is refused.
  - `taskDoneService` skips the handover time, the usage guide and the delivery cost for swap rows.
- **Known limits:**
  - The new unit is held in the queue from the moment the swap is sent, and the old unit is freed at the same moment. Staff should schedule the swap soon.
  - Not offered for company bookings, PS5 bundles, or cancelled or returned bookings.
- **Checked:** DA `test:device-swap` 6/6 (real Postgres, with a dispatch harness for the 3-stop quote and order); full DA suite all pass except header-guard (`test:handover-time` and `test:usage-guides` source checks updated); frontend `tsc`. Bot: 3 new tests in `lalamove-dispatch`; full suite 893.

## 2026-11-19 — LOGs and AJ Contract written to Postgres first (Phase 5.3e); home card "จองคิวเช่า"

- **Commits:**
  - Bot `958a5a0`.
  - DA `96e646d`. It also fixes Rental Payments (5.3d, `f733d5e`): only the written cells are sent, and the grid grows when a write passes its last row.
  - Website `4ab8f0e`.
- **Deploy order:**
  1. Bot `958a5a0`. Until the DA is deployed it gets 404 from the new route and keeps using Google.
  2. DA `96e646d` (migrations 026 and 027 run at start).
  3. Website any time.
  - With the DA first and the old Bot still running, the old Bot's direct writes make the DA re-read the tab after each one. Correct, but slower.
- **How it works:**
  - `DATA_SOURCE_LOGS_WRITE=pg` (needs `DATA_SOURCE_LOG_TABS=pg`) is in `render.yaml`.
  - The Bot wraps its Sheets client (`sheet-proxy.js`, outside `sheet-write-notice.js`). Values calls on `Line / WhatsApp LOGs` and `AJ Contract`, and deleting an AJ Contract row, go to the signed `POST /api/integrations/aj-rental/sheets`.
  - The DA runs them through its own client: reads come from the copy, writes go through `ownWrite`.
  - The route answers 409 `not_owned` when the DA does not own the tab. The Bot then uses Google for a minute.
  - A failed read falls back to Google. A write falls back only if it never reached the DA (ECONNREFUSED and the like). Otherwise it throws, so nothing lands twice.
- **Owned writes are cell-level (migration 027, `sheet_pending_cells`):**
  - Each waiting cell keeps its mode (RAW or USER_ENTERED) and its input. The Bot's `asSheetText` leading `'` is kept for the sheet and dropped in the copy.
  - The push sends only those cells: `values.batchUpdate` with `includeValuesInResponse`, then copies what the sheet shows (number formatting, formula results) back into the copy.
  - Formula columns are never overwritten.
  - `appendDimension` runs first when a write lands past the end of the grid. Before this, a push past row 1000 would have failed.
  - Append collisions use `looselySame` (formatting-tolerant, otherwise strict).
  - `deleteRows` waits for waiting cells to be sent, deletes the rows in the sheet, then shifts the copy.
- **Website:** the main red card says "จองคิวเช่า" / "Book Now". The white badge was "จองคิวเลย" / "BOOK NOW", which repeated the title; it is now "เริ่มที่นี่" / "START HERE".
- **Checked:**
  - DA: `test:logs-pg-write` 5/5 (includes the route over HTTP with the signature) and `test:payments-pg-write` 7/7; full suite 172, all pass except header-guard; `tsc` on backend and frontend.
  - Bot: `sheet-proxy` 7 new tests; 890 in total.
  - Website: 456 tests; checked TH and EN in Playwright.
- **Rollback:**
  - `DATA_SOURCE_LOGS_WRITE=sheets` on the DA. Waiting rows are sent first, and the Bot falls back on 409 by itself.
  - Or roll the Bot back alone: the DA then sees the old Bot's direct writes and re-reads the tab.

## 2026-11-19 — Rental Payments written to Postgres first (Phase 5.3d); FAQ "how do I verify my identity"

- **Commits:** DA `f733d5e` (+ log `719dc0b`); website `41fbdf6` (FAQ). **Deploy order:** Bot `78aa916` (if not yet), then DA `719dc0b`; the website any time.
- **Rental Payments (owner chose: start with this tab; nobody edits it by hand):**
  - `DATA_SOURCE_PAYMENTS_WRITE=pg` (needs `DATA_SOURCE_LOG_TABS=pg`), set in `render.yaml`; migration 026 (`sheet_tab_rows.sheet_pending`, `sheet_tab_state.version`).
  - `config/googleSheets` `invalidating()` asks `hook.ownWrite` first. RAW writes to an owned tab are saved in Postgres, marked `append`/`update`, and answered at once in Google's shape.
  - A push worker writes the rows to the sheet in order (`writeRangeDirect`), retries, and clears the mark only when the row is still what was sent. Marks survive a restart.
  - Pass every 2 min: waiting rows are ours; any other difference is taken from the sheet (old instance during a deploy, the sheet's number formatting). An append whose sheet row someone else filled moves to the end (also checked right before each append push).
  - `version` check: a save from an out-of-date copy (two instances overlapping at deploy) is refused and redone after the other's write.
  - Postgres down: the write goes to the sheet as before, and reads use the sheet until a pass takes it in. Flag turned off with rows waiting: they are sent first.
  - `readRangeFresh` answers owned tabs from the copy; the mirror itself reads the sheet via `readRangeDirect`.
  - Status: Profile → 🗄️ ฐานข้อมูล, Rental Payments line: "รอส่งเข้าชีต N แถว", push failures, rows taken from the sheet.
  - Rollback: `DATA_SOURCE_PAYMENTS_WRITE=sheets` (check "รอส่งเข้าชีต" is 0 first; leftovers are sent anyway).
  - Next: LOGs / AJ Contract writes need the Bot to write through the DA.
- **FAQ (website `41fbdf6`):** "ยืนยันตัวตนยังไง? / How do I verify my identity?" above the no-contract item. Thai uses the Thai example photos and says บัตรประชาชน; English uses the English photos and says passport. Photos open in a popup with a caption and a Close/ปิด button.
- **Checked:** `test:payments-pg-write` 7/7 (real Postgres included), `test:sheet-tab-mirror` 8/8, DA full suite (171) all pass except header-guard; backend and frontend `tsc`. FAQ checked in Playwright, TH and EN.

## 2026-11-19 — Phase 5.3c: LOGs, AJ Contract and Rental Payments read from Postgres

- **Commits:** Bot `78aa916`; DA `4d6daff` (+ doc `POSTGRES_MIGRATION.md`). **Deploy the Bot first, then the DA.** With the DA first, the Bot's writes would reach the copy only on the 2-min pass.
- **Design:**
  - The sheet stays the record and writes still go to the sheet.
  - `sheet_tab_rows` / `sheet_tab_state` (migration 025) hold a copy of the 3 tabs, kept by `services/sheetTabMirror.ts`.
  - `config/googleSheets.setSheetMirrorHook` answers `values.get` / `batchGet` from the copy when healthy. Healthy means: a full pass within 10 min, no write in flight, every announced write read back. Otherwise reads go to Google as before.
  - DA writes mark the tab before they go out and are read back by row (appends by `updatedRange`), one refresh at a time per tab.
  - The Bot wraps its single Sheets client (`sheet-write-notice.js`) and awaits a signed `POST /api/integrations/aj-rental/sheet-written` (3 s; after a failure, a 60 s breaker stops the waiting).
  - A full pass every 2 min catches hand edits (`missedSinceBoot`).
  - `readRangeFresh` (reads a write is built on) never uses the copy.
- **Flag:** `DATA_SOURCE_LOG_TABS=pg` in `render.yaml`; rollback with `sheets`. Status is on Profile → 🗄️ ฐานข้อมูล (per tab: rows, current or not, last check, failures, hand edits).
- **perf:sheets** (pg, 350 ms fake Sheets), sheets → pg:
  - Console Pending: 3405 → 437 ms.
  - Badge: 2991 → 379 ms.
  - Booking list after expiry: 1491 → 39 ms.
  - Quotes are 20/20 in both.
- **Checked:** `test:sheet-tab-mirror` (8, with real Postgres: range answers identical to Google's for every shape used, ordering under concurrent writes, all fallbacks, the Sheets layer end to end); Bot `sheet-write-notice` (7) and full Bot 883; DA full suite all except header-guard.
- **Known limits:**
  - A hand edit in one of these tabs reaches the copy within 2 min (it was 20 s of cache before).
  - A Bot notice that fails is covered by the same pass.

## 2026-11-19 — 10-minute checkout lock with countdown; Delivery App faster under load

- **Commits:**
  - Bot `89fa52d`; website `5181408`; DA `3b48c11` and `f0fe4ee` (cache peek).
  - Deploy order: DA, then Bot, then website.
- **10-minute lock (owner's rule):**
  - **Website:** `lockOrderSlot` locks the slot as the order page opens. The countdown box above Pay (`demoHoldCountdown`, TH/EN, mm:ss) counts down the Bot hold's own `expiresAt`. When it ends, Pay re-checks the slot and locks it again if free.
  - **Bot:** `bookingHoldMinutes` is capped at 10 in code; Render's `BOOKING_HOLD_MINUTES` was 30 and `render.yaml` now says 10. `DEFAULT_HOLD_MS` is 10 min and `SPECIAL_HOLD_MS` is 10 min (campaign Wise stays 24 h).
  - **DA:** `REQUEST_HOLD_MS` is 10 min (the Console Pending listing stays 12 h).
- **Load measurements:**
  - Live public availability: about 380 ms alone; 20 at once gave p95 of 1.1–1.5 s, CPU-bound at about 55 ms each on the starter instance.
  - Causes:
    - `structuredClone` of the whole booking list on every read: 12 ms, now a per-object copy at 0.45 ms.
    - The sheet cache's JSON round trip of every response (the response carries functions): 8 ms per 1.2 MB, now row copies at 0.2 ms.
    - The narrow request-log read added 2 sequential Sheets trips after Console Pending's full LOG read; it now uses the cached LOG via `peekCachedRows`.
  - `perf:sheets` (pg mode, 20 s TTL), before → after:
    - Console Pending: 5307 → 3434 ms, CPU 415 → 139 ms.
    - Reopen: 198 → 52 ms.
    - Badge: 5144 → 2988 ms, CPU 253 → 55 ms.
- **Still Sheets-bound:**
  - Console Pending's big read: LOG, AJ Contract and Rental Payments, about 1 MB and about 3 s on a cold cache.
  - Moving those to Postgres (rest of Phase 5.3) is the next big win.
- **Checked:** Bot 876, website 455 (+ `checkout-hold-countdown`), DA full suite (`sheet-tables-pg-sync` passes alone; parallel DB contention).

## 2026-11-18 (22:00) — R0204 could not pay for its own unit: double count of checkout holds

- Commits: DA `579fcdb`, Bot `029c9fd` (main), website `0db27a0`. Deploy the DA first, then the Bot and the website (each works alone; the fix needs the DA's `counted`).
- **Cause:**
  - R0218 paid and was booked on PS5-13 (28/11–01/12) while its 30-min checkout hold was still in the Bot's memory.
  - For R0204 (27/11–04/12) the DA counted 1 free unit: PS5-10, R0204's own request hold, skipped.
  - The Bot then subtracted R0218's hold again, giving 0 free and `queue_full`. The website showed "เปิดหน้าชำระเงินไม่สำเร็จ".
  - This double count existed since request holds (14/11) whenever the last unit was involved.
- **Fix:**
  - DA booking ranges carry `rental: requestKey(rentalId)`; `/availability/check` returns `counted` (keys already taken out of `free`, own excluded).
  - Bot `bookingHolds.acquire(input, {counted})` skips counted rentals' holds and holds with the candidate's own Rental ID; `requestKey` added to the Bot.
  - Website `matchingBookingHolds` skips holds whose key is in the model's ranges or whose code is the page's own; `normalizeAvailabilityRows` keeps `rental`.
- **Checked:** live DA check for R0204 (`free 1`, key `7df0709f` matches the Bot's `requestKey`); Bot 876, website 450, DA full suite all except header-guard.

## 2026-11-18 (19:30) — Unpaid web requests hold their unit 30 min only

- Commit: DA `1423008`. Deploy the DA backend; R0051 (PS5-10) and R0084 (PS5-13) release on start.
- **Why:** the owner still saw both holding with 4–9 h left after the 12 h change.
- **Rule:**
  - `REQUEST_WINDOW.ttl` = `REQUEST_HOLD_MS` 30 min, every channel; this is the unit hold.
  - The Console Pending listing (`pendingTtl`) stays 12 h and holds nothing after 30 min.
  - A shop pull-back holds 12 h.
  - The save guard still checks a late booking.
- **Checked:** `test:request-holds` (+30-min cases); full DA suite all except header-guard.

## 2026-11-18 — Unpaid web requests: hold at most 12 h (owner's rule)

- Commit: DA `3471820`. Deploy the DA backend (rule + calendar data); the next web/app build shows the release time in the calendar detail.
- **Rule:**
  - The website checkout hold stays the Bot's 30 min (`booking-holds.js`).
  - After submit, Console Pending lists the request and holds its unit for at most 12 h from creation, for every channel (Wise was 7 d), then drops it.
  - A shop pull-back gives 12 h from the pull-back (was 7 d).
  - `REQUEST_LOOKBACK_MS` is 2 d.
- **Calendar:** request holds carry `holdUntil`, shown as "ปล่อยเครื่อง วัน… HH:MM (อีก …)".
- **Unchanged:** the Bot's slip-to-request matching (7 d) holds no unit; a late payer can still be matched and the shop pulls the request back.
- **Checked:** request-holds, stock-calendar, console-pending-restore-bank, web-booking-discounts, request-log-narrow; full DA suite all except header-guard.

## 2026-11-18 — PS5: website earliest 3/12, queue calendar showed 27/11 free

- Commit: DA `be0db18`. Deploy the DA backend (the calendar then shows the holds as dashed "รอชำระ" bars). A web/app build adds the hold names and the detail note.
- **Cause:**
  - The website counts unpaid website requests as holds (since 14/11), via `withExtensionHolds`. `/inventory/calendar` used raw bookings.
  - Live 18/11: three request holds (PS5-10 27/11–14/12, PS5-13 28/11–05/12, PS5-11 01/12–08/12). Without them PS5-10 was rentable from 27/11. The website applied the rule correctly.
- **Fix:**
  - The calendar builds from `withExtensionHolds`. `CalendarRental.pending` is request/extension/change; holds show as kind `unpaid` and are counted in the free/total header. A request has no Booking to open. A change or extension beside its own booking raises no clash alert.
  - `requestHolds.bookedByCustomer`: a request is dropped when the same phone/LINE has a live booking of the same model on overlapping days.
- **Owner:** check Console Pending for those three requests; remove any that are already booked or not real.
- **Checked:** `test:stock-calendar`, `test:request-holds` (+ cases); full DA suite all except header-guard.

## 2026-11-18 — "Driver is near your delivery point" card: Call driver button

- Commit: DA `252c743`. Deploy the DA backend.
- The arrival cards (nearby and arrived) of a delivery trip add a secondary "📞 โทรหาคนขับ / 📞 Call driver" button (`tel:` the driver's number) in the footer, under the pay button and above the automated-message note. There is no button when the number isn't dialable.
- **Checked:** `test:lalamove-dispatch` 457 (+4); full DA suite all except header-guard.

## 2026-11-18 — My rental page padlock; active trips by arrival time

- Commit: DA `72aaaee`. Deploy the DA backend. The my-rental page is served by the backend; the app's own re-sort arrives with the next web/app build.
- **Padlock on คิวเช่าของฉัน (TH/EN):**
  - Each rental, history included, shows `MyRental.padlocks`: `lockCodesOf(booking.lockCode, bundle partner)` with the Padlock Registry entries.
  - Each lock shows its code, model and colour, a small photo (same-host `/c/padlock/...`) that opens the full-screen viewer, and the 3 unlock steps when the lock has `steps`.
  - Words switch live with the page's language toggle; the preview page shows the same.
- **Active trips:** order changed from km left to soonest arrival.
  - `tripMinutesLeft` uses the ETA (Lalamove or Google with live traffic), or km left at 25 km/h before pickup (no ETA yet). Ties go to fewer km.
  - The bar stays each trip's share of its own route, so bars across trips aren't comparable; the minutes are.
- **Checked:** `test:my-rental-link` 244 (+13, Chromium TH/EN/history, no sideways scroll); `test:trip-live` 31; full DA suite all except header-guard.

## 2026-11-18 — DA queue "กำลังมีงานที่เรียกรถ": nearest first

- Commit: DA `fbcb481`. Deploy the DA backend; that alone fixes the order. The web app build also sorts on each 20 s refresh (it ships with the next web/app build).
- **Was:** sorted by the provider's ETA, which jumps, so the list looked unordered.
- **Now:** sorted by km left to the driver's next stop, `to_pickup` and `to_dropoff` alike. No GPS goes after, still finding a driver goes last, then ETA, then newest. The rule lives in `tripLive.tripOrder` (server) and `tripLiveText.tripOrder`/`tripsByDistance` (app).
- **Checked:** `test:trip-live` 31 (+5); full DA suite all except header-guard.

## 2026-11-17 — Render: "delivery-app-backend exceeded its memory limit" (again)

- Commit: DA `35ccd5a`. Deploy the DA backend; no app build needed.
- **Cause:**
  - `readRequestLog` (requestHolds.ts) read the whole request log, `A1:AZ` with every request's booking JSON ever made.
  - It did so uncached on every public availability (the Bot polls it), `/availability/check`, save guard, Console Pending, and Stock `/availability` + `/next-rentable`.
  - Today's Stock "ว่างเร็วสุด" added another read on every Stock load.
- **Fix:**
  - Read the header plus the narrow columns.
  - Read the booking JSON per cell, only for rows created in the last 8 days (`REQUEST_LOOKBACK_MS`; every hold window is ≤ 7 d) or restored.
  - Cancelled codes still come from the whole status column.
  - One read is shared for 15 s with in-flight dedupe (`forgetRequestLog()`).
- **Checked:** `test:request-log-narrow` (new); `test:request-holds`; `test:public-availability`; `test:special-rate` (its source assertion now accepts `return`); full DA suite all except header-guard.
- **After deploy:** watch the `[memory]` lines in the Render log. RSS should stay well under 512 MB.

## 2026-11-17 — Removing duplicate #675 from Console Pending cancelled #676's Finance line

- Commit: DA `01c7bc2`. Deploy the DA backend. About 90 s after start (and hourly), the reconcile puts Dec row 5 back to ฿1,200 for #676, clears ยกเลิก and the red fill, and sends the "📒" alert.
- **Cause:**
  - Finance lines are matched by device + pickup date (+ name), so the duplicate #675 (cancelled when removed) and the live #676 shared Dec row 5.
  - The cancel path wrote ยกเลิก/0 over it, and the cancelled-Finance repair loop would have kept rewriting it.
- **Fix:**
  - `activeFinanceTwin`: a cancelled booking with a live booking on the same unit and start day never touches the line.
  - The reconcile window is last month to +3 months, and a live booking's line marked ยกเลิก is always fixed.
- **Checked:** `test:finance-reconcile` (+ the #675/#676 case); full DA suite, all except header-guard. Booking #676 itself was never cancelled.

## 2026-11-17 — Customer saw an all-grey calendar ("Don't see details on website")

- Commit: website (this commit). Deploy the website.
- **Not an outage:** the Bot and DA were up, and every model's calendar on the live data has pickable days (PS5 Pro is genuinely full until 09/01/2027).
- **Cause:** the cells in the customer's screenshot read "-- Choose console --", and the title had no device. The start-date box opened the calendar with no console chosen, so every day was disabled with nothing to explain why.
- **Fix:** `openCalendar` without a console (not the pay-later "fromOrder" path) does not open. It toasts "Choose a console first…" (TH/EN), scrolls to and highlights `#calcConsole`, and focuses it. A calendar already open without one shows that message with a "Choose a console" button instead of a dead grid.
- **Checked:** website 449. Playwright, iPhone 13, EN/TH: tapping Start date with no console keeps the calendar closed and highlights the console box; after choosing PS4 the calendar opens with 45 pickable days. All models checked live: only PS5 Pro has no free day in the two months shown.

## 2026-11-17 — Stock dates still wrong (PS5 29/11, Viture Beast 20/11): one availability rule

- Commit: DA `56cac15`. Deploy the DA backend; no app build needed.
- **Cause:** Stock had its own fallback over the sheet's Available Date, used on every day after a unit's last booking. Two effects:
  - Booked units with a blank date (PS5-12…15) became "unknown";
  - Viture Beast's free-from date was read as busy-until.
- **Fix:** `stockAvailabilityOn` and `nextRentable` take held ranges from `publicAvailability`. That is the website's queue and the save guard's rule, the only place a fallback now applies (a unit marked out with no booking behind it).
- **Verified live, 18 models:** Stock earliest = the website calendar's first bookable day (its parser +1s returnDate; rule `start < returnDate && end >= startDate`). 0 mismatches.
  - PS5 26/11, PS5 Pro 10/01/2027, Xbox Series X 09/12, Meta Quest 3 25/11, Meta Quest 3s 01/12, Viture Beast 19/11; the rest are free today.
- **Website:** unchanged; no off-by-one, since the parser converts. It can be stricter than DA (cutoff, closures, 30-min holds), never looser.
- **For the owner to check:** same-day back-to-back bookings, flagged ⚠ on the queue calendar: PS5-6 28/11, PS5-12 23/11, XBOX Series X 23/11.

## 2026-11-17 — Stock "ว่างเร็วสุด" wrong (PS5 19/11, PS5 Pro 23/11 while booked solid); Console Pending expiry and remove button

- Commit: DA `cfbfa69`.
- **Deploy:** the DA backend and web app; a new Android build.
- **After deploy:** #675 พรรษสรวง (unpaid since 15/11) is cancelled within 2 minutes, which frees PS5-4 05–08/12. It can be pulled back with its Rental ID.
- **Stock cause:** the card printed the sheet's Available Date (the end of the current rental) as "earliest free". It ignored the next rental and the 3-day minimum.
- **Stock fix:**
  - `nextRentable` / GET `/api/inventory/next-rentable` gives each unit's first ≥3-day start and its length. It uses the "เช็คคิววันที่" rule, request and extension holds included.
  - Cards and the unit list use it. A failed load says so.
  - Live today: PS5 from 26/11 (PS5-15); PS5 Pro from 10/01/2027.
- **Console Pending:**
  - Unpaid `awaiting_payment` holds its unit for 12 h; it had no limit before. After that, `holdKindOf` frees the unit at once, and a sweep every 30 min cancels the booking with a shop alert.
  - Parked rows leave after 15 days: paid ones stay booked, unpaid ones are cancelled.
  - 🗑️ remove button and a ⏰ deadline on each card.
  - "ดึงรายการกลับ" revives a removed row. A late payment revives it if the unit is free, else alerts the shop. The ledger reconcile never releases a removed and cancelled row.
- **Checked:**
  - `test:next-rentable`, `test:queue-hold-expiry`, `test:stock-date-availability` (now wired), `test:stock-calendar`.
  - Full DA suite, all except header-guard.
  - Playwright on the web build: Stock cards and unit list; Console Pending deadline and remove (unpaid → cancel, paid → remove only).

## 2026-11-17 — PS5-12…15 shown "ว่าง" while booked and with customers

- Commit: DA `81857e7`. Deploy the DA backend. About a minute after start it repairs rows 42–45 itself and sends "🛠️ ซ่อมสูตรสถานะเครื่องใน Inventory" on LINE.
- **Cause:**
  - The Inventory sheet's Status / Days Until Next Booking / Available Date (G:I) are formulas over the Booking Log.
  - Adding a unit in the app appended "Available" / '' / '' over them, and editing a unit rewrote A:L with values.
  - So app-added units (PS5-12…15) were frozen at Available, and the Postgres copy followed.
  - Booking 680 Lachlan (PS5-13, rented), 686 Judy (PS5-14, rented), 688 Lewis (PS5-15, from 18/11), ภัทรดล (PS5-12, from 19/11).
  - It looked tied to the campaign bookings only by coincidence: those were the newest units.
- **Fix:**
  - The add/edit paths never write G:I, except a deliberate status (END / MAINTAIN), cleared when one is taken back.
  - `repairInventoryFormulas` copies a healthy row's formula into missing cells (copyPaste PASTE_FORMULA): after every add/edit, 60 s after start and hourly. It then syncs Postgres and alerts the shop.
- **Not affected:** customers and double-booking. The website, the queue calendar, "เช็คคิววันที่" and the save guard all use bookings. Only the Stock cards and the Dashboard read G:I.
- **Checked:**
  - `test:inventory-formulas` (6), `test:inventory-metadata` (refuses a whole-row write).
  - Full DA suite, all except header-guard; `customer-pg-read` was shared-DB contention and passes alone.
  - Live `/api/public/inventory` before the fix: rows 42–45 Available, `daysUntilNextBooking` null.

## 2026-11-17 — Campaign: earliest start day ("เลือกวันเริ่มได้ตั้งแต่")

- Commits: Bot `fc2a627`; website (this commit). Deploy both.
- **Asked:** a campaign whose start is not locked can still set the first day a customer may start. For example, today is the 17th and the date is the 19th: the 17th and 18th cannot be picked.
- **Admin → ราคาพิเศษ → ล็อควันเช่า:** new field "เลือกวันเริ่มได้ตั้งแต่ (ใช้เมื่อไม่ได้ล็อควันเริ่ม)", with a "✕ ไม่กำหนด" button. "ล้างการล็อควันทั้งหมด" clears it too.
  - The sentence explains it, combined with exact or minimum days.
  - With a locked start it says the field is not used.
- **Bot:**
  - `startFrom` is validated (`special_campaign_start_from_invalid`), and stored empty when the start is locked.
  - `specialDatesProblem` refuses an earlier start at booking, at the hold and on a pay-later date edit.
  - `campaignLockFields` carries it.
- **Website calendar:**
  - Earlier days show "เลือกไม่ได้" and cannot be picked; OK needs a start on or after it.
  - The calendar opens on that month, and a saved earlier start is let go.
  - The banner and header say "เลือกวันเริ่มได้ตั้งแต่ … เป็นต้นไป" (EN "Start from … onwards").
- **Checked:**
  - Bot `special-rate` 14, full 873. Website 448.
  - Playwright, iPhone 13: from only, from + at least 7, from + exactly 7, EN, the old cases unchanged.
  - Admin TH/EN: preview, save, reload, clear.

## 2026-11-16 — Campaign date lock: clear it on a phone

- Commit: website (this commit). Deploy the website.
- **Reported:** after picking a start day there was no way to remove it. The iPhone date picker's "Reset" puts the old date back, and it cannot empty the field.
- **Fix:** Admin → ราคาพิเศษ → ล็อควันเช่า gets two buttons:
  - "✕ ไม่ล็อค" beside the start day clears the start only;
  - "ล้างการล็อควันทั้งหมด" clears the start, the days and the mode (back to พอดี).
  - The sentence underneath updates at once, and a toast reminds you to press บันทึก campaign. TH/EN.
- **Checked:** website 447. Playwright on iPhone 13, TH/EN:
  - clear the start → save sends `lockStart:''` with the days kept;
  - clear all → save sends `'' / 0 / exact`; reloaded fields are empty.

## 2026-11-16 — Proof photos stuck at 0/14, cancel locked (delivery PS5-2 · 607)

- Commit: DA `d19140b`.
- **Deploy:**
  - the DA backend and the web app;
  - the Android build;
  - **the owner pastes `backend/scripts/proof-upload-apps-script.gs` into the proof Apps Script and deploys a new version.**
- **Cause:**
  - The Apps Script searched the whole root folder by name for the booking's folder on every photo, and the root gains a folder per booking.
  - The server waited on it with no limit.
  - The app waited 120 s × 3 per photo with cancel disabled.
- **Fix:**
  - **Server:**
    - Apps Script limits: upload 75 s, list and delete 30 s. A timeout returns 504, and the app repeats it with `retry:true`, which finds a copy that did arrive.
    - Remembers the folder id per booking and sends it.
  - **Script:** opens the folder by id (or a 6 h cache), searches by name only once, and creates under a lock.
  - **App:**
    - "หยุดอัปโหลด" aborts the upload in flight; cancelled requests are never repeated.
    - Each photo waits at most 90 s.
- **Checked:**
  - `test:proof-script-timeout`, `test:proof-upload-retry`, full DA suite (all except header-guard).
  - Playwright on the web build: a hanging upload stops at once; a normal one finishes 3/3.

## 2026-11-16 — Pages stuck "loading" (main calendar, Admin → ราคาพิเศษ, campaign link)

- Commit: Bot `881990a`. Deploy the Bot.
- **Reported:** the main calendar stayed on "กำลังเช็คคิวอีกครั้ง…"; Admin → ราคาพิเศษ and a campaign link stayed on "กำลังโหลด…".
- **Checked live**, after allowing the Bot, Delivery App and website hosts in this environment:
  - The Bot runs `1349d8b`; it started 15:27 UTC (22:27 Bangkok).
  - `/api/availability` answers 200 in under 1 s.
  - The Delivery App is healthy.
  - ajgamerental.com in a fresh browser: the queue loads, a campaign link loads (an invalid one shows its message), no page errors.
  - So the calendar failure lines up with the Bot's deploy restart.
- **Real flaw found:** the campaign page and the admin list could load slowly.
  - Before answering, the special-rate service asks, for every hold that lapsed in the last week, whether its rental was paid after all.
  - It asked one by one, with no time limit, inside its one-at-a-time queue, so a slow Sheets / Delivery App lookup held both pages up.
  - Now they are asked together, each cut short after 4 s as "not paid yet" (remembered for 2 minutes).
- **Checked:** Bot 871, including a test where the lookup never answers and the admin list still returns in under 400 ms.

## 2026-11-16 — Delivery-place hint: one clear sentence on the calculator and in step 2

- Commit: website (this commit). Deploy the website.
- **Asked:** the hint under "สถานที่ส่ง" on the rental/delivery calculator (`/quote/`) read awkwardly, and step 2 of booking had none.
- **Now, both places, same words:**
  - TH: "พิมพ์ชื่อคอนโด / หมู่บ้าน / ที่อยู่ แล้วเลือกจากรายการตามที่โชว์ หรือวางลิงก์ Google Maps หรือกดใช้ตำแหน่งปัจจุบัน หรือปักหมุดบนแผนที่ ระบบจะคำนวณค่าส่งไป-กลับจาก Lalamove ให้อัตโนมัติ"
  - EN: "Type your condo / village / address and choose it from the list that appears, or paste a Google Maps link, or tap Use my current location, or pin it on the map. The round-trip delivery fee is worked out with Lalamove automatically."
- Step 2 shows it under the 📍 / 🗺️ buttons (`.demo-maps-hint`).
- **Checked:** website tests 446, including a test that the two texts match. Both pages viewed on iPhone 13 in TH and EN.

## 2026-11-16 — Campaigns can lock the rental dates (start day, number of days, exact or minimum)

- Commits: Bot `0804f57`, `1349d8b`; website (this commit). Deploy the Bot and the website together.
- **Asked:** a campaign can fix the start day and/or the number of days. The calendar picks them for the customer and no other dates can be chosen. Either one, both, or neither. The days can be exact or a minimum ("ขั้นต่ำ 7 วัน").
- **Arithmetic:** 19/11/2026 + 7 days returns on **26/11/2026**, not 29/11. The calendar counts days as return minus start. The admin page works the return day out as you type.
- **Admin → ราคาพิเศษ, each campaign, "ล็อควันเช่า (ไม่บังคับ)":**
  - วันเริ่มเช่า (date);
  - จำนวนวันเช่า: [พอดี | ขั้นต่ำ] + days (3–90). Empty = not locked.
  - A live sentence below gives the return day, and warns when the start has passed or the days are out of range.
- **Bot (`special-rate.js`):**
  - `validateCampaign` stores `lockStart`, `lockDays` and `lockDaysMode` (`exact`/`min`). `campaignDateLock` and `campaignLockFields` give one shape for the public view, the rental's `specialRate` and the pay-later page.
  - `specialDatesProblem` counts days from the dates themselves. Breaking the lock is refused with `special_dates_locked` at:
    - the booking;
    - the calendar's hold;
    - a pay-later edit to new dates. An edit that keeps the booked dates is not refused.
  - Once the locked start day is over (Bangkok), no link is made and an open link books nothing (`special_dates_passed`).
- **Website, special link:**
  - Locked dates are filled in on load. The banner and the calendar header say what is fixed, in TH and EN.
  - The calendar allows only what the lock permits:
    - start and exact days: nothing to pick;
    - start only: a return day 3+ (or the minimum) days on;
    - exact days only: any start, return = start + N;
    - minimum only: the usual two picks, with "ขั้นต่ำ N วัน" on the blocked days.
  - A passed start closes the page with a message.
- **Not locked:** after booking, the Delivery App's date change and extension work as before.
- **Checked:**
  - Bot `special-rate` 11, full 870.
  - Website 445.
  - Playwright on the real page (iPhone 13):
    - all six lock cases, EN, a passed start;
    - admin TH/EN at desktop and 375 px: preview, save, clear, reload.

## 2026-11-16 — The customer's note reaches the driver (return PS5-5: "อยู่ในตลาดร้านชื่อ ทวีทรัพย์" missing from the dispatch)

- Commit: DA `c7ad6d0`. Deploy the DA backend.
- **Reported:** the customer's return note showed on their page and their LINE card, but the dispatch card had nothing under "ส่งให้คนขับเสมอ", so the driver never got it.
- **Cause:** the page and the dispatch read the note from different places.
  - The page reads the note saved with the trip's confirmation (Delivery Confirmations), or the instructions given when booking, for the same place.
  - The dispatch note read only the job's "ลูกค้าแจ้ง (รับคืน): …" line. An edit writes that line; a confirmation never does. A return never took the booking instructions.
- **Fix:** one rule, `customerNotesForTrip`, for the customer page and every dispatch (by hand and automatic, through the new `confirmationFor` dependency).
  - First choice: the note saved or confirmed for the trip at its current place. It is used alone; if the customer cleared it, nothing is sent.
  - Otherwise: the latest note written on the job, plus the booking-time instructions when the trip goes to the booked place (a return at the delivery place included).
  - The note is sent even with "ไม่ใส่โน้ตเพิ่ม" ticked.
- **Not covered:** trips placed before the deploy need the note typed on the card, or sent to the driver in the Lalamove app.
- **Checked:** `test:lalamove-dispatch` 453, including end to end (confirmed note → card → order) and the edge cases: an old place, a cleared note, a return picked up elsewhere. DA full suite passes, all except header-guard.

## 2026-11-16 — Finance follows the bookings (booking 686: app right, Finance sheet still 12,300)

- Commit: DA `38444cc`. Deploy the DA backend; the app button needs the app (web, or the next Android build).
- **Reported:** after the Rental Fee fix the booking was right (6,500 + 1,500 = 8,000) but the Finance sheet still read 12,300.
- **Cause:** a booking's Finance line was written only when the app saved that booking. A fee that changed any other way never reached it, and nothing checked:
  - a formula fixed at startup;
  - a cell edited in the sheet;
  - an extension settled elsewhere.
- **Fix:** `reconcileFinanceRentals` compares every booking that started this month or last (Bangkok) with its Finance line.
  - It uses the rule each save uses: the booking's confirmed total with special rate, discounts and paid extensions.
  - It rewrites the lines that differ; lines it cannot find are only reported.
  - It skips cancelled bookings, queue holds, bundle partners, MAINTAIN rows and rows the sheet is still calculating.
- **When it runs:** after the startup fee upgrade, then every hour. The shop gets a LINE alert listing each change ("📒 แก้ยอดใน Finance ให้ตรง Booking").
- **By hand:** `GET` / `POST /api/finance/reconcile-rentals`, and a check-then-fix button on the Finance dashboard ("📒 ตรวจยอดรายรับตาม Booking").
- **Checked:** `test:finance-reconcile` (686 goes from 12,300 to 8,000; matching, older, cancelled and still-calculating rows are left alone; a missing line is reported; extensions are counted). DA full suite passes, all except header-guard.

## 2026-11-16 — 30-day rentals: Booking Log and Finance missed the monthly price (booking 686)

- Commit: DA `0b96f22`. Deploy the DA backend; the fix to existing rows runs at startup.
- **Reported:** booking 686 (Judy, PS5-14, 30 days, special rate +1,500).
  - The app priced it 6,500 + 1,500 = 8,000.
  - The Booking Log's Rental Fee read 10,800, so the Finance book read 12,300 (row 66), and Postgres copied the sheet.
- **Cause:** the Rental Fee formula found the monthly price with `SWITCH(daily, 400, 6500, …)`.
  - The app's Inventory form writes RAW, so PS5-14's daily rate is most likely the text "400". SWITCH never matches text.
  - The formula fell back to weeks and days: 4 × 2,500 + 2 × 400 = 10,800.
  - Arithmetic takes the text as a number, so nothing else showed it.
  - The special rate was not involved.
  - The sheet itself could not be read from here; the cause was reproduced in `test:rental-rates` (text "400" with the old formula gives exactly 10,800).
- **Fix:**
  - The formula compares `VALUE(daily)`.
  - Inventory deposit and rates are written as numbers.
  - At startup the older formula is replaced on open rentals, as on 03/11. Each changed booking's Finance line is synced again (686 → 8,000), and the shop is told.
- **Prevention:** at startup, open non-company rentals whose formula prices off the rate card are reported to the shop on LINE ("⚠️ ค่าเช่าใน Booking Log ไม่ตรงเรทราคา"). Typed fees are not reported.
- **After deploy:** check booking 686 shows 6,500 and Finance row 66 shows 8,000.
  - If it still shows 10,800, the cell holds a typed number. Clear it and save the booking once in the app; the formula is written back.
  - Resend Booking Confirm if the customer got 12,300.
- **Checked:** `test:rental-rates` 20/20; inventory Postgres sync 14/14 on Postgres 16; DA full suite passes, all except header-guard.

## 2026-11-16 — Delivery App slowness measured and this week's regressions fixed; Phase 5 check

- Commit: DA `9480b7c`. Deploy the DA backend.
- **Measured** with `perf:sheets` (fake Sheets at 350 ms a trip, real Postgres 16, `pg` mode as on Render). The harness now keeps its writes, warms up first and takes `PERF_TTL_MS`; before, it counted one-off tab creation as reads.

  | Screen (after 20 s idle) | 12/11 | 16/11 before | now |
  |---|---|---|---|
  | Console Pending, first open | 3.5 s | 4.9 s | 3.9 s |
  | Console Pending, reopen | 3.1 s | 4.5 s | 3.4 s |
  | Pending badge | 3.0 s | 4.0 s | 3.0 s |
  | Booking list | 0.8 s | 2.6 s | 1.5 s |
  | Delivery queue (week) | 1.1 s | 1.1 s | 1.1 s |

- **Causes:**
  - The unit holds (14/11) read Rental Extensions, Rental Modifications and the request log one after another, on every Console Pending price and every booking save. They are now read together, and the Console Pending prewarm also fetches the two hold tabs.
  - Prices built a second Pending list next to the one with LINE names. They now reuse it.
  - The money rule (15/11) made the Booking list read the payment ledger after the bookings, with a header check before every ledger read. The ledger and the LINE lookups now start with the bookings, and the header is checked once per 10 minutes. That also helps the queue, driver cards and payments.
- **Still Sheets-bound:** Console Pending reads LOG, AJ Contract and Rental Payments (about 1 MB, about 3 s) whenever the cache has expired. Only moving them to Postgres (rest of 5.3) removes that. Real Sheets trips from Render are often 0.5–1.5 s, slower than the harness.
- **Phase 5:**
  - Modes: bookings, inventory and customers are on `pg`; confirmations are on `dual`.
  - `test:booking-pg-sync` against a real Postgres had failed since `2e65dd2` (05/11).
    - The pg-mode save still writes the right row.
    - Since that commit it deliberately no longer waits for the full pass, so the test now waits for it: 18/18.
  - The other Postgres tests pass against real Postgres: sheet tables 14, customer read 7, confirmations 7.
  - No direct Booking Log, Customers or Inventory writes were added this week.
  - Still open:
    - 5.0b and 5.2 need the owner to check Profile → 🗄️ ฐานข้อมูล for ✅;
    - confirmations: verify 0, then switch to `pg`;
    - rest of 5.3 (Rental Payments, Extensions, Finance, LOG/AJ Contract via the Bot);
    - 6.1 is off; 6.2 is the owner's decision; 6.3 needs `POSTGRES_BACKUP_DRIVE_FOLDER_ID`.
- **Checked:** new `test:reads-in-parallel`. DA full suite passes, all except header-guard.

## 2026-11-16 — Accessory dropped from a booking (R0088), accessories named in the email, sold-items button moved to the header

- Commits: DA `f817fe5`, Bot `3a89361`. Deploy the DA backend, the Bot, and the app (web, and the new Android build).
- **Reported:** booking 685 (AJ-20261115-R0088) — the customer added one controller (฿480) on the website.
  - The email was right (grand total ฿4,327), but the booking had no accessory and came out ฿480 short.
  - The app also counted the controller as a game ("เลือกเกมแล้ว (3)").
- **Cause:** the website and the Bot call it "Add 1 controller (3 players)" with id `ps5-extra-controller-1`. The app knew only "… (up to 3 players)", the Thai name and `pad1`.
  - The name landed among the games.
  - Edit ticked no accessory, and saving set the extras fee to 0.
- **Fix:** `bookingExtrasCatalog` gives each accessory `aliasIds` / `aliasNames` for the website's and the Bot's ids and wording.
  - `labelKey()` / `findAccessory()` match a label regardless of "add/เพิ่ม", "up to", punctuation and numbering.
  - Used by the request → booking path, Edit (`frontend/src/utils/accessoryMatch.ts`), Booking Confirm lines, extensions, the customer change page and the game/add-on split.
  - Badminton rackets and the Joy-Con wheel were added; the website sells them.
- **Prevention:** Edit keeps an extras fee it cannot tick. A yellow note names it, and it changes only when staff choose otherwise.
- **Repairing existing bookings:** `services/lostAccessories` finds a booking whose add-on name is still on the row but is no longer charged. Cancelled, returned and company bookings are excluded.
  - Booking Log shows "⚠️ อุปกรณ์เสริมหาย: … ฿480 · แตะเพื่อใส่กลับ"; it is also listed under "⚠️ ยอดไม่ตรง".
  - Tapping it calls `POST /api/bookings/:rowIndex/restore-accessories`, which puts the ids, name and fee back, priced for the booking's dates.
  - The balance fix refuses while an accessory is lost, so the gap cannot be closed by giving the accessory away.
- **Customer wording (TH/EN):**
  - The Bot's confirmation email: "Accessories: Add 1 controller (3 players)" / "อุปกรณ์เสริม: เพิ่มจอย 1 อัน (เล่นได้ 3 คน)".
  - The LINE Booking Confirm card and the reservation payment page name the accessory too.
- **Queue:** the "🛍️ ส่งของขาย / รับซื้อ" button moved from under the date bar to the header, left of "เรียกรถอัตโนมัติทุกงาน".
  - On phones it is a stacked icon with "ขาย/ซื้อ", and the auto label wraps, so the title stays whole.
- **Checked:**
  - `test:lost-accessories` (new); Bot `test/rental-charge-lines` (email in both languages); Bot 868/868.
  - The built web app in a browser:
    - R0088's badge → restore ฿480 → totals agree.
    - Edit with the Bot's English name ticks the controller and saves ฿480.
    - The header at 360/390/820/1426 px wide without covering the title.
  - DA full suite passes, all except header-guard.

## 2026-11-15 — Queue: a permanent "🛍️ ส่งของขาย / รับซื้อ" entry for sold items

- Commit: DA `9b8faf0`. Deploy the DA backend and the app (web, and the new Android build).
- **Reported:** after the sold-items dispatch shipped, the owner saw nothing new on the queue and asked where to press, and where a ride already called can be seen.
- **Cause:** the 🛵 button sat only on a sale/purchase job's own card. A day with no sale job (or an item with no job in the Sales sheet yet) left nothing to press, and nowhere to bring in an order already placed in the Lalamove app.
- **Fix:** a row under the queue's date header, shown every day in every view, opens `SaleDispatchStartModal`.
  - **Unfinished jobs:** every sale and purchase trip not finished yet, whatever its day, with the status of the ride called for it. Tapping one opens the ride card.
  - **New job:** sale (shop → customer) or purchase (customer → shop), with item, name, phone, place, price, date and time. It is written to the Sales sheet as the Finance form writes it, then the ride card opens.
  - The ride card holds the amount to collect and, at the bottom, the box that brings in an order by its Order ID.
- **Where a called ride shows:** the green "🛵 กำลังมีงานที่เรียกรถ" bar at the top of the queue (any day; a sale trip is labelled ขายของ/รับซื้อ with its item), and the unfinished-jobs list above.
- **Backend:** `saleDispatch.saleJobsOf` / `openSaleJobs` / `createSaleJob`; `GET` and `POST /api/dispatch/sale-jobs`.
- **Correction to the entry below:** a sale's balance channels are the rental's four (bank, QR PromptPay, card, e-wallet). There is no cash option.
- **Checked:** `test:sale-dispatch`; the built web app driven in a browser at phone and desktop widths (queue row → list and form → refusal message → job created → ride card with the collect and import boxes), no page errors. DA full suite passes, all except header-guard.
- **Still not verified:** whether Lalamove lets the API account read an order placed in its mobile app.

## 2026-11-15 — Sold items (Finance Sales) ship with Lalamove / Grab; trip pages switch language in place; import an order by its ID

- Commits: DA `51d23b8`, Bot `df5f876`. Deploy the DA backend and the Bot, and include the DA app changes in the new Android build.
- **Queue (app):** sale jobs (shop → buyer) and purchase jobs (seller → shop) have the 🛵 button, like delivery and return jobs.
  - A sale is dispatch's delivery leg; a purchase is its return leg. `services/saleDispatch` shows a Sales row to dispatch as a booking for the leg asked.
  - A delivered sale closes its job by itself. A purchase is closed by staff after checking the item, as a return is.
- **Amount to collect (sale):** the yellow box in the dispatch card.
  - A typed amount, "ชำระครบแล้ว — ไม่เก็บเงิน" (0: nothing on the link, nothing for the driver to collect), or blank (price − paid by link).
  - The payment channel is chosen as for a rental: bank, QR PromptPay, card, e-wallet.
  - The buyer's link language (TH/EN) is saved apart from the amount.
  - New Sales sheet columns, created automatically: ยอดเก็บปลายทาง, ชำระผ่านลิงก์แล้ว, ภาษาคนซื้อ.
- **Customer link** (`/c/trip/…`, `/c/track/…`):
  - Driver pin on the map once the item has left, the amount due and how to pay.
  - Wording speaks of the item/order for a sale or purchase (`TRIP_KIND_STRINGS`), not of a rental.
  - TH/EN switch in place, without reloading, for sales, purchases and rentals alike. Both dictionaries ship with the page.
  - No rental LINE cards for a sale: staff copy the link from the card and send it.
- **Payments:** the code is `SALE-<year>-<sequence>`. A payment through the link is recorded in the ledger and comes off the amount to collect, net of the card/e-wallet fee; a repeat counts once.
- **Import an order placed elsewhere:** the "📥 เรียกรถไว้แล้วในแอป…" box takes an Order ID.
  - The order is read through the Bot, never placed or changed, then followed like any other job (driver, customer link, auto-close). Works for rentals too.
  - Refused with a clear message: bad ID, the provider will not let the account read it, cancelled/expired, already linked, or a job already running on that row.
  - **Not verified:** whether Lalamove lets the shop's API account read an order placed in its mobile app. The developer docs were unreachable from the build environment. Try with a real order after deploying; if refused, the app says so and the order stays in Lalamove's app.
  - Needs the Bot commit: order detail now carries `stops`.
- **Checked:** `test:sale-dispatch` (new). Trip page in a browser, 58 cases (rental/sale/purchase × every phase × every payment channel × TH/EN): no errors, no reload, no Thai left on the English page. DA full suite passes, all except header-guard (needs Sheets credentials). Bot 866/866.

## 2026-11-15 — Money: one rule for every card, page and the driver

- Commit: DA `fa5e411`. Deploy the DA backend and include it in the new Android build.
- **Reported cases:**
  - R0088 (คิวเช่าของฉัน) showed total 3,847, paid 1,000, due 3,327.
  - R0082 showed total 3,855, "Paid in full" 3,990. The difference is a ฿135 card fee (3.5%).
- **Causes:**
  - A card or e-wallet payment put its fee into ชำระแล้ว (`applyPaymentToBooking`).
  - My rental's after-start view dropped the payment method, and with it the fee line.
  - The Booking Confirm card and My rental printed the stored ยอดโอนก่อนส่ง as-is, while the delivery card and สรุปจ่าย capped it. Each did it differently.
  - A price edit left ยอดโอนก่อนส่ง where it was.
- **Rule** (`services/bookingMoney`): `charged + extra + fees − paidTotal − reservationOpen − adjustment = balance`.
  - **Fees come from:** the ledger entry's fee, else worked out from a card/e-wallet channel, else ledger money above the charges. An amount the shop typed is never a fee: a run's one transfer is recorded on its first booking.
  - **Balance:** once anything is paid it is never more than charged − paid (R0029). Before any payment the shop's figure stands; above the charges it shows as "ยอดเพิ่มเติม (ตามที่ร้านบันทึก)". A shop figure below the charges shows as "ปรับยอดโดยร้าน".
  - **Runs:** the balance is worked out over the whole run.
- **Used by:** Booking Confirm, the combined order card, My rental, the delivery card, dispatch (9 places, plus the default driver note), สรุปจ่าย and the app's ยอดไม่ตรง badge.
- **Prevention:**
  - A payment applies only its rent; the fee stays apart.
  - `keepBalanceInStep`: a price edit moves the balance by the price change, re-read after the sheet re-prices. This only happens when the balance agreed with the booking before the edit and staff did not change it themselves.
- **Fixing existing bookings:** in the app (Booking Log), the "⚠️ ยอดไม่ตรง" filter lists all of them.
  - Tap a badge to see total / paid / expected / recorded.
  - Then either Edit the booking (if a charge such as an accessory is missing) or set the balance (`POST /api/bookings/:rowIndex/balance-fix`). The fix also sets ชำระแล้ว to the rent paid, without fees, when the ledger has the payments.
  - **R0088:** if the extra 480 is a missing charge (for example an extra controller, 120 × 4 days), add it in Edit. Otherwise set the balance to 2,847.
- **Checked:** `test:booking-money` (R0082 and R0088 replayed, 400 random bookings: every column adds up and the driver asks the same amount). DA full suite passes, all except header-guard.

## 2026-11-15 — "ยกเลิก (คืนเงินเต็มจำนวน)": cancel a booking, record the full refund, no revenue

- Commits: DA `85dcf7f`, `61808da`. Deploy the DA backend and include it in the new Android build.
- **App:** a new button in the Booking card's "เพิ่มเติม" menu.
  - Hidden on bookings already cancelled and on a bundle's second device.
  - The confirmation shows the customer, device, dates and the amount paid, which is the amount returned. The amount is the larger of the row's paid amount and the payment ledger.
  - It sends nothing to the customer and transfers nothing. The shop refunds first, then records it here.
- **Backend** (`services/bookingCancelService`, `GET/POST /api/bookings/:rowIndex/cancel-full-refund`):
  - Refuses if the row now holds another booking, if it is a bundle partner, if it is already cancelled, or if the paid amount changed since the preview.
  - Writes status Cancelled + `cancelledAt` (the unit is free), คืนเงินโอน = amount returned, an empty balance, and `financialCorrectionJson.cancelRefund {amount, at, by}`, plus the modify note and change log.
- **Finance:** a cancelled booking keeps paid − `cancelRefund`. A full refund gives 0 revenue and no deposit.
  - คืนเงินโอน is *not* used as the signal: on every booking it already holds the deposit to return.
  - Older cancelled bookings keep their revenue as before.
- **App card:** a cancelled booking shows "คืนเงินเต็มจำนวน ฿X · ไม่มียอดรายรับ". "Rental:" only reads a correction that has a `grandTotal`.
- **For ปิยธิดา (683):** press the new button once the backend and app are deployed.
- **Checked:** `test:cancel-full-refund` (new), `test:cancellation-review` updated, DA full suite (all except header-guard).

## 2026-11-15 — Campaign bookings on the stock calendar · app Edit form prices the campaign

- Commit: DA `951607a`. Deploy the DA backend and include it in the new Android build.
- **PS5-13 was empty on ปฏิทินเช็คคิว** while Lachlan (special rate, GTA6) had it 15–27/11. Campaign bookings were set to hold no unit days.
  - Now a campaign booking holds the unit it is on: the calendar shows it, and other rentals cannot take that console.
  - The campaign booking itself is still never refused by a full queue (`findUnitClash` skips it). A clash it makes shows under "ต้องดู".
  - Console Pending confirm now puts a campaign rental on a free unit of the model when there is one. With none free, it keeps its unit and does not refuse.
- **App Edit form (Booking Log) summary** showed ฿4,500 without the +฿2,000 per-rental surcharge. That summary is priced on the device.
  - It now adds the surcharge row and drops the promo, review, VIP and 10% discounts, as `bookingCharges` does. Those toggles are disabled; the shop's extra discount stays.
  - The stored balance (โอนก่อนส่ง 7,636) already included the 2,000.
- **Checked:** DA full suite (all except header-guard), `test:special-rate` updated.

## 2026-11-15 — Campaign (special-rate) bookings marked everywhere a price shows

- Commits: website (this commit), Bot `910f288`, DA `b3756b6`. Deploy all three, and include it in the new Android build.
- **One wording, TH and EN:** "✨ ราคาพิเศษ: งาน TCL (+100 บาท/วัน × 3 วัน)" / "✨ Special rate: TCL event (+100 THB/day × 3 days)".
  - A once-per-booking campaign reads "+500 บาท ต่อการเช่า" / "+500 THB once per booking".
  - The English never says "rental", because several readers find the rent row by that word.
- **Website:** the special price row (`costs[].special`) carries the rate. Cards and emails print this label.
- **Bot:**
  - `specialRateSummary(data, en)` reads `data.specialRate`.
  - A gold box appears on the booking card and the pre-payment card.
  - A highlighted row appears in the confirmation email.
  - `buildAdminRentalRevision` keeps `special: true`. Before this, a staff revision dropped it, and the special-rate price check then failed.
- **DA:**
  - `services/specialRateText.ts`. `bookingCharges` adds `specialMode`/`specialAmount`.
  - The confirm card has a gold banner and a labelled line; the combined order card has a per-device badge.
  - **Console Pending corrected card:** the surcharge row was missing, so the card total was short by the surcharge. It is now its own `special` row.
  - The shop booking card, the payment page and "คิวเช่าของฉัน" show the badge and the rate.
  - App: `BookingTask.specialRate`. The customer name gets " *" and a gold tag in the queue and in Booking Log.
- **Checked:** Bot 865/865, website 443/443, DA `test:special-rate` extended plus the full suite (all except header-guard). The website summary was probed in TH and EN.

## 2026-11-15 — Refund-slip button opened the previous customer · special page tidy-up

- Commits: website (this commit), DA `3125b28`.
  - Deploy the DA backend and the website.
  - **Build a new Android APK**: the fix includes a native plugin.
- **Refund slip opened the wrong customer** (DA):
  - Symptom: the "ส่งรูปคืนค่าประกัน" button on ธวัชชัย's card (R0069) opened the previous refund (ธนเทพ, R0040). The second press was right.
  - Cause: the activity is `singleTask`. Android keeps the intent that first started it, and `Linking.getInitialURL()` reads that intent. When the app restarted, it got the old card's link back and treated it as the card just pressed. A tap that arrives while React Native is still starting is dropped.
  - Fix:
    - The launch page adds `opened=<ms>` to each tap.
    - `utils/refundSlipLink` parses `opened`, plus `isFreshInitialRefundSlip` and `rememberRefundSlip`.
    - The navigator:
      - opens a running-app `url` event always;
      - skips the initial URL if a tap came first, if the link was already opened (AsyncStorage list), or if it is over 2 h old;
      - on web, clears the query.
    - The config plugin `frontend/plugins/withLatestLinkIntent.js` adds `MainActivity.onNewIntent` → `setIntent`, so the newest tap is the intent.
    - The queue opens only the latest link's job.
    - The photo review shows "ส่งให้: customer · device · booking · refund amount".
  - Test: `test:refund-slip-link`. An Expo prebuild in a copy produced the patched MainActivity.
- **Special page** (website):
  - The "← กลับเมนูก่อนเช่า / Back to Before rent" button is hidden in special mode (`.before-rent-back[hidden]`).
  - The banner no longer says "ไม่ร่วมกับส่วนลดอื่น / no other discounts".
  - Checked in TH and EN with screenshots. The normal page keeps the button.

## 2026-11-15 — Special rates fixes: devices tick bug, campaign units are not stock, per-day surcharge on extensions

- Commits: website `e23468b`, Bot `9b88a67`, DA `4a37b3c`. Deploy all three.
- **Admin device ticks:** ticking one device and saving showed every device ticked. The generic admin draft restore keys fields by their data attributes, and all of a campaign's device boxes share one.
  - `adminSpecial` is now an own-draft panel with `specialDraftDirty`, like VIP.
  - A campaign saved while every box showed as ticked has every device saved. Untick and save it again.
- **Campaign units are not stock:**
  - Website: in special mode the calendar is all free, apart from shop closures, the start cutoff and the 3-day minimum. Ready dates are ignored, there is no promotion badge, and there is no stock refresh after the hold.
  - Bot: `/api/booking-holds` with `specialToken`, or for a rental code a campaign holds, takes the campaign unit only (first customer, 30 minutes). It never calls `freeUnitsFromDeliveryApp` or `bookingHolds.acquire`, so normal calendars do not see it.
  - DA:
    - `unitHolds.isSpecialRateBooking` makes `holdKindOf` null, so a special booking holds no unit days and is not blocked by any.
    - Console Pending confirm skips the unit search and the dates-moved availability refusal.
    - `requestHolds` skips special requests.
    - Extensions of a special booking have no queue limit.
- **Extensions:** a per-day campaign adds its amount for each extra day (`computeExtensionQuote.specialPerDay`, a line on the extension page), and no discount applies. A once-per-rental campaign adds nothing.
- **Checked:** website 441/441, Bot 864/864, DA `test:special-rate` extended. The calendar was rendered with stock fully booked: all dates free, no badge.

## 2026-11-15 — Special rental rates: campaigns and one-time links

- Commits: website (this commit), Bot `371b998`, DA `b6c58c8`. **Deploy all three together.**
- **Admin** (website, new "ราคาพิเศษ / Special rates" tab):
  - Campaign fields: TH/EN name, devices, units open for rent, surcharge per day or once per rental, amount, link validity (24/48/72 h), open/closed.
  - Create a one-time link per customer (with a note), see each link's state and cancel a link.
  - Bot routes: `GET /api/admin/special-rates`, `PUT …/campaigns`, `POST …/links`, `POST …/links/:id/revoke`.
  - Store: site content `admin-special-rate`. The public site-content read refuses `admin-` keys, and the generic admin PUT refuses this key.
- **Customer link:** `/special/?t=TOKEN` redirects to `/?special=TOKEN`.
  - The page keeps the token in sessionStorage for this tab and removes it from the URL.
  - It loads `GET /api/special-rate/:token`, opens the booking form and shows a banner.
  - Device list: campaign devices only, priced with the surcharge.
  - `calcSummary` uses catalogue prices with no promotion, returning-customer, review, VIP or board-game discount, and adds the surcharge. The discount options are hidden.
  - The surcharge goes in a cost row with `special: true`.
  - The booking data carries `specialToken` and `specialHolderId`. The hold request carries `specialToken`.
  - Refusals (`special_*`) are explained in TH/EN.
  - The pay-later page prices edits with the rental's own `specialRate` (including `consoleIds`).
- **Bot** (`services/special-rate.js`):
  - **Campaign units:** a unit is taken by a paid link or a live hold. Holds last 30 minutes, or 24 hours for Wise.
  - **Booking holds:** acquiring a booking hold also takes a campaign unit.
  - **Booking context:** checks the link and the price (`specialPricingProblem`: campaign device, exact surcharge row, no discount, VIP or promotion), holds a unit and stamps `data.specialRate`.
  - **Payment:** checkout Beam link, pay-later link and Wise each re-check the unit (`checkRental`), and the checkout checks the base amount against `paymentPlan`.
  - **Request row:** Console Pending submissions never take `specialRate` from the page; it comes from the cached context or `rateForRental`.
  - **Using the link:** a paid Beam link calls `markPaid`. A lapsed hold whose rental was paid is found lazily.
  - **Contract:** counts the surcharge as rental.
- **DA:**
  - `promotionSnapshotJson.special` keeps the campaign (no new column).
  - `bookingCharges` adds `specialSurcharge` and drops the promotion, returning-customer, review and VIP discounts; `extraDiscount` still applies.
  - The surcharge line appears on the confirm card and on My rental.
  - Console Pending reads `data.specialRate`, quotes it, stores it on confirm and shows a badge. The change-dates grid offers no promotion price.
- **Not covered:** rental extensions of a special booking are priced at the normal rate.
- **Checked:**
  - Website 439/439 (`special-rate.test.mjs` is new), Bot 864/864 (`special-rate.test.js` is new), DA all tests except header-guard (`test:special-rate` is new).
  - In a browser with the API mocked:
    - the banner and device list are correct in TH/EN;
    - PS5 for 3 days prices as 1,200 + 300 with no discount, even with returning-customer and review ticked;
    - the admin tab renders.

## 2026-11-15 — One customer's devices: one reminder and one delivery card (padlocks and balance together)

- DA `00108c4`. Only DA needs a deploy.
- **Queue grouping** (`groupBookingTasks`, now exported): a non-company job is one per customer per day. The customer is identified by `customerTaskKey`, in order:
  1. the phone's last 9 digits;
  2. else the LINE account;
  3. else the name and contact as written.
  - The name no longer has to match. This is the same customer rule a time or place edit uses.
- **Reminders:** one job means one day-before and one same-day reminder for delivery and for return. They list every device by the name the customer knows (`deviceLabel`). The manual reminder does the same.
- **Delivery card** (`deliveryCardInput`):
  - For a non-company booking, the other rows of the job that pass `sameCustomerLeg(delivery)` join it. The card then shows the devices list, every padlock and one balance (`deliveryOutstandingBalance` over all of them).
  - The headline and alt text read "เครื่องทั้ง N เครื่อง…" / "Your N devices…".
  - The shop's delivery-card route adds `customerLegBookings` siblings.
- **Payment:**
  - `dispatchService.sameHandoff` lets `selectedPaymentMethod` and `deliveryArrivalBalanceDue` treat a paid customer handoff as paid.
  - `autoBookingPaymentService.applyToBooking` spreads an exact group transfer, received under the first rental's code, over the customer's delivery bookings, as it already did for company runs.
- **Checked:**
  - test:handoff-cards (new) covers grouping by phone written two ways and by LINE, 11,781 on one card with padlocks 111 and 222, and the four reminders in TH/EN.
  - All backend tests pass except header-guard (needs Sheets). The cards were rendered in TH and EN.

## 2026-11-15 — Identity photos: .jpg and .png only, said on every upload (TH/EN)

- Commits: website (this commit) and Bot `5a99ef0`. Deploy both. DA is unchanged.
- **Where:**
  - Website booking step 3 and the "Verify now" pop-up (they share `demoIdentityUploadGridHtml`).
  - Bot `/verify` (verify later, after paying).
  - Bot `/verify-identity` (verify to lower the deposit).
  - Bot LIFF contract page.
- **Shown under each upload's hint:** "📎 รองรับเฉพาะไฟล์รูป .jpg และ .png เท่านั้น" / "📎 JPG and PNG photos only (.jpg, .png)".
- **The picker:** it uses `accept="image/jpeg,image/png,.jpg,.jpeg,.png"`; on iPhone a library HEIC is then handed over as JPEG. Any other chosen file is refused and cleared, with "ไฟล์นี้ใช้ไม่ได้ รองรับเฉพาะรูปนามสกุล .jpg และ .png (ไม่เกิน N MB) กรุณาเลือกรูปใหม่ หรือกดปุ่มถ่ายรูป" (EN alike). N is 40 MB, or 15 MB on `/verify`.
- **The camera button:** it still takes the phone's own shot. Every photo is re-encoded to JPEG before it is sent, as before.
- **Checked:**
  - tests/identity-photo-formats.test.mjs (website) and test/identity-photo-formats.test.js (Bot), both new.
  - Website 433/433 and Bot 856/856.
  - The pages were rendered TH/EN, and a .webp was refused and cleared while a .jpg was taken.

## 2026-11-15 — One Booking Confirm for one customer's several devices (delivery once)

- DA `c915bad`. Only DA needs a deploy.
- **Case:** นัทธพงศ์ (not a company) rented MQ3-2 (671) and MQ3s (672), both delivered 16/11 at 11:00. Two bookings meant two confirmation cards.
- **Grouping:** `companyBookingGroup.customerOrderBookings`. It matches on the same name, the same phone (last 9 digits), the same start date and the same delivery time. It excludes company bookings, cancelled bookings, END/MAINTAIN and bundle partner rows. The earliest booking ID comes first.
- **Service:** `services/customerOrderConfirm.ts`.
  - `planOrderDelivery` (pure) charges the delivery once, on the earliest booking.
    - Other bookings lose `deliveryFee` and `deliveryDiscount`, and their balance (`transferBeforeDelivery`, else `cashReceive`) drops by the fee.
    - If only a later booking has the delivery and it is unpaid, the delivery moves to the earliest booking, balances with it.
    - A delivery that is already paid, or a row with a financial correction, is refused with a note for the shop.
  - The preview and the card (`customerOrderFlex`, TH/EN) list each device with its rental lines (from `bookingConfirmCostLines`), deposit and paid amount. The delivery appears once. Then come the grand total, paid, and due before delivery.
  - The confirm and edit links are issued on the first booking. The customer action already applies to every booking of that customer's leg (`customerLegBookings`).
  - An open reservation blocks the order card.
  - Sending writes the plan through `bookingRepo`, pushes the card, and marks Booking Confirm Sent for every booking.
- **Routes:** `/api/line/push/booking-confirm/:row/order-preview`, `/order` and `/order/send-test`.
  - The test route sends to `LINE_TEST_USER_ID` and writes nothing.
  - The single preview now returns `orderDeviceCount`, and the single-send dialogs point to the order button.
- **Booking Log:** a "📦 รวบยอดส่ง Booking Confirm (N เครื่อง)" button and a "🧪 ตัวอย่างการ์ดรวมให้แอดมิน" button on every booking of such an order.
- **Automatic senders** (`sendBookingConfirm` with `onceOnly`): when the order has 2 or more bookings and none has had a card, they send the order card instead. If part of the order already has a card, or the order card can't settle the delivery, they send the booking's own card as before.
- **Reminders:**
  - The runner and the manual reminder list every device for non-company grouped jobs.
  - The non-company queue task key normalises the phone and name, so "083…" and "+66 83…" are one job and get one reminder.
- **Checked:** test:order-confirm (new), using the screenshot figures: 12,181 grand total, 400 paid, 11,781 due. All backend tests and tsc pass, and the card was rendered in TH and EN.

## 2026-11-15 — Customer time/place edits reach every booking of the handoff

- DA `e43a3b5`.
- **Case:** TCL rented an XBOX Series X and an XBOX Series S, both returning 15/11. The customer moved the return to 12:00 and only one booking changed; the other kept 11:00 and got its own 11:00 reminder.
- **Cause:** `companyDeliveryRows` only grouped company bookings, and only for delivery.
- **New grouping:** `companyBookingGroup.customerLegBookings` — same phone (last 9 digits) or same LINE account, same leg date, not cancelled, leg not done, no bundle-partner rows. It is united with `companyRunBookings`, for both legs.
- The customer edit and confirm now save the time, place and confirmation on every row. The auto driver call (`armReturnPickupOnConfirm`) and the location/note flags also go to every row.
- `detailsSavedFlex` adds a "🎮 ใช้กับทั้ง N เครื่อง" / "All N devices" line.
- **Checked:** test:handoff-group (new); all backend tests 151/152 (`header-guard` needs Sheets credentials); tsc passes; the card was rendered in TH and EN.

## 2026-11-14 — Unit clash: return un-tick checked; unpaid website requests hold a unit

- Commits: DA `fd8cc87`, Bot `ba5c218`, website (this commit). **Deploy all three together.** With only DA deployed, the website would count a customer's own request against their own payment.
- **Return un-tick:** `GuardedBookingRepo.setDone(return, false)` runs the guard inside the save lock. It refuses with "เอาติ๊ก "จบงานรับคืน" ออกไม่ได้: …" (409 on `/api/bookings/:row/done` and `/api/public/bookings/:row/done`).
- **Unpaid website requests** (`services/requestHolds.ts`):
  - Every live Console Pending request holds one unit of its model on its dates. Live means: not cancelled, not booked, and inside its window (12 h; Wise 7 days; pulled back 7 days).
  - Requests are placed oldest first. One customer's same device and dates count once. With no unit left, the request holds nothing.
  - Added in `withExtensionHolds`, so the guard, the public queue, the stock date check, unit search and the change-dates grid all see it.
  - A request's own booking is never blocked by its own hold:
    - `findUnitClash` skips it by rentalId;
    - `unitForNewBooking(rentalId)` (Console Pending confirm and the booking form) filters it;
    - the Console Pending suggestion excludes it.
  - Public queue ranges carry `request: requestKey(code)` (FNV-1a), and a request range doesn't make a unit "out today".
    - `/api/public/availability/check?rental=` skips the asking request.
    - The Bot's booking-hold passes the checkout's code.
    - The website's `rowAvailableForRange` skips its own key.
  - The clash message names the request and says to cancel it in Console Pending.
- **Checked:**
  - DA: test:request-holds and the un-tick case in test:unit-clash-guard. All backend tests: 150/151 (`header-guard` needs Sheets credentials).
  - Website: 431/431, including the own-request case. The key matches the app's.
  - Bot: 853/853.

## 2026-11-14 — Change-dates grid, tap feedback, pinned calendar dates, unit-clash review

DA `e250a6e`, `d8c5fa5`, `b60a7a2`. Codex's earlier attempt at these left nothing pushed; its only commit since 12/11 was `87b99ca` (completed deliveries → return scheduling, unrelated).

**Change-dates page** (`/c/rental/modify`):
- Each day shows its weekday (TH/EN), via `services/changeDateGrid.ts`.
- With a 3-day grid, a free Monday or Tuesday shows "โปร ฿999" / "Deal ฿999". The price comes from `bookingCharges` at the unit's daily rate, so the quote matches. Other lengths show no promotion at all.
- A sticky bottom bar shows the new start → new return (weekday, date, time), the number of days and the deal, next to "ดูราคาใหม่".

**Tap feedback:**
- `services/tapFeedback.ts` is a middleware on every `/c` HTML page.
- A tapped link or a sent form shows a "please wait" card (TH/EN), and a form can be sent once.
- Cancelled taps, tel/LINE links, new tabs, Back and returning from another app are handled.
- `window.ajWait()` is there for navigation done by a page's own script.

**Queue calendar → รายเครื่อง:** the dates row pins under the modal header while scrolling down, and it follows the grid's sideways scroll (`measureInWindow` on scroll; onLayout did not fire after the tab switch on web).

**Unit-clash review:**
- Every Booking write already went through `GuardedBookingRepo`. Bundle partner rows are covered by the parent's guard, and the website rule matches unitHolds.
- Added:
  1. `GuardedBookingRepo.exclusive`: hold-changing saves run one at a time, so concurrent saves can't both pass. A nested save inside the lock runs straight through.
  2. These now count others' open extension and modification holds (`withExtensionHolds`): `startDayOptions`, bundle availability in `getExtrasOffer`, and the Console Pending unit suggestion.
- Left as is:
  - Booking Log manual unit change (owner override, by design).
  - Un-ticking "จบงานรับคืน" (setDone false) re-holds the return day without a check.
  - A website request that is not paid yet holds nothing until payment. The paid-but-no-unit fallback applies.

**Checked:**
- New tests: test:change-date-grid, test:tap-feedback, test:queue-sees-open-requests, and a concurrent-save case in test:unit-clash-guard (it fails without the lock).
- All 150 backend test scripts: 149 pass. `header-guard` needs live Sheets credentials.
- tsc passes on both apps.
- Pages driven in a browser: change-dates TH/EN with 3 and 5 days, tap feedback, calendar pin.

## 2026-11-12 — Console Pending: "ลูกค้าโอนเข้า Wise" + confirmation email

- Commits: Bot `2b9a77f`, DA `ec23eac`. Deploy the Bot first or together with DA.
- New button "💸 ลูกค้าโอนเข้า Wise" under the bank button.
  - Same dialog and flow as the bank transfer: full amount or reservation, reference, verified.
  - Uses `channel: 'wise'`. The Bot records it as paymentMethod wise / source wise_manual.
  - Creates the Booking and sends the LINE card in the customer's language.
  - The old English-only "ยืนยันเงินเข้า Wise" button and its overlay were removed from the modal. The Bot's `/wise-payment/*` routes are left unused.
- Confirmation email after a bank or Wise confirmation:
  - The Bot's `completePaidRental` emails the rental's address and returns `emailStatus` (sent / already_sent / no_email / failed).
  - On no_email or failed, DA sends `shopConfirmationEmail(bookingId)` (now exported from routes/paymentSummary.ts), which uses the profile email and the language by name.
  - The success dialog reports the outcome.
- `validBankReference` accepts a leading # (Wise transfer numbers).
- Checked:
  - Bot: 853/853.
  - DA: test:console-pending-restore-bank 10, reservation 75, shop-confirmation-email, flex-ledger; tsc on both apps.
  - Both buttons were driven in a browser harness.

## 2026-11-12 — Return-time card: after-hours wording, map pin

- DA `447acf5`.
- Delivered after 20:00: Return Time is 20:00 (as before). The card now says "ร้านรับคืนเครื่องไม่เกินเวลาร้านปิด 20:00 น. จึงนัดรับคืนเวลา 20:00 น. ในวันคืนเครื่องครับ" / "We collect returns no later than 20:00, when the shop closes…" and gives no delivered hour. Before 10:00 is worded the same way.
- A pickup place that is a Google Maps link or bare coordinates shows as "ตามหมุดแผนที่ (ปุ่มด้านล่าง)" with a "ดูจุดรับคืนบนแผนที่" button.
- Checked: test:handover-time (21:14 → 21:00 / 20:00, 20:10 → 20:00, link and coordinates), card-preview, flex-ledger; TH and EN previews rendered.

## 2026-11-12 — Return-time card after delivery

- DA `4f2033a`.
- When the first delivery close moves the main row's Return Time (handoverTime), `notifyReturnTime` pushes the customer card "🔁 นัดรับคืนเครื่อง" / "Your return pickup time" (`handoverTimeFlex.ts`).
  - Content: the delivered hour, return date, time and place, the ±20–40 min driver note, the rental ID, and a `return_edit` button.
  - Sent once per booking, date and time (retry key).
  - Skipped when the time is unchanged, the booking is cancelled or already returned, or there is no LINE.
- The card is in the staff card preview suite.
- Checked: test:handover-time, card-preview, flex-ledger, once-cards, lalamove-dispatch; TH and EN previews rendered.

## 2026-11-12 — Rental change holds its new days; one driver card; delivered hour → return time

- DA `730b4b7`.
- **Rental change dates.** The quote and the payment were already checked by unitHolds. There were two gaps:
  - `findUnitForDates` ignored open extensions;
  - an open MOD request didn't hold its new days.
- Fix: `extensionHolds.modificationHoldRows` now adds rows for `pending_payment` (not expired) and `paid` requests, keyed by the booking's own row. They are included in `withExtensionHolds`, so the save guard, the website, other changes and `findUnitForDates` all see them.
- **Duplicate "ได้คนขับรับคืนแล้ว"** (AJ-20261031-R0040). Every customer card in `dispatchService` now has a once-key: driver intro/details per driverChangeCount and driver, photo, pickedUp, near:N, nearby, arrived, change and cancel notices, return arrived and proof, and an ETA update per 10 minutes.
- **Delivered hour → Delivery Time and Return Time** (`services/handoverTime.ts`). Runs on the first delivery close, by hand or by Lalamove/Grab (`deliveredAt = job.completedAt`). Rounding: ≤15 min → :00, ≤45 → :30, otherwise the next hour. Return is held to 10:00–20:00. Bundle partner rows and the handoff's rows are included. A return already done keeps its time.
- Checked: new test:modification-holds, test:handover-time and the two-server case in test:lalamove-dispatch (445). Related suites pass, and so do tsc and flex-ledger.

## 2026-11-12 — LINE Reply usage moved to the Delivery App Profile

- Commits: Bot `684ae7e`, DA `2a7a083`.
- DA Profile has a new card, "💬 LINE Reply เดือนนี้". It shows:
  - used / 25,000 with a bar (green, amber at 80%, red at 90%);
  - free messages remaining, the month's projection, days counted and the busiest day;
  - last month's total.
- How it works: DA `GET /api/line/reply-usage` (staff login) → `askBot('reply-usage')` → Bot `POST /api/integrations/delivery-app/reply-usage`. The Bot route is HMAC-signed and returns the same `replyUsage()` as the LIFF admin. Read-only.
- The owner no longer uses the LIFF contract page. The LIFF ⚙️ button "can't be pressed"; not investigated, and the LIFF menu item was left as is.
- Checked: the card rendered in a browser harness (normal, ≥90%, error); backend and frontend tsc pass; flex-ledger 30/30; bot tests 851/851. The live Bot↔DA call is not checked; it needs both deployed.

## 2026-11-12 — AJ LINE Broadcast: filter followers like LINE OA

- Bot `9fcf626` (`/broadcast`).
- Target "ผู้ติดตาม LINE OA ทั้งหมด" now has the LINE OA filters, in TH and EN:
  - area: Bangkok, Pattaya, Northern, Central, Southern, Eastern, NorthEastern, Western (`th_01`–`th_08`);
  - age: 15–19 … 65–69, 70+;
  - gender;
  - friendship period: ≤6, 7–29, 30–89, 90–179, 180–364, 365+ days;
  - OS: iOS, Android.
- How the filters combine: several choices in one filter mean any of them, and different filters must all match. Adjoining age or friendship bands are joined into one range.
- Maximum now works for followers too (up to 1,000,000; with `upToRemainingQuota`).
- A filtered or capped campaign is sent by LINE narrowcast (`filter.demographic`, same retry key). Unfiltered campaigns still use broadcast.
- After sending, the campaign stays "sending" until `getNarrowcastProgress` reports the outcome. It then records delivered and failed counts. If LINE's errorCode 2 says too few followers match, the list shows "ผู้ติดตามที่ตรงตัวกรองน้อยเกินไป".
- LINE gives no count in advance. Followers whose attributes LINE doesn't know are left out when a filter is used.
- Checked: bot tests 851/851, including 3 new narrowcast tests. The page was checked in a browser, TH and EN, at desktop and phone width.
- Not checked against live LINE. Narrowcast with a demographic filter needs LINE's minimum target reach.

## 2026-11-12 — FAQ "พัทยา/ชลบุรี เช่าได้ไหม": check the fee yourself

- Website `index.html` (and the depth demo's default text):
  - The answer now reads "สามารถเช่าได้ แต่ค่าจัดส่งทั้งหมดลูกค้าเป็นผู้รับผิดชอบเอง กดปุ่มเช็คค่าจัดส่งได้ด้วยตัวเอง" / "Yes, but the customer pays all delivery costs. Check the delivery fee yourself with the button below."
  - A "เช็คค่าส่ง" / "Check delivery fee" button closes the FAQ and opens the rent/delivery quote pop-up (`openQuotePopup("faq")`) in the page's language.
  - The item is matched by its question (พัทยา/ชลบุรี/Pattaya/Chonburi), so an answer saved earlier in the admin also shows the new text and button. This applies to both the on-page FAQ and the FAQ pop-up.
- Checked: TH and EN in a browser (one button; the pop-up opens with lang=th or lang=en), website tests.

## 2026-11-12 — Return pickups called 20 minutes early by default

- DA `e31173c`.
- Customer return page (`renderPage`, return only): a green note under the time, in TH and EN — the driver is booked automatically and may arrive about 20–40 minutes before or after the chosen time, depending on traffic and weather.
- `autoDispatchService`:
  - `RETURN_DEFAULT_LEAD_MINUTES = 20`.
  - `effectiveLeadMinutes(plan, leg, global)` returns the plan's own lead if set, else 20 for a return, else the all-jobs lead.
  - `armReturnPickupOnConfirm` writes lead 20 when the customer saves. If the plan is already on, it saves only the lead, so `armedAt` and the manual-takeover check are kept. A lead set by staff is kept.
  - `maxLead` includes 20, for the midnight case.
- `LalamoveDispatchModal` prefills 20 for a return; staff can edit it.
- Note: returns now ignore the all-jobs lead unless a job has its own value. Deliveries still follow the all-jobs lead.
- Checked: `test:auto-dispatch` (new cases), `test:return-window` 52, the page rendered in TH and EN, tsc.

## 2026-11-12 — One change request per booking; duplicate-card audit

- Booking 652 had six identical ฿600 MOD requests, one per press of "ยืนยันการเปลี่ยนแปลง". Six exact matches also meant the slip matched none.
- DA `903b37c`:
  - `openModificationRequest` takes a per-booking turn. It reuses the open request with the same choice (dates, device, accessories, option, amount) or supersedes the open ones (`cancelled`, "superseded by …").
  - `retireOtherRequests` runs when a change is applied.
  - `newestPerBooking` collapses old copies in slip matching and in the staff list. The list shows "ซ้ำ N ครั้ง".
- Audit of cards that could go out twice:
  - Dispatch cards are all sent under `withJobLock` except the confirmation, fixed in `2590432`; it now also carries a retry key.
  - Reminders could overlap ticks: one tick runs at a time now, with retry keys.
  - The extension "paid, not moved" card was re-sent on every repeat. It now goes out once (durable marker). The applied card has a retry key.
  - The paid-change card has a retry key.
  - New `lineService.retryKeyFor(marker)` builds the X-Line-Retry-Key. LINE answers a repeat with 409, which is treated as sent.
  - Already safe: booking confirmation (lock + marker), refund cards, Bot Beam webhook.
- Bot `ffcc8be`: LINE webhook events are deduplicated by webhookEventId (redelivery), kept 24 h and capped at 5,000.
- Checked: DA suite 144/145 (header-guard needs Sheets credentials), `test:once-cards`, `test:modification-slip`, dispatch 443, Bot 848.

## 2026-11-12 — Trip request card sent twice (fixed)

- PS5-6 (AJ-20261106-R0101) received "ร้านส่งคำขอเรียกรถรับคืนแล้ว" twice at 09:40.
- Cause: `confirmTrip` saves the job with its `orderId`, then sends the confirmation outside `withJobLock`. The staff panel's `refreshJob` of the new trip ran `sendMissingConfirmation` on the stored copy at the same time and sent the card again.
- DA `2590432`: `sendMissingConfirmation` is single-flight per jobId. A second caller waits and copies `sent.confirmed`, and the stored job is re-read before sending.
- `test:lalamove-dispatch` reproduces the race: 2 cards before the fix, 1 after; 442/442 pass. The other delivery and return tests pass.

## 2026-11-12 — A paid rental change by slip is applied, confirmed and recoverable

- Case: AJ-20261109-R0004 (จิรายุทธ) changed 3 → 7 days (21–24/11 → 21–28/11) from the My rental link (MOD-HI3DB00J). They paid the ฿600 difference by Krungthai slip in LINE (sent in an album with screenshots). The booking did not change, and the customer got no card.
- Causes:
  1. A change request opened from the link stored `lineUserId: ''`, and `findModificationForSlip` needed it.
  2. For a customer with a booking, the Bot's verified-slip path only compares the slip with the booking balance (`handleVerifiedBookedSlip`). It never asks about pending changes or extensions.
  3. `settleModificationPayment` told only the shop. It sent no customer card and did not add the money to `paidAmount`.
  4. There was no staff path to apply a paid change by hand.
- Fix, DA (`31461f5`, wording fixed in `f4e5d19`):
  - `findModificationForSlip` matches tier by tier: the request's LINE account, then the rental code, then the LINE account bound to the booking (`lineUserIdForBooking`), then the payer's first name on the slip. It needs exactly one candidate at each tier. Slip options are transfer, qr and wise.
  - New requests fall back to the customer's bound LINE account.
  - `POST /api/integrations/aj-rental/slip-pending-request` (allow-listed). It returns `{kind, referenceId, rentalCode, language, alreadyPaid}`.
  - When settled: `paidAmount` += paid; `confirmPaidModification` pushes `rentalModifiedFlex` with `paid` (TH/EN, once via a durable marker); the shop alert shows the paid amount.
  - `settleModificationPayment` accepts `allowExpired` for a staff confirmation.
  - Booking → "เช่าต่อ/เปลี่ยน (n)" lists changes from the last 14 days. "ได้รับเงิน ฿… แล้ว · เปลี่ยนรายการ + ส่งการ์ด" calls `POST /api/extension-pending/changes/:id/confirm-paid`.
- Fix, Bot (`3b32be8`): before the balance logic, every verified slip calls `slipPendingRequest`.
  - On a match, `completePendingRequestSlip` forwards the payment with `referenceId`/`modificationId`/`extensionRequestId` and the payer's name.
  - It replies with one receipt card in the request's language (new purpose `modification`), records the payment through the usual Discord/Telegram/email path, and tells the admin if the change could not be applied.
  - If the lookup fails, the old path is used.
- Owner action after deploy: Booking → "เช่าต่อ/เปลี่ยน" → MOD-HI3DB00J → confirm ฿600. The request's 12 h window ends about 13:30 on 12/11; the staff confirm ignores that.
- Checked: DA `test:modification-slip`, DA suite 143/144 (header-guard needs Sheets credentials), Bot 845, the staff list rendered and confirm pressed in a browser, tsc.

## 2026-11-11 — DA Stock: "สถิติคิวแน่น" and periods for both queue statistics

- DA `b7c7a5a`.
- New button "🔥 สถิติคิวแน่น", placed before the idle stats button. The idle stats button is renamed "📊 สถิติคิวว่าง".
- `BusyStatsModal` reads `GET /api/inventory/busy-stats?from&to` (`busyStats` in `services/idleStats.ts`). Per unit:
  - rented days in the period, and their % of the period's days since the unit's first booking;
  - rentals touching the period, and their average length;
  - the longest run of rented days (merged and clipped to the period);
  - the current run, days booked ahead, and maintenance days (not counted as rented).
- BusyStatsModal tabs: rented days, rentals, longest run, and per model (utilisation, totals, busiest and quietest unit).
- `StatsPeriodPicker` serves both screens. Choices: all history / 30 / 90 / 180 / 365 days / this month / custom dates.
  - Busy stats: the period may run into the future, and booked days count.
  - Idle stats: the period stops at today. "Now" means the period's last day. Ended gaps are clipped to the period, and idle days and share are added.
- Checked: `test:idle-stats` (periods and busy stats), both modals rendered in a browser running the real stats code (all tabs, presets and custom dates), the Stock buttons, tsc.

## 2026-11-11 — DA Stock: "สถิติเครื่องว่าง" (idle stats)

- DA `4cc3b3f`. A button beside "ปฏิทินเช็คคิว" opens `IdleStatsModal`, which reads `GET /api/inventory/idle-stats` (`services/idleStats.ts`).
- Per unit:
  - the idle run that includes today (from the day after the last return to today, in days), the next booking, and the whole free run until it;
  - the longest idle run that has ended, plus the 5 longest, the gap count and the average;
  - busy days and % over the last 30 and 90 days (from the first booking);
  - first booking, last return, booking count;
  - a warning when the last return day passed within 7 days without "จบงานรับคืน".
- States: idle, rented (until), maintain (until), never rented, and "inventory_out" (Inventory says Rented/Booked with no booking; kept out of the ranking).
- Tabs: ranked "ว่างนานสุดตอนนี้", ranked "ว่างนานสุดที่ผ่านมา", and "ทุกเครื่อง". There are category chips, search, and a summary (idle now, average idle days, rented, in maintenance).
- Busy-day rule:
  - Busy: start to return day inclusive, with END (finished) rentals, unpaid holds, MAINTAIN and bundle partners included.
  - Not busy: cancelled and dates-pending rows.
  - Counting starts at each unit's first booking. END units are omitted.
- Checked: `test:idle-stats`, the modal rendered in a browser (3 tabs, detail, search), the Stock button, tsc.

## 2026-11-11 — Date badge moved to the picture's top edge

- The owner found the "ว่าง 12/11/2026" / "กำลังเช็คคิว" badge (EN "Available …" / "Checking dates") still took too much of the picture.
- In the device rail it now sits on the picture's top edge (`top:-9px`), mirroring the games pill on the bottom edge. About half of it is in the card's top padding.
- Every rail picture has `overflow:visible; min-height:0`, so cards without the pill (PS Portal) show the badge the same way and picture heights stay equal.
- Checked: TH and EN rendered in a browser, website tests 430.

## 2026-11-11 — "ราคารวม 10 เกมแล้ว" pill moved to the picture's bottom edge

- The owner said the pill covered too much of the console picture.
- It now sits on the picture's bottom edge (`bottom:-11px`): about half overlaps the picture, the rest is below it.
- The device name moved down to 14 px after the picture, so the pill never touches it (measured: 9 px gap).
- A "ready on" flag on that card moves up 11 px to sit above the pill.
- The picture box keeps its height: `min-height:0` stops the visible overflow from stretching the aspect-ratio box.
- Checked: TH and EN rendered in a browser (picture height the same with or without the pill), website tests 430.

## 2026-11-11 — "Bookings sent" now counts website bookings; "price includes 10 games" on every card

- Stats page "จำนวนวันเช่าที่ลูกค้าเลือก → ส่งรายการจอง" showed 0 although bookings came in.
  - Cause: `booking_handoff_started` was sent only by the LINE, WhatsApp and Messenger hand-offs. The website's own agreement-and-payment flow and "copy" never sent it.
  - Fix, website: `trackBookingSubmitted` in `submitRentalToSheet` sends it once per rental (localStorage key) after the Console Pending row is saved, on every path, channel `web` for the site flow. The three per-channel calls are removed. Same in the depth demo.
  - Fix, Bot `795c2e7`: handoffs, daily bookings and booked days count once per Rental ID.
  - Bookings before this deploy cannot be recovered in these stats; counting starts after the website deploys.
- Website wording and look:
  - The detail line "เลือกเกมได้ (สูงสุด) 10 เกม" or "Choose up to 10 games", whatever the shop stored, now shows as "ราคาเช่ารวมเกม 10 เกม 🔥" / "Rental price includes 10 games 🔥". This is done by `consoleDetails` through `isGameLimitDetail` and `gamesIncludedLine`.
  - The line is highlighted on the console cards (`.detail-games`, yellow).
  - The device rail: every device with "ดูเกมของเครื่องนี้" gets a pill on its picture, "ราคารวม 10 เกมแล้ว" / "10 games included" (`.before-rent-device-games-tag`, above the not-ready flag when there is one). The name sits 4 px lower. Those devices are PS5, PS5 Pro, PS4, Switch 2/1, Xbox X/S, ROG Xbox Ally X, Legion GO2, Steam Deck OLED, Quest 3/3s.
- Checked: website 430, Bot 841, the rail and cards rendered in a browser TH/EN.

## 2026-11-11 — "Send confirmation email" button fixed on phones

- DA `3cdd6c0`: on a phone the button showed as a tall empty blue box. Its `flexBasis: '100%'` became its height in the card's column layout.
- It is now a normal-height button; it fills the row only on wide screens, via `actionFull` like the other buttons. It opens the confirmation sheet as a centred pop-up.
- Checked: the real Booking Log rendered in a browser at phone and wide widths (button 41 px tall), the pop-up, tsc.

## 2026-11-11 — Trip and payment-request links on app.ajgamerental.com

- DA `8ca4946`: the problem was "คัดลอกลิงก์" beside "เปิดหน้าลูกค้า" on a delivery job, which still gave `ajgamerental.com/trip/?t=…` (the website forwarder).
- `brandedTripUrl` now gives `app.ajgamerental.com/c/trip/<token>?lang=` when customer pages are on the shop's own name. So does `paymentRequestUrl`, the payment-request card link and its language switch, as `/c/payment-request/<token>`.
- The forwarder is used only when CUSTOMER_ACTION_BASE_URL is the Render name. Links already sent keep working; the website forwarders stay.
- Checked: `test:lalamove-dispatch` 440, payment-request and its page, trip-live, public-host, my-rental-link, tsc.
- Takes effect after the DA deploys.

## 2026-11-11 — One way to rent on the guide; "send confirmation email" on every booking

- Website `index.html` (and both demos), rental guide step 0:
  - The chat way (Line / Facebook, "send 4 details") is removed. Only the website way is left.
  - Title: "ทำรายการเช่าผ่านเว็บไซต์" / "Rent through the website".
  - The button reads "จองคิวเช่า" / "Book a rental". It closes the guide and opens the booking page, as the menu's "จองคิวเช่า" does.
  - The single card spans the full width.
- Confirmation email, Bot `0cf4900` + DA `2b4bc3a`:
  - The problem: the email went out only when a payment was recognised. #660 (Lawrence, paid by Wise) and shop-made bookings got none.
  - Every DA Booking card has "📧 ส่งอีเมลยืนยันการเช่า". The sheet shows the language (by name), the recipient (the website booking's email or the Customers profile, editable), the subject and the payment line from the payment summary, plus a "paid in full" switch for payments the system never saw. Nothing is sent before Send.
  - DA `POST /api/payment-summary/confirmation-email` sends the summary lines to Bot `/api/integrations/delivery-app/rental-confirmation-email` (signed). The Bot sends the usual layout and attaches the agreement when the rental has one.
  - With nothing paid, the email shows the amount due, not the website's unpaid summary or pay link.
- Checked:
  - Website: 429 tests, plus the guide in a browser for TH/EN on the 3 pages.
  - Bot: 840 tests.
  - DA: `test:shop-confirmation-email` (its payload also run through the Bot's builder), the sheet rendered in a browser, tsc backend and frontend.
- Takes effect after deploying the website, DA and Bot.

## 2026-11-12 — A pending extension holds its days (no extension clashes with a delivery)

- Owner case: PS5-7 is out and the renter extends 3 days. If the new return day lands on another customer's delivery of the same unit, that must never happen.
- Already true before this: the extension dropdown on the customer page (DA `customerExtension.ts`) and the server check stop at the day before the next booking. For example, next delivery 18/11 and current return 12/11 allow at most 5 days (back 17/11).
- Gap closed, DA `4ef0f5d`:
  - While an extension awaits payment, the Booking Log still shows the old return day, so the website or the shop could sell those days.
  - New `services/extensionHolds.ts`: open requests (`pending_payment` not expired, `payment_verification_pending`, `paid` not applied) hold old return+1 → requested return under the booking's own row and bundle.
  - Used by `GuardedBookingRepo`, `unitForNewBooking`, `/api/public/availability(/check)` (so the website via the Bot), inventory `/availability`, and other rentals' `extendableDays`.
  - A request never blocks its own booking. An unreadable extension sheet falls back to bookings alone. The queue calendar still shows bookings only.
- Website and Bot: no code change needed. The website reads the DA public queue through the Bot, so pending-extension days now show as taken.
- Checked: new `test:extension-holds`, DA suite 140/141 (header-guard needs Sheets credentials), tsc backend and frontend.
- Takes effect after the DA deploys on Render.

## 2026-11-12 — One queue rule for the website and the delivery app (full audit)

- Audit findings:
  - (1) The website drew its calendar from whichever answered first, the Bot (an Apps Script proxy) or the Apps Script directly. That script's rules are not in any repo and could differ from the DA save guard.
  - (2) The Bot's pre-payment booking hold took the unit count from the browser and checked only other holds, never real bookings.
  - (3) A unit Inventory marks out with no booking and no date read as free in the website's range check.
  - (4) DA extensions ignored MAINTAIN rows, bundle second devices and multi-unit cells.
- DA `f5a938c`:
  - `services/publicAvailability.ts` + `GET /api/public/availability`: every unit's held days by `unitHolds`, in the shape the website and Bot read, with no customer data. A no-date Inventory hold is published as a one-year range.
  - `GET /api/public/availability/check`: free units of a model for a range, return day inclusive. Both endpoints are on the version-gate allow list.
  - `extendableDays` uses `heldCodes`/`heldDays`.
  - Booking form warnings skip "Payment and dates pending" rows.
- Bot `18e651c` (branch + main):
  - `/api/availability` reads the DA first and falls back to the Apps Script; `_ajSource` says which.
  - `POST /api/booking-holds` counts free units with the DA check and refuses `queue_full` before payment. If the DA does not answer, the browser's count stands, and the DA guard still refuses at booking.
- Website `7e6339f`:
  - Asks the Bot first; the Apps Script only after a Bot failure or after 6 s (12 s for the final check).
  - `queue_full` shows `queueFull` (TH/EN).
  - Together with `59fbfeb`, a return day is never another rental's start day.
- Unchanged: the DA save guard on every write, and the owner-only clash override (`8cb9f52`) as the only way to save a clash.
- Checked:
  - DA `test:public-availability`: 1,050 unit × range comparisons with the guard.
  - A one-off cross-check passed the DA payload through the Bot's `releaseFinishedRanges` and the website's real `normalizeAvailabilityRows`/`rowAvailableForRange` (extracted from index.html): 1,470 cases, 0 mismatches after fixing (3).
  - DA suite 139/140 (header-guard needs Sheets credentials), Bot 833, website 429.
- Deploy order does not matter: until the DA is deployed, the Bot uses the Apps Script and the hold keeps the browser count.

## 2026-11-12 — Owner may save one clash on purpose (to fix existing clashes)

- DA `8cb9f52`. Fixing existing clashes (e.g. #604/#641/#658 on PS5-6/PS5-12) needs an intermediate save that still clashes; the guard refused it.
- Booking form POST/PUT accept `overrideClash: true` for the owner's login only (`CLASH_OVERRIDE_USERS`, default `ADMIN_USERNAME`). The save runs in `withClashOverride` (AsyncLocalStorage), and `GuardedBookingRepo` lets that one clash through with a `[unit-clash] saved by owner override` log. 409s carry `canOverride`; other logins asking get 403 `clash_override_owner_only`.
- App: the owner sees "บันทึกทั้งที่คิวชน (เจ้าของร้าน)" after the clash message (after declining a suggested switch). No override anywhere else: website, payments, Console Pending, customer changes and extensions, AI.
- Checked: test:booking-unit-clash 10 (owner saves, staff 403, one save only), 23 booking/queue suites, BE/FE tsc.
- Noticed, not changed: `backend/src/routes/auth.ts` has login passwords in the tracked file (owner's default and a second account). They belong in Render env; the owner should rotate them.

## 2026-11-12 — Inventory: Clone button

- DA `31c7cfd`, `screens/InventoryAdminScreen.tsx`. Each unit has **Clone** (beside Edit): the add form with the same category, device name, deposit, daily and weekly rate; days until next booking, available date, warranty, notes and serial number blank; status Available; Device Code = next free number of the model (PS5-2 → PS5-3, skipping taken ones; no trailing number → "-2").
- Saving (add or edit) refuses a Device Code another unit already has, case-insensitive.
- Checked in Chromium (clone PS5 and XBOX Series S, duplicate refused, saved payload) and FE/BE tsc.

## 2026-11-12 — Website calendar: no return on the day the next rental starts

- Report: XBOX Series S booked 21–24/11 (#652), yet the website calendar allowed 18/11 → return 21/11.
- Cause: `rowAvailableForRange` (index.html) treated the new rental as half-open `[start, return)`, so its return day could equal another rental's start. The other direction (start on another's return day) was already refused, since stored ranges run to return + 1.
- Fix: `end >= range.startDate`, so the new rental's return day is held too. Same in index-demo.html and index-depth-demo.html. It covers the calendar cells, the start/return gate and the final fresh check before payment, which all use this function.
- Same-day hand-over stays possible only after the return job is done: the device then reads Available and `normalizeAvailabilityRows` drops the ended range, as before. The delivery app's save guard (DA `7abc5d8`) refuses any such booking regardless.
- Test: `tests/same-day-turnaround.test.mjs` runs the extracted function on the owner's case (fails on the old code); all 428 website tests pass.

## 2026-11-12 — Every customer link on app.ajgamerental.com (คิวเช่า TH/EN copies included)

- DA `53423e0`. The Booking "คิวเช่า" 📋 TH/EN copies still gave `ajgamerental.com/my-rental/?t=…`, and a return page had opened on the Render name.
- Cause: links used the own name only when `CUSTOMER_ACTION_BASE_URL` parsed as `https://app.ajgamerental.com`; unset or written without `https://` they fell back (website forwarder, or the Render name). 19 places also read the variable directly with the Render name as fallback.
- Now `publicHost.customerBaseUrl()` defaults to `https://app.ajgamerental.com` (Render custom domain on this service), normalises a scheme-less value or a path to its host, and every customer link uses it. `/c/*` on the Render name 301s to it. An explicit Render value is still honoured (shop-copied links then go via the website).
- Owner can still check the Render env value; the links no longer depend on it.
- Checked: test:public-host, test:my-rental-link 221, backend suite 138/139 (header-guard needs Sheets credentials), BE/FE tsc.

## 2026-11-12 — Queue calendar: clearer weeks, one month by default

- DA `35f786c`, `components/StockCalendarModal.tsx` (+ StockScreen `keepPlace`).
- Readability: alternate weeks on a tinted band, 2px week rule, a day-number strip per week, month cards with a dark title bar when several show; lines have no outline (colour caps at start/return only); clash lines a thin red underline; out-of-month days grey, past day numbers grey, today light blue.
- Month mode: "ดูทีละ 1 เดือน (เต็มจอ)" (default) / "ดู N เดือนตามความกว้างจอ" (shown when 2+ fit). Each open from the Stock button resets to the current month and one month; returning from a booking opened in the calendar keeps its place.
- Checked: FE/BE tsc, flex-ledger 29; Chromium 2000px (opens on Nov at 1 month, toggle → Nov–Dec, › → Dec–Jan, reopen → Nov at 1 month) and iPhone (no toggle, taps/drags unchanged, booking jump).

## 2026-11-12 — No unit clash can be saved; queue calendar shows every line, more months when wide

- DA `7abc5d8`. The owner's clashes (PS5-1 #623/#604, PS5-7 #658/#651, a same-day hand-over) came from the "save anyway" overrides: Booking form ("บันทึกทั้งที่คิวชน", "คง … ตามเครื่องจริง"), Console Pending ("สร้างต่อทั้งที่คิวชน") and the paid auto-confirm, which booked a paid request onto a taken unit with a "คิวชน" note.
- Rule (`services/unitHolds.ts`), shared by the save guard, `conflictFor`, `stockAvailabilityOn` and the queue calendar:
  - a booking holds its unit start → return day inclusive, so never out again on the day it comes back;
  - once its return job is done (จบงานรับคืน) the return day is free;
  - MAINTAIN and unpaid holds count; Cancelled/END/dates-pending do not; bundle partner included.
- `GuardedBookingRepo` wraps `bookingRepo` (sheets/dual/pg). Any add/update that changes what a row holds is checked → `UnitClashError` 409 `unit_clash` naming the other booking. Narrowing and unrelated edits still save, so existing clashes can be fixed.
- Overrides removed (server ignores `allowUnavailable`; app dialogs offer only "use the free unit" or go back).
- Paid with no free unit: not booked; stays in Console Pending; money stays on its rental code; one staff alert "⛔ ชำระแล้วแต่ไม่มีเครื่องว่าง" (`booking_blocked`); the Bot gets matched/booking/created:false so the customer keeps the normal "payment received" card; the 10-minute reconciler books it once a unit is freed.
- Queue calendar: no "+N" (week rows grow to fit every line); 2 months side by side from ~1540px, 3 from ~2300px; free counts use `heldEnd`.
- Existing clashes are not changed automatically; the owner fixes them from "ต้องดู".
- Checked: BE/FE tsc; backend suite 137/138 (`test:header-guard` needs Sheets credentials); new `test:unit-clash-guard`; updated booking-unit-clash, console-pending-unit-by-dates, console-pending-reservation, auto-booking-payment, stock-calendar; Chromium month view at 1200/1600/2400px and phone taps.

## 2026-11-11 — Queue calendar: open booking to edit, full width on PC, landscape on phones

- DA `a1a51be` (follows `4cd804c`).
- Detail card → "📝 เปิด Booking #… เพื่อแก้ไข": pushes `BookingLog` (now also in the Stock stack) with `editRowIndex` + `editBookingId`; BookingLogScreen checks the row against the ID and falls back to the ID. Bundle partner rows also offer the parent booking. The calendar reopens on return.
- Delivery/return location URLs open Google Maps.
- รายเครื่อง fills the window on PC (no 1180px cap; up to 9 weeks when wide).
- Phones: "ดูแบบแนวนอน" full-screen timeline, turned 90° by transform when upright (works with rotation lock and on iOS web), own PanResponder scrolling, responder-based `Tap` (TouchableOpacity cancels taps on turned shapes in react-native-web), `preventDefault` on touchend so no ghost click lands on the Stock page.
- Review fixes: first free gap shows "ว่างถึง dd/mm" when it started before the window; "ยังไม่มีคิวถัดไป" says how far it looked. Extensions update the same booking row, so they do not raise false overlaps.
- The owner's two "ต้องดู" alerts (PS5-7 #658/#651 and PS5-1) are overlaps in Booking Log itself; one rental in each pair needs another unit.
- Checked: BE/FE tsc, flex-ledger 29, stock-calendar; Chromium PC 2000px, iPhone upright/landscape taps, drags, buttons and booking jump.

## 2026-11-11 — Stock page: "ปฏิทินเช็คคิว" (queue calendar by unit, model and type)

- DA `4cd804c`. Button 🗓 ปฏิทินเช็คคิว beside "เช็คคิววันที่" opens a full-screen calendar (✕, รีเฟรช). Staff app, Thai only.
- Backend `services/stockCalendar.ts` `buildStockCalendar` + `GET /api/inventory/calendar?from&to` (≤186 days):
  - same queue rules as `stockAvailabilityOn` and the booking clash check: Cancelled/END/dates-pending hold nothing; MAINTAIN and unpaid holds block; bundle partner via its own row or the console's bundleId; Inventory Rented/Booked with no booking blocks until Available Date;
  - rentals sent to `to` + 90 days so a free unit can say how long it stays free; no phone numbers;
  - alerts: overlap, same-day turnaround (urgent when delivery is before return), not ticked returned (7-day lookback), unknown/retired device code, Inventory mismatch; `fullModelDays` for the next 90 days.
- Frontend `components/StockCalendarModal.tsx`: pick types/models/units (union, saved per device); colour and name by unit/model/type; month view with "XX เริ่มเช่า"/"XX คืนเครื่อง" lines, free count per day and a day panel; per-unit 4-week timeline with free gaps and stacked double bookings; ต้องดู tab; tap a line for the booking.
- Checked: `test:stock-calendar` (agrees with "เช็คคิววันที่" every day), BE/FE tsc, flex-ledger 29; Chromium phone and desktop renders; emulated iPhone: drag scrolls without opening, tap opens.
- Web after deploy; Android in the next APK.

## 2026-11-10 — Stock page: a device card opens on a tap, not when a scroll starts on it

- Report (owner's video, iPhone): starting a scroll on a device-type card opened its details sheet while the list kept scrolling behind it.
- Cause: the card opened on `onPressIn` (touch-down), added earlier so one tap worked on iPhone right after a refresh.
- DA `31244e4`, `frontend/src/screens/StockScreen.tsx`:
  - the card is wrapped in a View with touch handlers; it opens on touch end only when the finger moved at most 10px, within 0.8s, and the list did not scroll since the touch began;
  - the FlatList reports scrolls (`onScroll`, `scrollEventThrottle={16}`);
  - a mouse click (web) still opens through `onPress`, ignored right after a touch open or a scroll so nothing opens twice;
  - `onPressIn` removed.
- Checked in Chromium with an emulated iPhone: the old code opened the sheet on touch-and-drag; the new code scrolls without opening, a tap opens, a mouse click opens. FE/BE tsc and `test:flex-ledger` pass.
- Web takes effect after the DA deploy; the Android app needs the next APK.

## 2026-11-10 — Return/delivery time page offers only times still ahead today

- DA `56984b6`, `routes/customerActions.ts`:
  - `slotsStillAhead(slots, yyyy-mm-dd, now)` drops every half-hour slot whose start is not after Bangkok's now when the date is today;
  - `renderPage(..., now)` uses it for the return and delivery edit pages; locked delivery times and confirm pages are unchanged;
  - the page script re-filters on date change, visibilitychange/pageshow, every 30s and before Save; a time that just passed is refused with a TH/EN message, never swapped;
  - with no slot left, a "contact AJ on LINE" note shows and Save is disabled;
  - `POST /c/edit/:token` refuses a passed time (`time_passed`).
- Owner's case: early return today at 17:31 → only 18:00.
- Checked with `test:return-window` (48) and in Chromium with a fixed clock at 17:31 and 18:02, phone timezone America/New_York, TH and EN.
- Open question: the owner's screenshot shows the page on the onrender host. The DA should 301 `/c/*` to app.ajgamerental.com when `CUSTOMER_ACTION_BASE_URL` is set; check which link was opened.

## 2026-11-10 — Booking calendar: "could not check the queue" (availability_timeout)

- Report: one `availability_api_failed: availability_timeout`, a customer on ajgamerental.com in Facebook's in-app browser.
- Cause: both sources failed within the 18s deadline. The Bot's `/api/availability` only proxies the same Apps Script (12s timeout, 2-minute cache), and after today's several Bot deploys its cache was empty, so a slow Apps Script failed both.
- Bot `00bd8e8`, `services/availability.js`:
  - the queue is read at start-up and every 2 minutes (`startAvailabilityWarmup`, 25s timeout);
  - calendar (non-fresh) requests get a snapshot up to 15 minutes old at once, with a refresh behind it;
  - a waiting customer never queues behind the warm-up read, and their own read keeps its 12s timeout;
  - `requireFresh` (the final check before payment) still reads the Sheet.
- Website: `fetchAvailability` runs a second round ("กำลังเช็คคิวอีกครั้ง") before showing the error. Analytics only reports the error when both rounds fail.
- Tests: Bot `test/availability.test.js` (+3); website `tests/availability-retry.test.mjs` (+1).

## 2026-11-10 — Balance after a reservation; summary print in Safari; instant language switch

- DA `bbf8c0a`. AJ-20261109-R0029 paid its ฿3,149 balance by card, but booking 656 still showed โอนก่อนส่ง ฿3,042, and so did the summary.
  - Cause: `applyPaymentToBooking` returned early on any booking with `reservationDue`, skipping every payment, not only the reservation.
  - Now it skips only when the ledger did not already hold the reservation before this payment (`ledgerPaid − received < reservationDue`). Test: `test:delivery-balance-cap`.
- Booking 656 itself was not repaired here: it was written before the fix. The owner should clear its โอนก่อนส่ง (set paid 4,149) in the app.
- Payment summary:
  - balance = min(the booking's balance, grand total − Σ(amount − fee));
  - print fill reduced to 236mm and the contact line moved inside the card; Chromium PDFs with Chrome-size and Safari-size margins are 1 page for short, R0029 and long rentals in TH and EN;
  - the page carries both languages (`.L-th` / `.L-en`) and the button switches with no reload, updating `?lang=`; without script it is a plain link.

## 2026-11-10 — LINE-binding links on app.ajgamerental.com; payment summary fills the printed page

- The DA booking buttons now all give app.ajgamerental.com:
  - ผูก LINE was the last one still on the website forwarder `ajgamerental.com/line-bind/`;
  - DA `a3de886` adds `publicHost.lineBindLinkUrl`, giving `/c/my/link?t=`;
  - the same applies to the email's `/c/my/bind-from-rental` redirect.
- Bot `2abb3b7`: `lineBindEmailUrl` gives `https://app.ajgamerental.com/c/my/bind-from-rental?t=` when `DELIVERY_APP_BASE_URL` is on `*.ajgamerental.com`.
- Payment summary print:
  - larger type, with the four sections spread over 268mm (`justify-content:space-between`), so it no longer bunches at the top;
  - `printDensity` switches long rentals (more than about 20 lines) to the compact size;
  - Chromium PDFs of short, medium and long rentals in TH and EN each came out as 1 page.

## 2026-11-10 — Payment summary: one printed page, real channel, tappable contacts

- DA `96919a6`:
  - print CSS (`@page A4`, compact print styles) keeps the summary on one page in TH and EN; checked with a Chromium PDF, header/footer on;
  - the contact line links to `https://line.me/R/ti/p/@ajgame`, `tel:+66816244715` and `mailto:contact@ajgamerental.com`.
- "Cash" on R0029's reservation came from the link's plan, not from how the customer paid (by card).
  - Bot `5c11e71` forwards `paymentChannel = beamMethodToShopMethod(Beam's method)`.
  - DA stores it (Beam `bank` → `promptpay`) with the link id in `paymentHistoryJson`.
  - For older records with a plan word (cash / reservation / beam), `resolvePaymentChannels` asks Bot `/api/payments/beam-status` via `beamPaymentChannel` (cached); if Beam cannot say, the page shows "online payment". The page never shows cash.
- Old link keys are stored lower-case. `paymentHistoryOf` recovers the id as written from the row's JSON when present; otherwise the lookup may fail and fall back to "online payment".

## 2026-11-10 — DA payment summary for the renter (TH/EN)

- DA `7af78f7`. A customer asked for an e-receipt; AJ cannot issue a tax invoice for a personal rental.
- Booking card buttons:
  - "🧾 สรุปการชำระเงิน" opens the page in Thai;
  - 📋 TH / 📋 EN copy the link;
  - 💬 LINE sends a card in the renter's language (asks to confirm; shown only when LINE is linked).
- The page, `/c/payment-summary/<token>?lang=` (token signed `aj-payment-summary:`; it cannot open My rental):
  - rental details and charge lines (`bookingConfirmCostLines` on the booking as confirmed), plus extension lines and the grand total;
  - every payment with date, channel and card fee (reservation → balance on delivery → extension / taken from deposit);
  - total paid, and the balance (`deliveryOutstandingBalance`, the delivery card's number) or "paid in full";
  - a deposit-refund note, "not a tax invoice", and Print / Save as PDF.
- Rental Payments has a new column `paymentHistoryJson` (one entry per payment), written by `recordPaymentEvent`.
  - Older rows are rebuilt by `paymentHistoryOf`: the latest payment, plus the rest of paidTotal as "earlier payment".
  - The card fee is taken from the row's delivery link when that link was paid.
  - A booking `paidAmount` above the ledger shows as "payment (recorded by AJ)".
- Also removed the remaining "ไทย · English" staff labels (ShopIdentityModal, UsageGuideSendButton, BookingAgreementLinkModal).
  - Fixed DA tests that still expected English: `test:shop-identity`, `test:contract-balance`, `test:dispatch-hold` (the last one broke with f32d7da).

## 2026-11-10 — Trip page Google Maps: referrer policy

- `/c/trip` showed OpenStreetMap even after the owner added `https://app.ajgamerental.com/*` to the Maps browser key's website restrictions.
- Cause: the page sent `Referrer-Policy: no-referrer` (header and meta), so Google could not match any allowed website and refused the key (`gm_authFailure` → Leaflet fallback).
- DA commit "Trip page: send the site name as referrer…" switches to `strict-origin`: the origin only, never the token path. Test in `test:lalamove-dispatch`.
- The key's API restrictions must include Maps JavaScript API.

## 2026-11-10 — DA staff app in Thai only; Extension Pending has ✕ and refresh

- DA `f32d7da`. The owner asked for no " / English" in the shop app.
- Extension Pending popup:
  - the header has ↻ รีเฟรช and ✕ buttons;
  - all text and dialogs are in Thai (deduct from deposit, confirm Wise);
  - payment status and method are shown in Thai.
- Removed the English halves and trailing English lines from:
  - Console Pending (Wise confirmation, email preview);
  - DispatchPaymentPicker, LalamoveDispatchModal, ShopIdentityModal, UsageGuideSendButton;
  - BookingLog, CustomerDetail, DeliveryQueue (auto-dispatch), Finance (game ID).
- Kept: real slash lists (Guest / Admin, PS5 / PS4, search placeholders), "ดูการ์ดตัวอย่าง (ไทย / English)", and the old release-note texts.
- Customer pages (`/c/...`) stay TH/EN.

## 2026-11-10 — "Driver is changing" card sent the moment the driver leaves

- Owner: `BEAM_RETURN_URL` / `BEAM_CANCEL_URL` were moved to ajgamerental.com, and cancelling in Beam was tested: it returns to payment-failed.
  - The old cancel URL pointed at `payment-cancel.html`, which does not exist.
- DA `1a951d5`: when a driver the customer was told about drops off and Lalamove goes back to `ASSIGNING_DRIVER`, `refreshJobUnlocked` now sends "กำลังเปลี่ยนคนขับรับคืน/จัดส่ง" (TH/EN) at once.
  - Before, it went out only together with "ได้คนขับใหม่แล้ว".
  - `sent.driverLeftId` stops a second change card when the new driver arrives.
  - A second driver leaving is announced again.
- Test: `test:lalamove-dispatch` (437 checks).

## 2026-11-10 — ajgamerental.onrender.com → ajgamerental.com in customer links

- Owner: the LIFF endpoints for คิวเช่าของฉัน and HOP are now on `https://app.ajgamerental.com/c/...`, and every rich menu button was tested and works.
- DA (see the commit below) changed its defaults: game picker, payment success/failed (rental and extension), no-identity terms link, card previews and `/c/help`. Render env (`GAME_PICKER_URL`, `AJ_RENTAL_SUCCESS_URL`/`FAILED`, `AJ_EXTENSION_*`) still overrides them; the owner was asked to check those values.
- Website: in ajboardgame (both copies), the console-bundle link default is `https://ajgamerental.com/`. The board-game sheet setting `console_bundle_url` can still override it. index-demo payment URLs were changed too.
- Kept on purpose: the allow-lists (Bot CORS/CSP/frame-ancestors, admin passkey origins, game-picker URL check, website safe-link list). They let old links and passkeys registered on the old host keep working.

## 2026-11-10 — My rental links go straight to app.ajgamerental.com

- DA `511082c`, `myRentalLinkService.shopMyRentalUrl`: the Booking 📋 TH / 📋 EN copy buttons and the open button now give `https://app.ajgamerental.com/c/my/r/<token>?lang=` whenever `CUSTOMER_ACTION_BASE_URL` is on `*.ajgamerental.com`. Before, they gave the website forwarder `ajgamerental.com/my-rental/?t=`. Without an own name they keep the forwarder, never onrender.
- Bot `my-rental-link.js` `myRentalUrl` (email and LINE): when `MY_RENTAL_PAGE=delivery-app` and `DELIVERY_APP_BASE_URL` is on `*.ajgamerental.com`, the link is the DA page directly, not `aj-line-oa-bot.onrender.com/my-rental/<token>`. With the default `MY_RENTAL_PAGE=website` nothing changes.
- Old links still work.

## 2026-11-09 — Website forwarders now point at app.ajgamerental.com

- The owner finished the Render custom domain, the DNS CNAME and both env values (`CUSTOMER_ACTION_BASE_URL`, `DELIVERY_APP_BASE_URL` = `https://app.ajgamerental.com`).
- Website changes: `trip/`, `my-rental/`, `payment-request/` and `line-bind/` forward to `https://app.ajgamerental.com/c/...`. These also use the new host: `rentalCodeApi` (index.html, index-depth-demo.html) and game_index `GAME_API_BASE`.
- The safe-link allow list keeps the onrender host, so links already sent still pass.
- Not verified from here: app.ajgamerental.com is not reachable through this session's proxy.
- Still to do (owner): Search Console steps (domain property, onrender URL-prefix property via `GOOGLE_SITE_VERIFICATION_FILE`, Request review).

## 2026-11-09 — DA Finance → 🌏 ลูกค้า: English-name customer list (download, fill in, upload)

- DA `e326466`. The owner asked for every English-name customer not ticked as a company, to mark which are companies.
  - Claude cannot read the sheets from here, so this is a download/upload in the app (web).
- The download is a CSV (UTF-8 BOM), one row per customer. It covers booking names with Latin letters and no Thai, on rentals not ticked company and not cancelled.
  - Columns: Customer ID, name, phone, rentals, first/last start, last rental ID, entered Customer Type, counted as, and an empty "ประเภทที่ถูกต้อง (Company / Foreign / Thai)" for the owner to fill.
- The upload previews the changes, then writes Customer Type, Customers column R only, via the new `CustomerRepo.saveCustomerType`.
  - Bookings are not changed: ticking ลูกค้าบริษัท changes a booking's pricing and cards.
  - The customer mix report reads Customer Type right after the booking's company flag.
- Rows with no Customer ID (not on the Customers sheet) are skipped and listed. An .xlsx file must be saved as CSV first.

## 2026-11-09 — DA Finance → 🌏 ลูกค้า: Thai / foreign / company customers by month and year

- DA `f9d5edf`. A new tab in Finance, next to 🚚 ค่าส่ง; no new bottom menu.
- Counts and % per group, two ways:
  - "ลูกค้า (คน)": a person is counted once per month, and once per year in the year totals, matched by phone (last 9 digits), else by name.
  - "รายการเช่า": every rental.
- The screen has a year picker, the year total, a monthly table with a share bar on each row, and "เทียบทุกปี".
- Rentals are counted by start date. Cancelled rentals and bundle partner rows are excluded.
- Each rental is placed by the first of these that applies (`services/customerMixReport.ts`):
  1. `companyCustomer` on the booking;
  2. the Customer Type the shop entered on Customers (new `Customer.customerTypeSet` tells an entered type from the name guess);
  3. the identity document (passport only → foreign; ID card only → Thai);
  4. the booking name (Thai letters / Latin only);
  5. the rental terms language.
- The screen shows how many rentals each rule placed and lists the unknown ones. Fixing a customer's group = set Customer Type (Thai / Foreign / Company) on the Customers sheet.
- API `GET /api/finance/customer-mix` (read only). Test: `test:customer-mix`. Real numbers were not checked: the sheets cannot be read from here.

## 2026-11-08 — Verify-to-lower-deposit from the pre-payment card, the renter told after; signature pads on iPhone; DA Stock date check

- Pre-payment summary card (Bot `pendingPaymentFlexMessage`, sent by pay-later, start-day reminders and AJ Office follow-ups):
  - New button "ยืนยันตัวตนเพื่อลดค่าประกัน / Verify identity to lower deposit" → `/verify-identity/<token>`.
  - Shown only while `identityUpgradeState(data)==='open'` and the rental is unpaid (`depositVerifyUrl` in server.js).
- After verifying an unpaid rental (`announceIdentityUpgradeAwaitingPayment`, fire-and-forget from `submitIdentityUpgrade`):
  - Before this change, an unpaid rental got nothing on LINE or by email after verifying: only the shop was told, and the page showed the pay link.
  - Now LINE gets the "✅ ยืนยันตัวตนเรียบร้อยแล้ว / Identity verified" card (`identityUpgradedFlexMessage`: rental ID, old and new deposit), then the updated pre-payment summary card.
  - Email gets the updated summary with the pay link. Subject: "ยืนยันตัวตนเรียบร้อย ค่าประกันปรับเป็น X: สรุปรายการเช่าล่าสุด รอชำระเงิน" / "Identity verified, deposit now X: updated rental summary, awaiting payment". This is `awaitingUpgrade` in rental-confirmation.js; it has no agreement number, My rental, LINE or photo links yet.
  - Paid rentals are unchanged: the confirmation email with the agreement.
  - If LINE fails, the email is still sent.
- Signature pads (Bot verify page, website booking pad): fingers now go through non-passive Touch Events with preventDefault.
  - Pointer Events are used for mouse and pen only.
  - Before, iPhone Safari in the website's frame drew nothing until the page had been scrolled or the pad cleared.
  - In the Bot, Clear no longer wires the pad a second time.
  - Chromium touch test passes: first stroke inks, clear empties the pad, listener added once. WebKit is not available here, so the owner should try it on a real iPhone.
- DA `61d9d3d`, Stock (web) "เช็คคิววันที่":
  - The date field only keeps a draft; a new "เช็คคิว" button applies it (no past day).
  - Cause: iOS fills today into an empty date field when the picker opens.
  - The native picker now applies a date only on `set`; this needs the next APK.
- Bot `4c5f8ea` (tests: `identity-upgrade-unpaid-update`), website: pad fix plus `tests/demo-signature-touch.test.mjs`.

## 2026-11-07 — Chrome "Dangerous site" on the Delivery App's Render address: move customer pages to our own domain

- Symptom: Chrome (Google Safe Browsing) shows "Dangerous site", flagged as phishing, for `delivery-app-backend-68pm.onrender.com/c/trip/...`.
  - The website's `ajgamerental.com/trip/`, `/my-rental/`, `/payment-request/` and `/line-bind/` only forward to that host, so they get the same warning.
  - The likely reason: a free shared-hosting name whose pages ask for a phone number, the last digits of an ID, and bank or Wise details.
- Changing link text alone does not help; the page itself must be served from our name.
  - The root `ajgamerental.com` is GitHub Pages (static), so the Delivery App needs its own subdomain, e.g. `app.ajgamerental.com`, as a Render custom domain.
- Prepared in code:
  - DA `2a25946`, `services/publicHost.ts`: once `CUSTOMER_ACTION_BASE_URL` is set to the new host, GET `/c/*` on the Render name answers 301 to the new host. API calls are not redirected.
  - Every customer link is already built from `CUSTOMER_ACTION_BASE_URL`.
  - `GOOGLE_SITE_VERIFICATION_FILE` serves the Search Console ownership file. `/c/help` shows the real host. Test: `test:public-host`.
  - Bot `d5318f5`: deposit-refund proof links on `*.ajgamerental.com` are accepted. Bot links follow the `DELIVERY_APP_BASE_URL` env.
  - Website: the safe-link check accepts `*.ajgamerental.com`.
- Owner steps (cannot be done from here):
  1. Render → delivery-app-backend → Settings → Custom Domains → add `app.ajgamerental.com`.
  2. At the DNS provider for ajgamerental.com, add a CNAME `app` → `delivery-app-backend-68pm.onrender.com`. Wait for Render to show Verified and the certificate.
  3. Render env:
     - DA: `CUSTOMER_ACTION_BASE_URL=https://app.ajgamerental.com`.
     - Bot: `DELIVERY_APP_BASE_URL=https://app.ajgamerental.com`.
  4. Tell Claude, so the website forwarders (trip/, my-rental/, payment-request/, line-bind/, rentalCodeApi) can be switched to the new host.
  5. Google Search Console: add the `ajgamerental.com` Domain property (DNS TXT) to get security alerts.
     - For the old address, add a URL-prefix property for the onrender host and verify it by HTML file via `GOOGLE_SITE_VERIFICATION_FILE`.
     - Then Security issues → Request review, and/or report at safebrowsing.google.com/safebrowsing/report_error.
- Risk: if a subdomain is ever flagged, Google can extend the warning to the whole of ajgamerental.com. Search Console alerts let the owner respond fast.

## 2026-11-05 — LINE connect: space between the green button and "ลองเชื่อม LINE อีกวิธี"

- Website `754f878`: once the Allow text was removed (e9ddfcf), the "เชื่อม LINE ไม่ได้?" box sat 4 px under the green button.
- Cause: `.demo-contact-channel>p` (margin 4px) outranked the box's own 18px top margin.
- Fix: the box's rule is now more specific. The gap is 18 px in TH and EN, measured in emulated iPhone 13. Tests: 422.

## 2026-11-05 — My rental: Wise refund form could not scroll on a phone

- On the English My rental page, the "Wise details (deposit refund)" form was taller than the screen. It could not be scrolled, so the Save button was out of reach.
- Cause: the `.sheet` overlay was fixed and centred with no overflow.
- DA `88ccda1`:
  - The overlay now scrolls (`overflow-y:auto`) and leaves room for the iPhone safe areas.
  - The card uses `margin:auto`, so it is centred when it fits and starts at the top when it does not.
  - The form opens scrolled to the top.
  - This applies to every pop-up on My rental, TH and EN.
- Checked in emulated iPhone 13: the card starts at 16 px from the top, and Save can be scrolled to and tapped.

## 2026-11-05 — DA crashed again at ~17:24; My rental fixes; LINE-connect pop-up

- Images 1–3: at 17:26 a booking edit failed with "timeout of 120000ms" and then "Network Error". The backend had crashed again (exit 134); the email shown was the one from 16:17.
  - Cause: both crashes match the first run of `cancelSupersededRequests` after a boot (16:12+2 min, and 17:07+15 min). The 16:25 fix still read the whole `Line / WhatsApp LOGs` sheet, including every request's booking JSON, and re-read it for each withdrawal. The run died before finishing, so every boot crashed again.
  - DA `b73fe33`: reads the header plus 6 narrow columns (batchGet by column). Booking JSON is read only for candidate rows (at most 200). A withdrawal checks the row's Rental ID cell, then writes the single status cell.
  - DA `b73fe33` also: `npm start --max-old-space-size=384`, and a `[memory]` log line every 10 min. Test: `test:superseded-sweep` runs against an in-memory sheet.
- Image 4, DA `e91380e`:
  - The "How to use …" title on My rental is centred.
  - The English page showed the deadline in Thai ("until 04/11/2026 เวลา 12:00 น.."). `ChangeEligibility.deadlineEn` and `deadlineFor()` now give "12:00 noon on 04/11/2026". Thai is unchanged.
- Image 5, website `e9ddfcf`:
  - The Allow text under the LINE button is removed from the booking page.
  - Both LINE buttons open a pop-up first: title "ก่อนเชื่อม LINE" / "Before connecting LINE", with the owner's text, plus "รับทราบและเชื่อม LINE" / "OK, connect LINE" and "ยกเลิก" / "Cancel".
  - The page shown after LINE fails to open still carries the text.
  - Checked in emulated iPhone, TH and EN. Tests: 422.

## 2026-11-05 — Re-check of today's work: 3 fixes

- Website `7923473`: on the order page, "Change to tomorrow" now saves the new dates straight away (`saveChangedOrderBeforePayment`), as the payment page does. Before, the save only happened at Pay, so a renter who reviewed first and left kept the old start on the shop's request.
- DA `7483001`: an extension paid in a month after the rental started has its own Finance line. A later edit of the booking used to add it back onto the rental's own line, counting it twice. `extensionsOnOwnLine` now leaves it out on every sync, going by when it was paid.
- DA `1657f7c`: the superseded-request sweep runs seconds after a confirmation, so it could withdraw a second console the customer was paying for at that moment. It now withdraws only requests that have been unpaid for `pendingTtl` (12 h, Wise longer).
- Checked: the payment-page browser scenarios were re-run (TH/EN, before/after cutoff, queue full). Website 421, Bot 816, and the DA finance/extension/superseded/flex-ledger suites pass, plus tsc.
- Gaps still open (not changed, for the owner to decide):
  - A Beam link already sent directly (the payment button on the first booking card) can still be paid after the cutoff, because Beam cannot be intercepted.
  - A request withdrawn at 12 h can no longer be paid from the 48 h email link. The shop can restore it with "ดึงรายการกลับ".

## 2026-11-05 — Pay after the same-day cutoff: pop-up offers tomorrow and moves the rental (TH/EN)

- Owner's ask: for an unpaid rental starting today, pressing Pay before the cutoff (Admin "เวลาตัดรอบเช่าวันเดียวกัน", 18:00) pays as normal. After the cutoff, Pay opens a pop-up:
  - TH: "เลยเวลาจัดส่งของวันนี้แล้ว / หากยังสนใจเช่า ทางร้านจะเริ่มเช่าเป็นวันพรุ่งนี้แทน (DD/MM/YYYY)"
  - EN: "Today's delivery time has passed / If you'd still like to rent, AJ will start your rental tomorrow instead (DD/MM/YYYY)"
  - Buttons: OK (รับทราบ) and Change to tomorrow (เปลี่ยนเป็นวันพรุ่งนี้).
  - Change to tomorrow re-checks the queue, moves the return date by the same number of days, and lets the customer pay straight away.
- Website `7d2b2bc`:
  - `startShiftPlan`, `showStartPassedPopup`, `shiftRentalStart`, `showStartShiftedPopup`.
  - Covers both the payment-page Pay (`launchPayResume`) and the order-page Pay (`launchDemoBeamPayment`).
  - The move runs a fresh queue check, moves the hold, quotes delivery and saves through the existing `savePayResumeChanges("dates")`. The order page saves at Pay via `saveChangedOrderBeforePayment`.
  - A full queue for the new dates gets its own pop-up naming those dates, with LINE @ajgame.
  - A start day that is already over, if pressed before the cutoff, offers "today" instead.
  - Opening the payment page no longer calls a passed start "queue full".
- Bot `de66315`: `rental-start-cutoff.js`. The payment-page link, Wise and the booking-flow Beam link return 409 `start_date_passed` (with earliestStart) before any Beam link. A payment-page date edit cannot move onto a passed start.
- Checked in emulated iPhone with the Bot API mocked:
  - TH and EN after 18:00: pop-up; OK changes nothing; Change saves 06/11–13/11 and Pay opens Beam.
  - Before 18:00: pays straight away.
  - Queue full for the new dates: nothing saved, and the pop-up names the new dates.
  - Server-only refusal: pop-up from the Bot's earliestStart.
  - LINE auto-checkout: pop-up on open.
  - Tests: Bot 816, website 421.
- Not run in a browser: the order-page branch, because its session state cannot be set up here. It is code-reviewed and uses the same helpers.

## 2026-11-05 — DA backend crash (Render "Exited with status 134") at 16:17

- Symptoms: Render emailed "server failure" at 16:17. The app showed "โหลดข้อมูลจาก Google Sheets ไม่สำเร็จ" and kept one offline-queue item (จบงานส่งของ Darsh · AJ2).
- Exit 134 means Node aborted, almost always because the JavaScript heap ran out. Render logs cannot be read from this environment, so the cause is inferred, not confirmed.
- Likely cause: `cancelSupersededRequests` (added 4 Nov).
  - It runs 2 minutes after boot and every 10 minutes after that.
  - It parsed the "ข้อมูลจอง" JSON of every row in `Line / WhatsApp LOGs`, twice.
  - The timing fits: deploy `fad4eba` at 16:09, then boot, then the sweep, then the crash at 16:17.
- DA `0235228`:
  - Only rows that are open, recent (45 days), not booked, not cancelled and not paid are parsed.
  - One run at a time, with at most 15 withdrawals per run.
  - First run 15 minutes after boot, then every 30 minutes.
- Owner:
  - Check the Render dashboard after the deploy and open the app.
  - Press Sync on the offline queue (Darsh AJ2).
  - If it crashes again, the Render logs (FATAL ERROR …) will show the real cause.

## 2026-11-05 — Finance rental income = confirmed ยอดค่าเช่ารวม + each ยอดค่าเช่าต่อ (R0015 showed 3,420; correct is 2,069)

- Owner's rule: the finance book (รายรับรายจ่ายAJ_2026) takes the booking card's "ยอดค่าเช่ารวม" plus each extension card's "ยอดค่าเช่าต่อ", every time. It applies to Thai and English customers alike.
- Cause (R0015: 899 + 1,170): the extension moved the return date. The Rental Fee formula then re-priced all 7 days at the weekly rate, and the After Work promotion no longer fitted, so the Finance sync wrote 2,250. `addRentalIncome` then added the 1,170 on top, giving 3,420.
- DA `fad4eba`:
  - `services/financeRevenue.ts`: `bookingCharges` over the period as confirmed. The rental fee comes from the promotion snapshot, otherwise from the extension's daily rate. Added to it is the `netAmount` of each extension that is applied, or paid and already on the booking. Payment fees are excluded.
  - `financeRentalFee` is used by every Finance sync. If the extensions cannot be read, the sync does not write.
  - `applyExtension` no longer calls `addRentalIncome`. `BookingService.resyncFinance` runs after the extension is applied.
  - An extension into a later month gets a second row with the real ยอดค่าเช่าต่อ.
  - Test: `test:finance-revenue`. The 17 related suites pass, plus tsc.
- Owner: the R0015 row already written stays at 3,420 until the booking is next edited, so set it to 2,069. Other bookings extended before this deploy may have the same overstatement.
- Limit: a booking with no promotion snapshot whose original rental was 7+ days is priced at 7 × the daily rate, because the weekly rate is not stored on the extension request.

## 2026-11-05 — Post-merge check across the 3 repos; deposit FAQ retitled

- Pulled the newest work and checked it:
  - DA: 19 new commits (company rentals/VAT, LINE binding, Android 20261105).
  - Website: 1 new commit (ORENT checklist).
  - Bot: no new commits.
- Results:
  - DA: backend and frontend tsc are clean. Of the 131 test suites, 129 pass. `test:header-guard` needs live Google credentials, which this environment does not have.
  - The 4 Nov work is all still in place: superseded requests, slip-balance-match, and the payment idempotency.
  - Bot: 813/813 tests pass. Website: 418/418 pass.
- DA `de58124`: `test:sheet-write-race` had been failing since `441844b` (28 Oct).
  - The cause was in the test, not the app. Its stand-in for `readRangeFresh` read through the cache-wrapped client, so it joined the Finance re-read (`readSettledBookingForFinance`) of the same row that was already in flight.
  - Production `readRangeFresh` uses the unwrapped `freshGet`.
  - The stub now uses the fake sheet's raw read: 10/10 pass.
- Website `b1c0155`: the FAQ question saved in site content is retitled to "คืนค่าประกันเมื่อไหร่และอย่างไร?" / "When and how is the deposit returned?" (`DEPOSIT_RETURN_QUESTION` in `normalizeFaq`). The shop's saved answer is unchanged.

## 2026-11-04 — Once one of a customer's requests is booked, the other unpaid request is withdrawn quietly

- Owner's ask: the customer made 2 requests, and only AJ-20261103-R0016 was confirmed. Keep the confirmed booking, remove the unconfirmed one (R0020), and send no further alerts or cards about it.
- DA `bcede7f`: `cancelSupersededRequests` (rules in `services/supersededRequests.ts`).
  - It withdraws a customer's other request when all of these hold:
    - same customer, by LINE account or phone;
    - still open (blank/Pending status), with no booking of its own;
    - nothing paid (ledger, or paidAt/paymentStatus on the request);
    - filed within 3 days of the booking's request (going by the date in the rental code), or its rental dates overlap the booking's;
    - filed in the last 45 days.
  - Withdrawing sets "ยกเลิก" through the existing `cancelConsolePending`, so "ดึงรายการกลับ" undoes it. It writes the marker `superseded-request:<code>`. Nobody is messaged, neither the customer nor the shop.
  - It runs 5 s after a confirmation, 2 minutes after boot, and every 10 minutes.
  - Test: `test:superseded-requests`.
- Bot `f57da52`: a cancelled request is not messaged, receipted or re-carded.
  - `listConsolePendingBookings` leaves out codes cancelled on any row. This covers the start-day reminder, AJ Office follow-ups, identity reminders and the rental lookup.
  - The pay-later email skips cancelled codes.
  - Slip matching skips cancelled requests.
  - The change-payment page from an old card refuses before any Beam link or card is made. It shows "รายการนี้ถูกยกเลิกแล้ว ไม่ต้องชำระเงินสำหรับรายการนี้ ดูรายการเช่าที่ยืนยันแล้วได้ที่ คิวเช่าของฉัน" / "This rental request has been cancelled. There is nothing to pay for it. Your confirmed rental is in My rental.", with a Close button. Checked in emulated iPhone.
  - Tests: 813/813.
- R0020 itself will probably NOT be withdrawn automatically. The wrong slip forwarded 3,292 under R0020 (DA ledger, and the Bot's lastPayment on the request), so it now looks paid, and paid requests are left for a person. Owner: move the 3,292 to R0016 in Rental Payments/Booking. Then cancel R0020 with the Cancel button in Booking Log; if a booking was created for R0020, delete it there.

## 2026-11-04 — Slip receipt for the wrong rental with a guessed "ยอดคงเหลือ ฿7,986" (R0016 paid, R0020 shown)

- Symptom: the customer paid AJ-20261103-R0016's balance of ฿3,292 by bank transfer.
  - The SlipOK card "ตรวจสอบยอดชำระสำเร็จ" showed rental AJ-20261103-R0020, "ชำระสำหรับ: ยอดคงเหลือค่าเช่า" and "ยอดคงเหลือ ฿7,986".
  - R0016's own card said the 3,292 was the balance.
- Causes in the Bot (`handleLineSlipImage`):
  - `findRecentLineBooking` took the customer's newest rental (R0020). R0020 is not a booked rental in DA (settlement 'open'), so `completeVerifiedSlip` ran instead of the booked-balance check.
  - `classifyLineSlipPayment` set purpose = balance because of balance words in the chat. It then computed remaining = R0020 total − 3,292 − 200 = 7,986, a guess.
  - The payment was also forwarded to DA under R0020.
- DA `b2c7c61`:
  - New route `POST /aj-rental/slip-balance-match` (Bot-signed, on the version-gate allow list).
  - Given `{lineUserId, amount}`, it returns the one open booking whose balance is exactly that amount (`openBookingForBalance`), or null. Read-only.
- Bot `e426c39`:
  - `verifiedSlipTarget` (`services/slip-balance-target.js`) switches to that booking on the live slip path and on the pending re-check path, but never for the ฿200 reservation amount. R0016 would then have gone through `handleVerifiedBookedSlip` → new_balance → recorded in DA → card with nothing left.
  - Chat words alone, with an amount that is not the balance, now give "unallocated": no rental code, no remaining figure, and the shop allocates it.
  - When nothing is left, the card says "ไม่มี ชำระครบแล้ว" / "None, paid in full" instead of ฿0.00.
  - Tests: Bot 810/810; DA tsc, flex-ledger, rental-settlement-status, auto-booking-payment.
- Owner checks (production data cannot be read from here):
  - R0016: the ฿3,292 probably never reached its booking, so ยอดโอนก่อนส่ง should be 0 and ชำระแล้ว should include the 3,292.
  - R0020: Rental Payments and Booking Log may now show ฿3,292 paid, or a booking created from it. Remove it there.
  - The customer got a wrong card. If needed, send a correction message (only after the owner approves).

## 2026-11-04 — "เช็คคิวว่างวันที่" uses the site's own calendar (the iPhone picker still closed itself)

- Owner's video, iPhone: after `bed2bf7` the picker still opened and closed by itself about a second later.
- Cause: when the picker opens on an empty date input, the iPhone puts today in it and reports that as a pick. The `change` handler applied "available today" and redrew the chips, and the open picker went with them. Holding the redraw back could not help, because the pick itself triggered it.
- Website `b0ff587`: no native date input on these chips any more.
  - The calendar is a month view in its own layer on the page (`openAvailabilityCalendar`, `#availCalLayer`). It sits outside the lists that redraw and appears under its chip.
  - TH/EN month names, with the Buddhist year in Thai. Days outside `availabilityDateBounds` are disabled.
  - Clear and close buttons; it also closes on an outside tap or Escape. Arrow keys move between days.
  - The home row and the full list use the same calendar.
  - It uses its own `data-avail-*` attributes, because the booking calendar's document click handler owns `data-cal-day`.
  - A redraw now keeps keyboard focus on the chip it was on.
- Checked in emulated iPhone 13 and Pixel 7, plus desktop with the keyboard:
  - the calendar stays open through a redraw;
  - a pick shows "ว่าง 06/11";
  - clear, outside tap and Escape work, and Escape leaves the full-list modal open.
- Tests: 417/417 pass. The rails test was also fixed: it still asserted the filter key from before the date filter.

## 2026-11-04 — A repeated payment no longer comes off the booking balance twice (AJ-20261103-R0016)

- Symptom: R0016's confirmation card showed ชำระก่อนรับของ ฿3,292, which was correct (rental 1,200 + deposit 2,000 + delivery 292 = 3,492, minus the ฿200 paid). Booking Log had ฿3,092. The owner set it back to 3,292 by hand.
- Cause: the same ฿200 Beam payment reached the Delivery App a second time, and `applyPaymentToBooking` took it off ยอดโอนก่อนส่ง again. A second arrival happens when the Bot re-sends after a timeout or a restart, or when a webhook comes late.
  - The ledger's duplicate check only compared the latest transactionId per rental row.
  - The booking had no record of which payments it already counted.
  - A repro with R0016's numbers gives exactly 3,092 (with paidAmount 400).
- DA `a96a5f5`:
  - `integrationPaymentService.findSeenPayment` checks every charge and Beam link a row has taken, kept as `tx:`/`link:` entries in processedEventIds.
  - `autoBookingPaymentService` keeps durable Sent Markers `booking-payment:<id>` for the payment a booking was made from and for each one applied later. A repeat leaves the balance unchanged.
  - `deliveryPaymentPoller` passes the Beam link id.
  - Test: `test:auto-booking-payment` has the R0016 case and ledger cases. tsc, flex-ledger, promptpay, booking-confirm-recovery and 5 payment suites pass.
- Owner check for R0016: Booking Log ชำระแล้ว is probably 400; set it to 200. Also check that Rental Payments paidTotal is 200.
- Limit: payments applied before this deploy have no marker yet, so a retry of one of those could still be applied once more.

## 2026-11-04 — Phone date picker closing by itself fixed; payment FAQ; "บัตรเครดิต / Credit Card" everywhere

- Website `bed2bf7`, the date picker on phones:
  - It opened, then closed by itself. Two causes:
    - `showPicker()` was called on top of the tap that had already opened it.
    - The queue data refresh (on load and every 60 s) redrew the chips and took the open input with them.
  - Fix: `showPicker()` is now called only for `(hover:hover) and (pointer:fine)`. `trackDatePicker` marks the input open from pointerdown/focus until change or blur, and the redraw waits for the `aj-picker-closed` event. The modal input isn't touched while it is open.
  - Checked in emulated iPhone 13 and Pixel 7: the picker survives a data refresh, a pick shows "ว่าง 06/11", and closing without a pick redraws. The native iOS picker itself still needs a check on a real device.
- Website `56c74d5`, FAQ:
  - Built-in `RESERVATION_FAQ` replaces the saved "ต้องโอนจองไหม" with: ฿200 transfer, or for international customers ฿1,000 (บัตรเครดิต/E-Wallet, no fee).
  - New `BALANCE_PAYMENT_FAQ` "ชำระส่วนที่เหลืออย่างไร?" sits right under it, listing transfer, QR PromptPay, บัตรเครดิต +3.50%, E-Wallet +2.95% and Wise, plus the payment-link note. TH/EN.
- "บัตรเครดิต" / "Credit Card" replaces payment "บัตร" / "card" across customer-facing text:
  - Website `56c74d5`: booking steps, payment options, privacy policy.
  - Bot `3069540`: LINE cards, contract notices, the pay-method page, booking text.
  - DA `b2f2c6f`: delivery and payment-request cards, the booking confirmation, extension, track page, receipt, customer guide.
  - ID-card wording is unchanged, and the demo pages aren't touched. The contract PDF names no payment method.
- Tests: website 416 (1 old failure), Bot 806, DA related suites and both tsc.

## 2026-11-04 — Website: "เช็คคิวว่างวันที่" (pick a date → free consoles); "คืนเต็ม*" removed

- Home device rail:
  - "ว่างวันนี้" and a 📅 calendar are now one split chip. A native date input is laid over the icon (showPicker on desktop, tap on iOS).
  - This keeps the phone filter rows at two lines, measured at 434 px in TH and EN. TH: Racing | ว่างวันนี้ 📅 | คำนวณค่าเช่า/ค่าจัดส่ง.
  - After a pick the chip reads "ว่าง 07/11"; tapping it clears the date.
  - The EN filter label is now "Free today" so the row fits; the card badges still say "Available today".
- All-consoles modal: "📅 เช็คคิวว่างวันที่ / Check a date" sits next to "ว่างวันนี้", with a × to clear.
- Filter: `consoleAvailabilityOn(c, iso)`.
  - It uses `consoleBookableFrom`, now shared with `consoleTodayAvailability` and the booking calendar's rules: cutoff, queue closures, active holds, ready date, and a unit free for the 3-day minimum.
  - Cards show "ว่าง dd/mm/yyyy". Picking today switches on the "available today" filter. Empty states are TH/EN.
- "คืนเต็ม*" / "refundable*" is removed from the device cards.
- Analytics: `before_rent_action_clicked` with values `available_date` and `available_date_all`, labelled on the Bot dashboard.
- Tests: website 411 + 3 new pass; the one failure, no-image-flash, was already failing. Browser check at 434 px with mocked availability: picking 06/11 hides PS5 Pro (booked to 10/11) and PS4 (booked 07–12), and keeps PS5.
- Deploy: website (and the Bot, for the dashboard label).

## 2026-11-03 — Monthly rate (30 days) everywhere; open rentals' Rental Fee fixed

- R0069 (PS5 Pro, 30 days) showed ฿13,000 (4 weeks + 2 days) instead of the monthly ฿8,500 in Booking Log and on the confirmation card. "ยอดชำระก่อนส่ง" ฿12,446 was right; it came from the web quote.
- Rule (owner): 3-day minimum; 7 days = weekly; 30 days = monthly. Longer rentals take months first, then weeks, then days. Monthly price by daily rate: 500 → 8,500 · 400 → 6,500 · 350 → 5,000 · 300 → 4,000. A rate with no monthly price (accessories, VIP) is priced by weeks and days.
- The website (`index.html`, `quote/`) already had this (`MONTHLY_RATE`); no change there.
- DA `f91184b`:
  - New `services/rentalRates` (rentalCost, monthlyRateFor, rentalFeeSheetFormula, isLegacyRentalFeeFormula).
  - The Booking Log Rental Fee formula now uses SWITCH for the monthly price, MAX(3,days), months/weeks/days, in `missingBookingFormulas`.
  - `rentalFeeFor` (console pending quote, extras, bundles, VIP), `rentalTariff` and `quotationService` all use rentalCost.
  - `upgradeRentalFeeFormulas` / `planRentalFeeUpgrade`, 90 s after boot: open rows (return date ≥ today) still holding the old formula get the new one; typed fees and finished rentals are untouched. The shop is alerted with before → after per rental. PG follows through the booking sync.
  - test:rental-rates 14: the sheet formula evaluated for 0–95 days on 5 rates equals rentalCost. 25 related suites pass.
- Bot `3f303a6`: `rentalCatalog` gains rentalCost/monthlyRateFor; `calculateRental`, add-on device fees and the LIFF `calculateBaseRentalFee` use it (LIFF `?v=20261103-monthly-rate-1`). Tests 805.
- After deploy: R0069's fee becomes ฿8,500, so the total is ฿12,646 − 200 = ฿12,446. The shop resends Booking Confirm; the dialog warns that it was already sent, so press "ส่งซ้ำ".

## 2026-11-03 — R0069: Beam payment lost on a forward timeout → durable retry; confirmation never silent

- What happened (from the code; production logs can't be read here):
  - The Bot got Beam ฿200 for AJ-20261103-R0069 and forwarded it to DA `/aj-rental/payment-confirmed`.
  - That forward timed out: 40 s × 2, both inside one request.
  - The Bot marks a Beam payment processed before forwarding, so its only retry was an in-memory timer (30 s, 2, 5, 15 min). A Bot restart drops it, and so does DA being down for longer than about 22 min — today both repos deployed several times.
  - Result: no Booking, so no confirmation card.
- Bot `09edea6`:
  - `services/delivery-forward-queue.js`: failed forwards (timeout, 5xx, thrown) go into site content `beam-delivery-forward-queue`.
  - The queue is swept 45 s after boot, then every 60 s, with backoff 30 s / 2 / 5 / 15 / 30 min / hourly, up to 24 h.
  - The shop is told the result: ✅ delivered / ❌ rejected / ❌ gave up. The first alert now says a retry is under way.
  - The payload is trimmed to fit one cell.
  - `postSigned` no longer re-sends immediately after a timeout, which avoided two overlapping runs.
  - Tests: 803 (queue 6, including restart).
- DA `c8258b8`:
  - The booking_created confirmation alerts the shop (`sendShopAlert`) when it is blocked by `charges_do_not_add_up` or `push_failed`; before this it was silent.
  - `bookingConfirmSentInfo`; the preview returns `alreadySent`, and both Booking Log send buttons warn "เคยส่งแล้วเมื่อ…" with a "ส่งซ้ำ" label.
  - Automatic sends stay once per booking.
  - Tests: test:booking-confirm-recovery 6, plus existing suites.
- R0069 itself needs a manual step: DA → คำขอเช่า → confirm with paid 200; or, if the booking exists, Booking Log → ส่ง Booking Confirm (it warns if already sent).

## 2026-11-03 — Receipt card in the Bot's layout; "don't send the padlock" when calling a driver

- DA `53bcae6`.
- Receipt card:
  - `beamReceiptCard` is rebuilt to the Bot's `paymentReceiptMessage` layout: green "ตรวจสอบยอดชำระสำเร็จ / PAYMENT VERIFIED" bar, ยอดที่ได้รับ ฿x.00, ไปยัง AJ Game Rental, เมื่อ, รหัสการเช่า, ช่องทางชำระ and the note.
  - A "ดูรายละเอียดการชำระเงิน" button opens the customer's My rental link (`myRentalLinksFor`); if the link can't be signed, the card goes out without the button.
  - The remaining-balance row is gone, since the Bot's design has none.
- Hide padlock:
  - New field `hidePadlock` on ConfirmInput, DispatchJob and AutoDispatchConfig; it is set from the dispatch panel checkbox "ไม่ส่งรูปและรายละเอียดแม่กุญแจ" (delivery only).
  - `deliveryMessage.hideLocks` removes the bag-code box, the padlock photo and the text lines.
  - `buildDeliveryCardParts` returns head/lockBlocks/paymentBlocks. The driver card and pickup card now take those parts by name, instead of `slice(2)`/`slice(3)`.
  - `tripExtras` returns no locks.
  - `padlockHiddenFor(row, bookingId)` (latest non-cancelled delivery trip) makes the queue's send, copy and test card follow the same choice.
  - A provider switch keeps the choice.
- Tests: delivery-card 81, lalamove-dispatch 410 (an assigned → pickup → arrived trip with no "487" anywhere, including the trip page), promptpay-delivery 35, flex-ledger, auto-dispatch, office, payment-fee; both tsc. Web build walk-through: checkbox → confirm dialog line → `hidePadlock: true` in the request.
- Deploy: DA backend and web. The phone app needs a new build for the checkbox and the QR chip.

## 2026-11-03 — QR PromptPay (Beam) for the delivery balance; "payment received" card

- DA `40f574e`.
- New balance channel `promptpay`. It is not the legacy `qr`, which the delivery-link endpoint still maps to a transfer.
  - `ensureDeliveryPaymentLink` asks the Bot for a Beam link with method `bank`, which is QR PromptPay only, with no fee and payable = balance.
  - The link is marked `deliveryAppPayment`, so the Bot skips its booking-site completion flow. It returns to DA `/c/payment-request/result`.
  - Card and E-Wallet delivery links are unchanged.
- Where the channel now appears:
  - the queue card (4 chips, wrapping), the Lalamove/Grab panel, the required picker and auto-dispatch;
  - the customer's delivery card and copied text (TH/EN, "📱 ชำระด้วย QR PromptPay" button);
  - the Lalamove arrival/pickup cards (from the recorded choice);
  - the trip page (TH/EN labels, pay button, note in the picture);
  - the driver note.
- `services/beamReceiptService`:
  - Sends the TH/EN "✅ ชำระเงินสำเร็จ / Payment received" card: amount, rental code, channel, Bangkok time, remaining or fully paid.
  - Applies to any link DA made, matched by the ledger row's `deliveryPaymentLink` id against the payment's link id. That covers balance links and payment requests.
  - Called from `/aj-rental/payment-confirmed` (source `beam`) and from `deliveryPaymentPoller`.
  - Once per link (durable marker `beam-receipt:<linkId>`). There is no duplicate with the Bot's own receipt, which needs a LINE id on the link; DA links carry none.
- No Bot change needed: the Bot already supports Beam `bank` → `qrPromptPay`, fee 0, forwards `paymentLinkId`, and serves `beam-status` for the poller.
- Tests:
  - New test:promptpay-delivery: 32 pass.
  - Existing suites: delivery-card 69, lalamove-dispatch 405, flex-ledger 28, payment-fee 9, payment-fee-waiver 9, auto-dispatch, office 14; both tsc.
  - Card renders TH/EN checked; web build walk-through checked (chips, send dialog, driver note).
- Deploy: DA backend and web. The phone app needs a new build for the QR chip.

## 2026-11-03 — Tracking page: Sinthorn 2.8 km; a driver once shown stays shown

- DA `fab4d0e` (supersedes `ce7952e`'s single 2 km).
- Why: a driver who had appeared vanished again when the road looped back near the shop.
- What changed:
  - New field `driverShownFor` on the job, set in `refreshTrackRoute`. Once that driver has cleared the distance, `deliveryDriverShown` keeps them on the customer page until the trip ends; a new driver starts over.
  - Distances: `HIDE_NEAR_SINTHORN_M = 2800` for the Sinthorn shop (address or pin within 100 m), `HIDE_NEAR_ORIGIN_M = 2000` elsewhere.
- Tests: lalamove-dispatch 405, flex-ledger 28, both tsc.
- Deploy: DA backend only.

## 2026-11-03 — Tracking page: driver shown 2 km from every pickup

- DA `ce7952e`: the 3.8 km special case for the Sinthorn village pickup is removed (`HIDE_NEAR_SINTHORN_M`, `hideNearOriginMeters`). `HIDE_NEAR_ORIGIN_M = 2000` now applies to every pickup, both for the dot on the customer page (TH/EN) and for when the road route starts being fetched.
- Why: in Booking 631 the driver stayed hidden almost all the way to the customer.
- Tests: lalamove-dispatch 400, flex-ledger 28, both tsc.
- Deploy: DA backend only. It takes effect on running trips straight away.

## 2026-11-03 — Website stats: rental days picked and booked

- Website `1d06bc1`:
  - `rental_dates_selected` (value and rentalDays = days, plus the device) fires when a date range is applied.
  - The three `booking_handoff_started` calls carry `rentalDays: summary.days`.
  - The payload always has a numeric `rentalDays`.
- Bot `b20f63a`:
  - The event is allowlisted; `rentalDays` is normalised to an integer 0–365.
  - Analytics Events sheet gets a new column AD "Rental Days".
  - `rentalDaysSummary`:
    - picked = one per session, by its last pick;
    - booked = one per Rental ID;
    - exact days up to 30, then 31+, with averages and the most common.
  - Site tab: panel "จำนวนวันเช่าที่ลูกค้าเลือก" with 6 figures and two day-ordered bar lists. It also appears on the หน้ารวม board automatically.
- Counting starts from deploy; older events have no days.
- Tests: Bot 797 pass; website tests 411 pass, 1 fail. The failure, `no-image-flash` "rails keep one delegated listener", was already failing before this change. Panel screenshot checked; inline scripts pass `node --check`.
- Deploy: Bot (Render) and the website.

## 2026-11-03 — Usage guides on My rental; Phase 5.3 Delivery Confirmations in dual

- My rental page (DA `9711955`):
  - Each active rental card has a fold-out "📘 วิธีใช้งานเครื่อง …" / "📘 How to use your …", only for the devices in that rental. It uses the same matcher as the LINE card and only enabled guides.
  - The page language decides TH/EN; English carries the Thai-narration note.
  - Picture tap-to-enlarge; video/phone links are buttons; history cards show none.
  - If the guides fail to load, the page still opens without them. Server page, so a backend deploy is enough.
- Phase 5.3 — Delivery Confirmations (DA `9711955`):
  - `DATA_SOURCE_CONFIRMATIONS` sheets/dual/pg (`services/confirmationPgSync`).
  - Saves go to the tab first, then Postgres, newer-wins on confirmed_at. Full copy at start (+20s) and every 10 min.
  - In `pg`, a failed copy marks the copy stale, and reads go back to the tab until a full copy succeeds.
  - Verify covers confirmations; the DB health card has a Confirmations line.
  - render.yaml sets `dual`. Next: owner runs ตรวจเทียบ → 0 → flip to `pg`. Rollback: `sheets`.
- Risk reassessed:
  - Rental Code Reservations is NOT low risk. Uniqueness also depends on the Bot-written LOGs/AJ Contract tabs and the website's gviz/Apps Script fallback, so it goes last, with a PG allocator that checks the sheet sources and a dual write to the tab.
  - Next table: Game Selection Tokens (shared by gameSelectionService and actionTokenService).
- Tests: confirmations-pg 7 (local Postgres 16), my-rental-link 201, usage-guides 8, flex-ledger 28, both tsc; screenshots of the TH/EN guide on the page.

## 2026-11-03 — Device usage-guide LINE cards (TH/EN); Phase 5 health card and risk plan

- Usage guides (DA `d1140c7`; picture on website `4f7800f`):
  - Card: one LINE template per device — title, optional "before you start" with a tap-to-enlarge picture, numbered steps with video/phone buttons (no bare links), warning, footer buttons. English cards carry a note: "videos narrated in Thai; turn on CC or ask in chat".
  - Seeds: PS5, Nintendo Switch 1, Nintendo Switch 2, PS VR2, PS4 (Thai text from the owner, English translated). Matching uses the rented device name/code, longest keyword wins. A PS VR2 bundle gets PS5 + PS VR2 as a carousel.
  - Sending: Booking Log (⋯ เพิ่มเติม → 📘), the delivery card (📘 icon plus a button when expanded), and automatically from `finishTask` on delivery (manual close and courier auto-close). The automatic send happens once per rental (marker `usage-guide:<bookingId>:<start>`) and is skipped if staff already sent it.
  - Editor, in Profile → 📘 วิธีใช้งานเครื่อง:
    - auto-send toggle and per-guide toggles;
    - TH/EN text tabs; steps (add, move, delete); buttons (https/tel);
    - picture upload (Postgres `usage_guide_images`, migration 021, served at `/c/usage-guide-image/:id`);
    - new devices; a preview through cardPreview's `previewHtml`; test send to `LINE_TEST_USER_ID`.
  - Storage: "Usage Guides" tab, A1 JSON.
- Phase 5:
  - 5.2 — the week is up, but production can't be read from here. Profile → 🗄️ ฐานข้อมูล (Phase 5) shows modes, sync counters, open conflicts and a verify button (read-only); tick 5.2 when it shows ✅.
  - Remaining tables:
    - low risk: Game Selection Tokens, Delivery Confirmations, Rental Code Reservations — do one at a time, as in 5.3;
    - medium: Rental Extensions;
    - high: Rental Payments and Finance — wait for 6.2 and the 6.1 mirror.
  - Bot-written tabs need the Bot to write through DA (the contract path depends on DA being up) — after Phase 6, with dual writes during the switch. Written into docs/POSTGRES_MIGRATION.md.
- Tests: DA usage-guides 8 (new), card-preview 12, delivery-card 69, lalamove-dispatch 402, flex-ledger 28, both tsc. Browser runs:
  - cards rendered TH/EN incl. PS4 picture and a PS5+VR2 carousel;
  - Profile: toggle PS4 → PUT; edit PS5 EN title plus a `tel:` footer button → PUT; add Steam Deck → PUT; preview frame;
  - queue 📘 and Booking Log send (confirm → POST → result);
  - the DB health card.
- Deploy: DA backend (runs migration 021) and web; website (image); the phone app needs a new build for the new buttons and Profile cards.

## 2026-11-03 — AJ Office reset and moved to Render Free

- Owner requested deletion of AJ Office's stored state and a Free compute plan for this service only. `aj-office` commit `dd626d5` sets `plan: free`, removes the persistent-disk declaration, and changes `OFFICE_DATA_FILE` from `/var/data/office.json` to `/tmp/aj-office/office.json`.
- Render API showed no disk actually attached to service `srv-dba8gv4s728c738g3ftg`; the old `/var/data` path caused `EACCES` on startup. The live service environment now points to `/tmp/aj-office/office.json`. Deploy `dep-dbkkhts830cc73evu4r0` is live on Free at the existing `https://aj-office.onrender.com` URL. `/healthz` and the authenticated office API returned HTTP 200 after deploy.
- The new store has no former staff or recorded costs. It generates a fresh accountant brief on startup; that is new state, not recovered old data. Free storage resets on restart/sleep and background agent schedules cannot run reliably while the service sleeps.
- Validation: `render blueprints validate render.yaml` passed, `npm test` passed 71/71, and Render reports compute plan `free`. Other services and repositories were not changed for this migration.

## 2026-11-02 — Game ID pages: no double rent/reserve; Phase 5 status; Render cost review

- ajgameid (PS5 and Switch), website `27419c4`:
  - "เช่าเลย / จองล่วงหน้า" could be pressed again mid-request: other offers' buttons stayed live, and a redraw (returning from LINE reloads the list) re-enabled the pressed one.
  - Now a page-wide lock (`shareInFlight`) turns every rent/reserve button off from the tap until the popup or an error shows, and redraws keep it. The label reads "กำลังดำเนินการ… รอสักครู่ / Processing… please wait"; the error alerts are TH/EN.
  - Browser run with a slow backend: 1 POST despite repeated taps and a forced redraw; buttons come back after the popup. New test `ajgameid-share-lock`.
- Phase 5 (DA, per docs/POSTGRES_MIGRATION.md + render.yaml):
  - Done:
    - 5.0 (code); 5.1 bookings `pg` on 27/10;
    - 5.2b tasks from PG on 28/10;
    - 5.3 inventory `pg` and customers `pg` on 29/10.
  - Open:
    - 5.0b box not ticked, although its steps were done on 22/10;
    - 5.2 the one-week watch ends 3/11 and needs an owner sign-off;
    - 5.3 the rest — Finance, Rental Payments, Extensions, Delivery Confirmations, Game Selection Tokens and Rental Code Reservations are not in PG; the Bot-written tabs move only once the Bot writes through DA.
  - Phase 6:
    - 6.1 mirror built but `SHEET_MIRROR_ENABLED` is off;
    - 6.2 waiting on the owner's decision about editing the sheet directly;
    - 6.3 backup built but needs `POSTGRES_BACKUP_DRIVE_FOLDER_ID` on Render (not verifiable from here).
  - Phase 7 not started. Nothing Phase-5 was logged after 29/10.
- Render bill review ($71.39 for Oct; servers $52.66 / 15 instances, Postgres $16.56 / 4). Services by repo:
  - aj-safetrade (BTC paper trading, unrelated to AJ): web, api, worker, watchdog, soak at 0.5c-512mb plus a paid Postgres and a 1 GB disk. Its own status says the 72-hour soak is finished, and the original workspace holds 20 resources.
  - aj-office (paused): starter plus a 1 GB disk; it only reads DA.
  - aj-detached-omnichannel-bot: starter plus basic-256mb Postgres. It feeds the Messenger daily welcome card through the Bot's `GREETING_BRIDGE_URL` (2 s timeout, fails safe).
  - aj-cm: free.
  - AJ core: aj-line-oa-bot, delivery-app-backend, DA Postgres, delivery-app-web, ajgamerental.
  - Recommendation: drop safetrade-soak now; suspend or delete the rest of SafeTrade if not needed (≈$40/month); suspend AJ Office (≈$7/month). Keep the detached bot unless the Messenger welcome card can go (then clear `GREETING_BRIDGE_URL`/`TOKEN` in the Bot as well). The Render dashboard and metrics are not reachable from here.

## 2026-11-02 — Verified after booking: balance before delivery now follows the new deposit

- R0023 after the shop verified for the customer: the email showed deposit ฿2,000 and balance ฿3,162. But DA (Booking Log, My rental TH/EN, queue, morning summary) still showed "ยอดโอนก่อนส่ง ฿11,162" and a "ขาด 8,000" mismatch.
- Cause: on `contract-signed`, DA only cleared `noContract`. The deposit fell, but the stored `transferBeforeDelivery` and the payment-ledger total were never recalculated. The Bot side was already right.
- Fix (DA `a3392a2`):
  - `contractBalanceSettlement` (bookingAgreementLink.ts) recalculates the balance; `processContractSigned` now writes `transferBeforeDelivery`/`cashReceive` in the same update that clears `noContract`, then calls `reviseLedgerTotal`.
  - It applies only when the stored balance still equals the no-identity balance (within ฿1). Hand-corrected, overpaid or non-matching rows are left alone and the shop gets an alert (`notifyStaff`) naming the Rental ID and customer.
- Repair for R0023 (verified before the fix): Booking Log → ⋯ เพิ่มเติม → 📋 ผูกเลขที่สัญญา → AJ-20261102-II2Q79 → ตรวจสอบ → "ยืนยันแก้ค่าประกันและยอดคงเหลือ · Fix the balance". The route test with R0023's figures gives 11,162 → 3,162 and a ledger total of 3,362; a second press changes nothing.
- Tests: contract-balance 8 and agreement-repair-route (both new, the latter through the real Express route), plus booking-agreement-link, contract-signed, agreement-sync 23, console-pending-agreement-deposit 8, my-rental-link 191, flex-ledger 28, both tsc.
- Deploy: DA backend (the modal label also needs DA web / a new app build).

## 2026-11-02 — Verify for the customer from Booking Log; verify button kept until delivery; named shop replies

- Why R0023 (ธีรพล, PS5-2, 2–5/11) had no verify button: the DA My rental page hid "ยืนยันตัวตนเพื่อลดค่าประกัน" from the start date onwards (`!rental.started`), even though the Bot still accepts verification. Now `verifyOpen` keeps it until the delivery task is done (`doneDelivery`). DA `18b927d`.
- Verify for the customer:
  - Where: Booking Log → ⋯ เพิ่มเติม → "🪪 ยืนยันตัวตนแทนลูกค้า (ลดค่าประกัน) · Verify for customer". Shown for rentals with noContract, no contract and not ended.
  - What staff enter: Thai ID or passport, the number, and the expiry (a Buddhist year is converted, e.g. 2573 → 2030). Then the ID photo and the selfie the customer sent in chat, plus email, name or address only if the booking lacks them. The typed customer name is the signature (with a preview), and staff must tick the consent box. A confirm dialog follows.
  - What happens: DA `GET/POST /api/bookings/:row/identity-upgrade` calls the Bot's signed `identity-upgrade/status` and `identity-upgrade`. The Bot runs `submitIdentityUpgrade` — the same function as the customer's form, now shared — with `byShop`:
    - the signature PNG is rendered from the typed name (sharp/Pango, Sarabun);
    - the pin is not changed;
    - the record gets `identityUpgradeBy: 'shop'` and the staff name;
    - the shop message reads "ร้านยืนยันตัวตนแทนลูกค้าแล้ว".
  - Deposit: the contract → `contract-signed` → DA clears noContract → the deposit drops. R0023 has a recorded ฿200 payment, so its contract is made straight away.
  - Bookings the shop created with no Rental ID get a message to use "🪪 ส่งยืนยันตัวตน" instead.
  - Bot `bcb2ead` (main + branch).
- Shop LINE buttons (ตรวจผ่าน / แจ้งเลือกเกม / ยืนยันคิวเช่า): DA `shop-booking-action` now returns `booking {rentalCode, customerName, deviceCode}`, and the Bot reply adds e.g. "รหัสการเช่า AJ-20261101-R0023 · ลูกค้า ธีรพล · PS5-2" (Booking #id if DA is older).
- Verified:
  - Bot 795/795 (new identity-upgrade-by-shop 4, shop-booking-action-reply +1). A typed signature embedded in a real contract PDF was rendered and checked by eye.
  - The local Bot server was hit over HTTP: signature, consent, name and body size checks pass.
  - DA shop-identity 9, my-rental-link 191, contract-signed, console-pending-identity, identity-lookup, flex-ledger 28, both tsc.
  - Browser run of the modal: fields → photos → typed signature → consent → confirm → payload → result.
  - Not run against the live booking (Render/Google unreachable from here).
- Deploy: Bot, DA backend and web. The phone app needs a new build for the Booking Log button.

## 2026-11-02 — Games at any hour; the customer's place name in every driver note

- Game hours removed (owner: no more blocking). The picker (website `e9a4510`), Bot `71bf1c2` (main + branch) and DA `9653264` no longer block by time: there is no `shop_closed` any more, and the admin "game selection hours" card and `PUT /api/admin/game-update-hours` are gone.
  - Bot `GET /api/game-update-hours` stays, answering `enabled:false`, for older pickers and DA builds.
  - The delivery-time rule and its confirm popup are unchanged.
- Dispatch place name. A customer's Google Maps pin showed as coordinates (e.g. 13.745007,100.582015) and drivers didn't know the building.
  - Bot: `resolveDeliveryLocation` returns `placeName` from the link (`/maps/place/<name>/` or `?q=<name>`), after following short-link redirects. It is '' for a bare pin, a dropped-pin name (DMS) or a Plus Code. The quote returns it on the customer stop.
  - DA: `customerPlaceName` comes back on the quote and the prepare response. `confirmTrip` takes a `placeName` and puts `ชื่อสถานที่ปลายทาง: …` (`ชื่อสถานที่ต้นทาง: …` on a return) first in the system notes. `AutoDispatchConfig.placeName` carries the name into automatic calls.
  - Modal: shows "🏢 <name>" under the customer's end with "แก้ไขชื่อสถานที่". With no name, a red TH/EN box with a field appears and stays open while typing. The name also shows in the confirm dialog. If staff move the pin, the link's name is not used.
- Not checked against a real Google link: google.com and maps.app.goo.gl are blocked here. Tests use the documented URL formats and a faked short-link redirect.
- Tests:
  - Bot 790/790 (delivery-location +3, game-selection-any-hour 2);
  - DA dispatch-place-name 6 (new), auto-dispatch, lalamove-dispatch 402, games-before-delivery 16, game-selection-card 45, my-rental-link 189, flex-ledger 28, both tsc;
  - website 408 pass, 1 pre-existing failure (rails listener).
  - Browser runs of the modal: link with a name → note line plus confirm `placeName`; no name → red box, typed key by key, note plus confirm.
- Needs a deploy of the Bot, DA backend and web, and the website. The phone app needs a new build for the modal (web app right away).

## 2026-11-02 — Verify page points to My rental when the place is locked; games from midnight with a delivery-time popup

- Verify page (Bot `0d1af51`, main + branch): it is the only page without a change-place control once paid / on the rental day. It now says why, and "To change it, use My rental" with a "📋 Open My rental" button, only when the customer has a My rental page (payment recorded: `myRentalLink` from the GET). Otherwise it says to message the shop on LINE @ajgame. TH/EN.
- Game hours (DA `ca1b7d0`, Bot, website `f4a5351`): choosing and re-choosing is open from midnight to the closing time (default 20:00). The evening after the closing time is still closed.
- Delivery-time popup: before sending, the picker asks DA (`POST /api/game-selection/delivery-preview/:token`; Bot path via signed `/api/integrations/aj-rental/game-selection/delivery-preview`). If today's delivery time would change, a TH/EN popup appears: the shop installs from 10:00, it takes about 2–3 hours, old → new time, and the time can't be edited afterwards. It has Confirm and Cancel; Cancel sends nothing.
- Rule (`deliveryTimeAfterGames`, rental day only, before the console leaves):
  - before 10:00: a 10:00–12:00 delivery moves +3h; 12:30 → 13:00; 13:00 or later stays; No games → at least 11:00;
  - during open hours: ~3h from confirming (1h with No games), rounded up to the half hour, never earlier than booked.
- After confirming: DA writes `deliveryTime` via bookingRepo and sets the marker `delivery-fixed-by-games:<bookingId>:<start>`. From then on the edit page and the same-day card offer the place only. The No games page also shows the change before confirming.
- Tests: DA games-before-delivery 16, shop-hours, game-selection-card 45, reminders, delivery-card/timing, flex-ledger 28, both tsc. Bot 787/787. Website 408 pass, 1 pre-existing failure (rails listener). Browser run of the picker popup, TH and EN: Cancel → 0 submits, Confirm → 1. Needs a deploy of DA backend, Bot and website; no APK change.

## 2026-11-02 — "ยืนยันตัวตนเพื่อลดค่าประกัน" failing with "ส่งข้อมูลไม่สำเร็จ" (booking 625)

- Cause (reproduced in a browser on the old page): the renter changed the Google Maps pin on the verify page; booking 625 was already delivered/paid, so the Bot refused with `paid_location_change_requires_shop` (no field). The page did not know the code and kept the changed pin, so every press failed the same way with the generic message. Other dead ends found: client timeout 60 s while the server can spend up to ~90 s filing watermarked copies; `upgrade_in_progress`, storage/save errors and uncaught exceptions all showed the same generic text; booking data missing a contract field (e.g. phone) showed "check the red fields" with nothing red.
- Bot `d86a0b1` (main + branch): `services/identity-upgrade-rules.js` (`identityLocationLock`: paid / manual / rental_day; `identityUpgradeNeedsShop`). GET returns `locationLock`; page hides "เปลี่ยนลิงก์ Google Maps" and explains (TH/EN). POST refuses a moved pin with `location_change_locked` + reason before repricing; page restores the original pin so the next press works. Page waits 150 s and polls GET for up to 2 min after a lost answer/5xx/in-progress; specific messages for each code, unknown codes shown. Server logs every refusal with its reason, answers JSON on exceptions, and LINE-alerts the owner for failures the renter cannot fix (5xx, booking data incomplete), once per 30 min per booking.
- Website `5e673d7` (main + branch): "verify now" re-checks the Bot record (90 s) before reporting a failure; names storage/save/server errors TH/EN.
- For booking 625: after the Bot deploys, the customer can reopen the link and verify (the pin is shown fixed); if they still need a different place, the shop changes it.
- Tests: Bot 785/785 (new identity-upgrade-reliability 4); website 406 pass, 1 unrelated pre-existing failure (rails listener); browser runs of 7 scenarios incl. the original one.

## 2026-11-02 — Proof photo upload speed + duplicate check; games not chosen by the rental day

- Photos (Delivery App `12a5d30`): slow because the app sent camera-size photos one by one. Now shrunk to 1440px (web: canvas; app: expo-image-manipulator — needs a new APK/iOS build) and uploaded 3 at a time after the first (order kept by file names). Duplicate check on pick/replace (dHash 9×8 + mean colour; jpeg-js on native): alert names the pairs → "ลบรูปซ้ำ" / "เก็บไว้ทั้งหมด" → confirm "ส่งรูปทั้งหมด X รูป?" with cancel. Threshold kept tight (≤3/64, colour ≤12) after checking the owner's real thumbnails: front/back of one grey controller came within 7; IMG_5770/5771 are not near-identical at this level, so they are kept.
- Games: GameSelectionStatus 'declined' (marker "🚫 ไม่รับเกม / No games"); `/api/game-selection/decline/:token` page+save (version-gate allow list). Delivery cards (day before / same day, TH/EN) show a short notice + "เลือกเกม" / "ไม่รับเกม" while pending; same-day card offers "📍 แก้ไขสถานที่ส่ง" only. Answer on the rental day → booking deliveryTime = max(answer, 10:00) + 3 h (no games + 1 h), next half hour, never earlier than booked; customer + shop told. Edit page locks time (not place) on the rental day while pending. Queue shows the wait / "ลูกค้าไม่รับเกม". The shop's "แจ้งเลือกเกม" card also has "ไม่รับเกม".
- Tests: games-before-delivery 11, photo-duplicates 7 + existing card/route suites; browser run (4 photos, 1 duplicate → alert → removed → confirm → 3 uploads 1440×960 in parallel). testMyRentalLink "541" fails on main already (unrelated).

## 2026-11-02 — Booking Log add/edit guarded against double-booking a unit

- Owner asked for the Console Pending guard on Booking Log too. Delivery App (see commit after `f76bb35`): POST `/api/bookings` and PUT `/api/bookings/:row` (only when unit or dates change; maintenance, ended/cancelled skipped; own row ignored) → 409 `unit_taken` with `suggestedDeviceCode` (app: "ใช้ PS5-2" or back to edit) or `device_unavailable` (app: save knowingly). `switchUnit` / `allowUnavailable` never written to the row. AI assistant `create_booking` uses the same rule.
- Tests: booking-unit-clash 6 plus the Console Pending / payment suites, both tsc. Not driven in a browser this round (form pickers); dialog code path is covered by tsc, the server by route tests.

## 2026-11-02 — Two PS5 rentals on the same day both booked on PS5-1

- ภาวินี had PS5-1 for 2/11; ธีรพล's request for 2/11 was booked on PS5-1 as well. Cause: Console Pending matched "PS5" to the unit Inventory marked Available when read (today's status, not the rental dates); Confirm kept it when dates were unchanged and only warned about the clash. Same for Thai and English requests.
- Delivery App `f76bb35`: `unitForNewBooking` / `freeUnitFor` (bookingExtrasService); every booking from Console Pending (Confirm, bank/Wise confirm, payment auto-booking) takes a unit free for its span — matched unit if free, else same model; none free → 409 device_unavailable (staff can still book; auto-booking from a payment books with a "⚠️ คิวชน" note). Quote and the list's Device Code use the dates too.
- Needs a hand fix: ธีรพล's 2/11 booking is still on PS5-1 — owner to change Device Code to a free PS5 in Booking Log (Render not reachable from here).
- Tests: console-pending-unit-by-dates 5 (old code books PS5-1, new PS5-2), overrides 30, reservation 75, agreement-deposit 8, send-card 8, restore-bank 8, identity, auto-booking-payment, flex-ledger 28, queue-resume 10, both tsc.

## 2026-11-01 — LINE Reply usage counter and alerts (free 25,000/month from 1 Feb 2027)

- Context: LINE Reply API becomes free for 25,000 messages/month from 1 Feb 2027 (then Unlimited ฿5,000/month; AGP move via Agency Partner — announcement still to confirm). Bot uses Reply for ~10 spots (welcome, quick quote, slip/button answers); Dialogflow replies on the same channel; Delivery App uses Push only.
- Bot `439be65` (main + branch): `src/services/reply-usage.js` reads LINE's own daily count (`GET /v2/bot/message/delivery/reply?date=`), channel-wide (includes Dialogflow), ready the next day; caches finished days. `GET /api/admin/line/reply-usage` (admin): month so far, forecast, busiest day, last month in full. Admin panel card "LINE Reply เดือนนี้". Daily after 10:00 BKK: alerts at 80/90/100% and "on course to pass" (after 7 days counted) → owner LINE, Discord, Telegram, email; once per month each (site-content `reply-usage-alerts`).
- Current figure not read from here: no LINE token in this environment and api.line.me is blocked by its network policy. After deploy: contract form page → ⚙️ admin → "LINE Reply เดือนนี้" (on 1 Nov this month is empty; October shows in full, if LINE still serves those days).
- Tests: Bot 781/781 (new test/reply-usage.test.js); admin card checked in a browser with faked data.

## 2026-11-01 — Console Pending: restore by Rental ID, bank-transfer confirm, corrected card before booking

- Why R0019 vanished: AJ-20261031-R0019 (Kieron, PS5 20–23/11, English) transferred straight into the bank account. Unpaid requests leave Console Pending 12 h after they are made (Wise 7 days) and come back only when a payment arrives through the payment page; a direct transfer tells the system nothing.
- Delivery App (`e30c03c`): box at the top of Console Pending "ดึงรายการกลับ" (type the Rental ID → listed 7 days; marker `console-pending-restored:<code>:<ms>` in Sent Markers, not the request row; cancelled asks first; booked refused). Every unpaid item gets "🏦 ลูกค้าโอนเข้าบัญชีธนาคาร" (Thai and English): full amount / reservation, amount + slip reference/time + verified tick → Bot `bank-transfer/confirm` marks the rental paid and sends the normal signed payment-confirmed, so DA books it and sends the confirmation card even if the request is off the list; reused reference refused. Also "📨 ส่งการ์ดยอดให้ลูกค้า (ยังไม่สร้าง Booking)" → Bot `pending-card` (re-prices, refuses total mismatch / paid, writes the request row first, then LINE card); same dates only.
- Codex had already pushed Booking Log "ผูกเลขที่สัญญา" (`26bee51`, `2e45c54`); kept theirs, dropped my duplicate, and its save now also calls Bot `link-agreement` (contract row Rental Code + master agreement on the record) and clears confirmationContractRequested.
- Bot (`457660d`, main + branch): `pending-card`, `link-agreement`, `bank-transfer/:action`, `saveBookingRevision`, `services/bank-transfer-confirm.js`.
- For R0019 after deploy: Console Pending → type AJ-20261031-R0019 → ดึงกลับ → 🏦 → amount seen in the bank + slip ref/time → tick → ยืนยัน. (Not done from here: Render is blocked by this environment's network policy.)
- Tests: Bot 773/773; DA console-pending-restore-bank 8 (incl. R0019 off the list, back after restore, off again after 7 days), send-card 8, agreement-deposit 8, reservation 75, overrides 30, identity, booking-agreement-link, auto-booking-payment, flex-ledger 28, queue-resume 10, both tsc; restore + bank panel driven in a browser on a fresh web build with a faked API.

## 2026-10-31 — Console Pending: link an agreement, set the deposit (AJ-20261031-R0011)

- AJ-20261031-R0011 (Xbox Series S 31/10–03/11) read ฿5,920 in Console Pending: 10% returning discount + ฿5,000 no-identity deposit, for a first-time renter who signed agreement AJ-20261031-61N5EL apart from the request (the codeless-agreement case). Confirm would have sent that card.
- Delivery App: request cards without an agreement get "เลขที่สัญญา (ถ้าทำสัญญาไว้แล้ว)" (checked against AJ Contract; unknown blocks Confirm, other phone warns; linked → identity-verified deposit, booking Contract ID, no second agreement request; a loose agreement with the same phone is offered with one tap and disappears after Confirm) and "ค่าประกัน" (blank = as quoted, a figure replaces it and locks the reviewed price via financialCorrectionJson). The 10% tick was already there.
- For R0011: tap the suggested AJ-20261031-61N5EL (or type it), untick "ลูกค้าเก่าลด 10%", Confirm → rent 900 + deposit 2,000 + delivery 110 = ฿3,010. Web app after deploy; Android in the next APK.
- Tests: console-pending-agreement-deposit 7 (incl. reproducing the ฿5,920 as filed), reservation 75, overrides 30, identity, flex-ledger 28, both tsc; Console Pending checked in a browser (web build, faked backend): suggestion shown, quote ฿3,010, confirm dialog lists the agreement and "ส่วนลด: ไม่มี", confirm sends agreementId and balance 3010.

## 2026-10-31 — Admin booking edit sends the updated card on save

- Bot admin tools (contract form page → สำหรับแอดมิน/⚙️ → รายการจอง → แก้ไข): new box "ส่งการ์ดยอดใหม่ให้ลูกค้าทาง LINE หลังบันทึก" (ticked by default). `PUT /api/admin/bookings/:code` with `sendLine: true` pushes the booking card built from the figures just saved (not a Sheet re-read, which can return the old row); the result line says sent / not linked to LINE / failed (TH + EN). "ส่งเข้า LINE" still works on its own.
- Use for the Xbox Series S booking (31/10–03/11): delete the 10% line, deposit 2,000, save with the box ticked → card ฿3,010 total, ฿200 now, ฿2,810 on delivery. Not done from here (Render blocked by the environment's network policy).
- Tests: Bot 766/766 (new test/admin-booking-send-after-save.test.js); editor checked in a browser with a faked Bot: box ticked, save sends sendLine and the edited costs, result "ส่งการ์ดยอดใหม่เข้า LINE ลูกค้าแล้ว".

## 2026-10-31 — Same customer's website booking: wrong 10% discount and ฿5,000 deposit

- The renter from the codeless-agreement case then booked Xbox Series S on the website (31/10–03/11): card showed "ส่วนลดลูกค้าเก่า 10%" and deposit ฿5,000. Owner: first rental (no discount), agreement made so deposit ฿2,000.
- Discount cause: the LINE returning check counts any agreement on the LINE account as rental history; the 10:09 codeless agreement made them "returning". Fix (Bot, after `b733d4c`): `agreementShowsRental` — an agreement without a Rental ID dated 31/10/2026 or later is not rental history (still proves identity); older codeless agreements still count. Bot 764/764. If the customer still gets 10% after deploy, a Delivery App customer record linked to their LINE (made this morning) also counts as history and needs looking at.
- This booking was not corrected from here: Render is blocked by this environment's network policy. Owner steps: contract form page → "สำหรับแอดมิน" (or ⚙️) → sign in → รายการจอง → the booking → แก้ไข → in the cost lines delete "ส่วนลดลูกค้าเก่า 10%" and set the Xbox Series S deposit to 2,000 → บันทึก (enter a reason) → ส่งเข้า LINE. Expected: rent ฿900 + deposit ฿2,000 + delivery ฿110 = ฿3,010; pay now ฿200, on delivery ฿2,810.

## 2026-10-31 — "New rental agreement" alert with no Rental ID and no payment

- What happened: a customer added the LINE OA; the Bot's follow reply was a card "กรอกข้อมูลสัญญาเช่า… [เริ่มกรอกข้อมูล]" opening the old LIFF agreement form (`/liff/`) with no Rental ID. That form lets the customer pick a device and dates, enter address/refund details and sign; `/api/contracts` only checked payment when a Rental ID was present, so it signed, created contract AJ-20261031-61N5EL and announced it to Discord/Telegram/email without "🌐 ช่องทาง: เว็บไซต์" and with "รหัสการเช่า: -". The form's last step tells the customer to book in the LINE chat ("bounced out, told to chat on LINE").
- The "เชื่อมบัญชี LINE เรียบร้อยแล้ว" card is genuine: the Delivery App binds a LINE account to a customer when they prove their own phone + ID (e.g. via คิวเช่าของฉัน) against the agreement they had just signed. It is the customer's own account; it only looks odd because there is no rental behind it.
- Fix (Bot `b733d4c`): follow reply is now a welcome (TH + EN) with "จองบนเว็บไซต์" / "Book online (English)" buttons, no form link; `/api/contracts` returns 409 `rental_code_required` without a Rental ID and 404 `rental_not_found` for an unknown one (unpaid website rentals refused as before); the form opened without a Rental ID shows "ยังไม่มีรายการเช่า / No rental yet" with website and chat buttons and a "สำหรับแอดมิน" link to the admin tools. Errors shown in TH/EN. If a LINE OA Manager rich menu or greeting links to the bare form, it now lands on that screen too.
- Existing record: contract AJ-20261031-61N5EL has no rental; the shop should help the customer book (website or admin) — a new agreement is made from the rental's own link.
- Tests: Bot 763/763 (new test/contract-requires-rental.test.js); form checked in a browser without a code (TH/EN screen, admin link) and with a code (form as before).

## 2026-10-29 — No LINE add-friend pop-up on a device signed in to Admin

- Owner's choice: a browser holding an admin sign-in (this visit or remembered) never gets the LINE add-friend pop-up; replaces the earlier rule that a signed-in admin still saw it once Admin was closed. tests/line-friend.test.mjs updated. Website 405/405; checked in a browser: signed-in device no pop-up, normal visitor still gets it.

## 2026-10-29 — Website Admin: remembered sign-in and a direct link

- The Bot already issued a signed 30-day admin token for `remember: true` (and for every Passkey sign-in); the site never asked for it and kept the token only in memory, so every open asked for the password. Now: sign-in has "จดจำการเข้าสู่ระบบบนเครื่องนี้ 30 วัน / Keep me signed in on this device for 30 days" (ticked by default); the token is kept in that browser's localStorage (`aj_admin_session_v1`, only `remember.` tokens, with its expiry). A signed-in visit opens Admin without a password and shows the Admin button even without `?admin=1`. New "ออกจากระบบ / Sign out" in the Admin header forgets the device. Any admin call answered 401 forgets the stored token and opens the sign-in. Changing `ADMIN_PASSWORD` on the Bot ends every remembered sign-in (the token is signed with it); sign-out only clears that browser.
- Direct link: https://ajgamerental.com/admin/ (redirects to `/?admin=open`; `#admin` works too) opens the Admin window at once, or the sign-in first. `?admin=1` still only shows the button.
- Kept: a signed-in admin still sees the LINE add-friend pop-up once Admin is closed (existing rule in tests/line-friend.test.mjs).
- Tests: website 405/405 (new tests/admin-remember-login.test.mjs); browser run with a faked Bot: sign-in → remembered → direct open, /admin/, Admin button, sign-out, unticked = this visit only, refused token → sign-in, no page errors.

## 2026-10-29 — Keep-original-dates refused after editing; Customers deploy check

- "ยืนยันวันเดิม" on #613 was refused with "days or location changed": queue-resume compares the row's delivery location with the hold snapshot character for character and then demands a saved correction; "✏️ แก้วันและยอด" edits the row without saving one. The hold was made on 26/10 from the sheet, the row is now read from Postgres, so the same place can be written slightly differently. Fix (Delivery App `4941099`): compare ignoring spacing/case; when the location/total really changed and no correction is saved, the app shows original → current location and totals and staff confirm the current total, which is locked (`held_original_dates_reviewed`); a total that moved meanwhile is refused. Messages Thai only. Tests: queue-resume-original-dates 10.
- Customers deploy: Render (onrender.com) is blocked by this environment's network policy (proxy 403), so production could not be checked from here; GitHub shows no deploy status. Indirect evidence: the #613 error came from code added in the same push as the Customers switch, so that deploy is live. `/api/admin/db/status` now reports `inventoryMode`/`customersMode`. Owner to confirm screens (Customers, LINE binding, My details, refund box) or allow the Render host in the environment's network settings.

## 2026-10-29 — Customers now reads from Postgres; "ยืนยันวันเดิม" for held rentals

- Owner asked to switch Customers on: `DATA_SOURCE_CUSTOMERS: "pg"` in the Delivery App's render.yaml (`781f60e`). Repository reads plus the services that read Customers cells themselves (identity/LINE binding, refund accounts, My details, payment resolver, fraud) come from the `customers` table laid out as sheet rows; writes still go to the sheet first and wait for the copy; a read waits for a pending copy. Rollback `"sheets"`. After deploy check Customers/history, LINE binding, My details, the refund box in the queue, and the log line `[repo] customers: Postgres answers reads`. Not checked against production from the container.
- Console Pending, rental held for new dates: new button "📅 ยืนยันวันเดิม" (also on a paid rental returned to Booking). `queue-resume` with `keepOriginalDates` puts the hold's dates back on the row (start date not passed, a unit free, queue open) and locks the price from the hold; pressing "ตรวจส่วนต่างแล้ว ยืนยันคิว" without new dates now offers it. Delivery App `c8fbf36`. Web app at once, Android with the next APK.
- Tests: queue-resume-original-dates 6, booking-queue-hold, customer-pg-read 7, sheet-tables-pg-sync 14, booking-pg-sync 17, identity/refund/fraud/payment suites, flex-ledger 28, both tsc. The new button was not clicked in a browser (type-checked and the endpoint tested).

## 2026-10-29 — Inventory now reads from Postgres; shorter English games button

- Owner asked to switch Inventory on: `DATA_SOURCE_INVENTORY: "pg"` in the Delivery App's render.yaml (`863da98`). Device lists and availability come from the `inventory` table; adding/editing/removing a device still writes the Inventory sheet first and waits for the copy; Status/Days follow every Booking Log write and the 5-minute pass. Rollback: `"sheets"`. After deploy, check the Inventory/Stock screens against the sheet and look for the log line `[repo] inventory: Postgres answers reads`. Production not checked from the container (Render unreachable). Customers stays on Sheets until the owner says so.
- Website: the English subtitle of the browse-games button wrapped to two lines; now "Games for PS5, Switch, Xbox & more" — one line from 360 px wide up (checked at 1200/1024/390/360; wraps only at 320). Website tests 400/400.

## 2026-10-29 — Ray-Ban brand ahead of Meta Quest; browse-games button wording

- Ray-Ban Meta Gen 3 showed under "Other": the device registry card carries a brand the site did not know. New brand `rayban` (label Ray-Ban) ordered between Logitech and Meta Quest; `normalizeBrand`/`guessBrand` recognise Ray-Ban before "Meta", and a card whose name says Ray-Ban is filed under Ray-Ban whatever brand it arrived with. Effect: own heading above Meta Quest in the brand-grouped lists, above Meta Quest 3/3s in the calculator device dropdown, left of them in the device rail. Quote page (`/quote/`) sorts the same; `consoleRank` lists Ray-Ban before Meta Quest 3.
- Home button "ดูรายชื่อเกมก่อน" → "ดูเกมที่มีให้เลือก / เช็กรายชื่อเกมของ PS5, Switch, Xbox และเครื่องอื่นๆ"; EN "See available games / Check the game lists for PS5, Switch, Xbox and other consoles". Bot analytics label updated to match.
- Tests: website 400/400 (ray-ban-meta + quick-quote-page updated, 4 new checks); checked in a browser with live Gist data and a registry card with brand "other": groups PlayStation, Nintendo Switch, Xbox, Logitech, Ray-Ban, Meta Quest…; calculator and rail order as asked; TH/EN button text.

## 2026-10-28 — Refund-slip upload failed with 520 on the first try

- Symptom: after choosing the refund slip and confirming, the first try said "อัปโหลดแล้ว 0/1 รูป … status code 520"; pressing send again worked. The photo upload itself failed, before any card.
- Cause: 520 is Render's proxy (Cloudflare), not our code. The proxy reuses connections to the server; Node closes an idle keep-alive connection after 5 s by default (measured: closed at ~6 s), and a request the proxy sends down a connection as Node closes it fails without reaching the app. Typical after the app sits idle (choosing a photo). Not a deploy (last push 09:32 UTC, error 10:33 UTC). The app only auto-retried GET requests, so the POST upload surfaced the error.
- Fix (Delivery App `0bd04e4`): server keeps idle connections 120 s (`keepAliveTimeout`, `headersTimeout` 125 s); the app repeats the proof upload and the refund card up to 3 times on 502/503/504/520–524 or no response, marking repeats `retry: true`; on a repeat the server finds the photo by its unique `-order-<batch>-NNN-of-NNN-` name and returns it instead of uploading a duplicate (the card was already once per photo; LINE also drops a repeated `retryKey`). A manual re-press is marked the same way. Clearer message if all tries fail.
- Server part helps every device on deploy; the web app gets the auto-retry at once, Android with the next APK.
- Tests: proof-upload-retry 7, delivery-proof-card, refund-slip, my-rental-link 189, flex-ledger 28, both tsc. Not reproduced against live Render (container cannot reach it).

## 2026-10-28 — Inventory and Customers can read from Postgres (built, switched off)

- Inventory (`DATA_SOURCE_INVENTORY=pg`, Delivery App `2592470`): device list and availability read the `inventory` table; adds/edits/deletes still go to the Inventory sheet first and wait for the tables sync to copy it. Rows become units and the availability summary through the same code as the sheet path. The sync now copies the Status / Days formula columns on every pass (not recorded as conflicts), reads Inventory past the cache, and in pg mode copies Inventory again after every Booking Log write.
- Customers (`DATA_SOURCE_CUSTOMERS=pg`, Delivery App `8dcc527`, `9305283`): the customer repository and the services that read Customers cells themselves (identity/LINE binding, refund accounts, My details, payment resolver, fraud check) read Postgres; the table is laid back out as Customers rows A:AK at their real sheet rows so those services work unchanged. Lookups/history use the same functions as the sheet path. Writes still go to the sheet first; a read waits for a pending Customers copy (e.g. a LINE id bound a moment ago). Migration 020 adds `line_imported_at`; the mirror now copies LINE display name/source/imported-at/record, keeps name/contact/created date as the cells hold them (a blank created date no longer rewrites the table every pass). Still on Sheets by design: CustomerService (sheet path and writes), contractLineSync and the row lookup right before a profile write.
- Both are **off** (default `sheets`, render.yaml unchanged). Plan: switch Inventory first, then Customers, off-hours, after the owner confirms: verify = 0 → set the variable on Render → check the screens; rollback = set back to `sheets`.
- Effect of this deploy while off: the first customers pass fills the new columns and writes up to 200 already-resolved `sync_conflicts` rows; nothing else changes.
- Tests (Postgres 16): customer-pg-read 7 (PG reads = sheet reads for every customer, lookup and row), sheet-tables-pg-sync 14 (incl. inventory PG = sheet), booking-pg-sync 17, identity/refund/fraud/payment/my-rental suites, flex-ledger 28, both tsc. `testSheetHeaderGuard` needs Google credentials (fails the same on the previous commit). Not run against live Sheets from the container.
- Slip: the Customers commit briefly carried merge markers in CHANGELOG.md (a concurrent APK entry); fixed in `9305283` minutes later, no code affected.

## 2026-10-28 — Wise refund details, queue from Postgres, Sheets audit, deposit-refunded email

- Wise refunds: the queue and the admin refund card show the whole Wise payout (recipient, IBAN/account, bank, SWIFT, country, currency, email) from the booking's own entry in "Line / WhatsApp LOGs" by rental code; the customer's correction in Customers still wins (filled out when it is the same account). Delivery App `77a1e1c`.
- Postgres: the delivery queue (today/tomorrow/range/tax invoice) is built from Postgres bookings and Postgres customer locations in pg mode; one task builder for both sources, identical output to the old code on a fixture; `test:booking-pg-sync` 17/17 on Postgres 16. Rollback `DATA_SOURCE_TASKS=sheets`. Delivery App `68615d5`.
- Audit of what still reads Google Sheets (56 files) recorded in `docs/POSTGRES_MIGRATION.md` 5.3: Customers/Inventory are mirrored in PG but still read from Sheets (needs PG columns for LINE display/source etc. + migration/mirror/verify, then switch one table at a time); Finance, Rental Payments/Extensions, Delivery Confirmations, tokens, code reservations have no PG tables yet; AJ Contract, Line / WhatsApp LOGs and Game Devices are written by the Bot and can move once the Bot writes through the Delivery App API.
- Deposit refunded email: after the refund slip card (or for a renter without LINE) the Delivery App asks the Bot (`POST /api/integrations/delivery-app/deposit-refunded`, signed) to email the renter with the amount and a button to the signed refund-proof page, Thai or English by name, once per slip. Bot `c22537b`, Delivery App `f5044a4`.
- Copy-account buttons drop dashes/spaces (admin refund card, queue, My rental); the refund-slip wait screen shows on the web app (iPhone, Mac, PC) too.
- Tests: Bot 760/760; Delivery App deposit-refunded-email 3, foreign-contract-refund 8, booking-pg-sync 17, my-rental-link 189, lalamove-dispatch 402, flex-ledger 28, both tsc; web wait screen checked in a browser. Not run against live Sheets/LINE/email from the container.

## 2026-10-28 — Foreign renters' Wise refund accounts now reach the Delivery App

- Cause: the Bot writes AJ Contract "Phone" only for Thai numbers; a renter without one has "Phone" blank, "No Thai Phone Number" TRUE and their number (e.g. +61…) in "WhatsApp Display Name". The Delivery App matched contracts on "Phone" only, so these customers' refund accounts (usually Wise) were missing from the queue, the refund card and "My rental". Not Wise-specific: any renter without a Thai number.
- Fix (Delivery App `541ac2b`, no Bot change): `contractPhones.ts` matches "Phone" plus a numeric "WhatsApp Display Name"/"No Thai Phone Number"; used by `getRefundAccountMap` (queue, refund card, return dispatch card), `contractProfileFill` (My rental fills blank Wise fields when the customer opens the page) and `contractLineUserIdsByPhone`.
- Android refund-slip wait screen now closes after 10 s (was 45 s); the picker still opens when the job arrives.
- Tests: foreign-contract-refund 4, contract-profile 14, my-rental-link 189, identity-lookup 18, flex-ledger 28, both tsc.

## 2026-10-28 — Refund-slip link: why it got slower after Postgres, and the fix

- Cause: delivery-queue tasks still read Google Sheets. `batchReadSheets` waited for a fresh batchGet of four large ranges (Booking Log ×2, AJ Contract, Customers) whenever the cache was over 30 s old. In dual mode the frequent Sheets-backed `getAllBookings` kept the Booking Log read warm; in pg mode the list comes from Postgres, so the refund-slip link (opened right after a return is closed, which also empties the Booking Log cache) nearly always waited.
- Fix (server, all clients): serve copies up to 5 min old at once and refresh in the background; concurrent reads of a tab share one request; tabs emptied by a write are read back ~1.5 s later. `/api/bookings/range` logs phase timings when over 1.5 s and sends `Server-Timing`.
- Android: wait screen "กำลังเปิดรายการส่งรูปคืนค่าประกัน · รอสักครู่…" from the link until the photo picker opens; the one day is fetched before switching to the week view. Needs a new APK.
- Delivery App `8bd28aa`. Tests: sheet-batch-cache 6, flex-ledger 28, card-preview 12, daily-brief 29; web link flow checked in a browser. Live timings not measured from the container (Render unreachable); watch the new `[bookings/range]` log lines.

## 2026-10-28 — Wise refunds for English-named customers; web app reloads onto new builds

- Return refund popup: for English-named customers a second button "จบงาน ไม่ส่งการ์ด" closes the job and saves the refund without the refund card to the two admins (server refuses it for Thai names). The card can still be sent later from the finished job.
- Refund card to admins: English name + Wise (no Thai bank account) shows "admin อีกท่านจะส่ง QR code มาให้สแกนจ่าย รบกวนรอสักครู่ครับ" and has no copy-number button. Thai names, or English names with a Thai account, are unchanged.
- iPhone home-screen web app kept running the old bundle until swiped away (iOS keeps the page in memory). It now compares its bundle with the deployed index.html when it comes back: after ≥1 minute in the background it reloads, otherwise it shows an update banner; static site sends `Cache-Control: no-cache`.
- Delivery App `9f2af28`. Tests: return-refund-review, return-done-skip-card 4, flex-ledger 28, both tsc; browser check of the popup (EN/TH) and of the update banner/auto-reload against a simulated deploy. Android APK needs a new build for the popup button.

## 2026-10-28 — Game-ID rentals added from the Delivery App (Finance → 🎮 เช่าไอดี)

- Finance stays in the Google Sheet รายรับรายจ่ายAJ_2026; only bookings moved to Postgres. The Delivery App's Finance screen now has a เช่าไอดี tab to add, edit and clear game-ID rental income per month (game, amount; date/customer/note optional).
- Placement: game-ID rows go into the block above the month's totals, filled from the bottom up, always one blank row away from the device rentals. When the blocks would meet, rows are inserted directly below the last device rental (also when a device rental is added), so every `=SUM(…4:…)` grows with them; totals formulas are refitted after inserts, and Summarize's `INDIRECT("'Month'!H4:H90")` ranges are widened.
- Found: Sep 2026 has game-ID rows down to row 115 but most Summarize item formulas stop at row 90. The first game-ID add (or `POST /api/finance/layout/repair`) widens them. New games are added to Summarize (cells from column G only, so the monthly table in A:F does not move) and to Ref. above the ยอดยกมา rows.
- Delivery App `833705e`. Tests: finance-game-rentals 25 (in-memory sheet that moves formulas like Sheets on insert), finance-rental-rows 3, flex-ledger 28, both tsc. Not run against the live sheet from the container (Sheets unreachable). `testSheetWriteRace` has 1 failing check that fails the same without this change.

## 2026-10-27 — Delivery App reads bookings from Postgres from 20:00 (Phase 5)

- After 20:00 tonight the Delivery App answers booking reads from Postgres (`DATA_SOURCE_BOOKINGS=pg`). Writes still land in the Google Sheet first, so the Booking Log stays complete. Bookings, Customers and Inventory in Postgres matched the sheets with 0 differences before the switch.
- Bot, booking site, `game_index.html` and `ajgameid` call the Delivery App API or only read the sheet, so nothing in them has to change. No repo writes Booking Log rows straight into the sheet, and none may start. See "Delivery App data: Postgres reads bookings" in `AGENTS.md`.
- Same day: duplicate customers sharing one LINE account were merged in the Customers tab, keeping refund accounts and ID documents. The shop's test LINE was unbound from สุวิชา and Team Parallel.

## 2026-10-25 — Shop LINE morning/evening and paid booking cards

- Delivery App sends Thai-only morning brief before 10:00 and evening brief after the website Admin rental cutoff. The existing shop LINE recipient and `U7bb4132b2b1127cef8f4e4c5db2e6d5f` receive the cards. Identity holds/unlinked-payment sections were removed. Finished Booking task rental/delivery amounts and recorded return refunds are labeled by source; these are not reconciled cash receipts.
- A newly created Booking from signed verified payment sends a Thai staff card to both LINE accounts, with booking facts, photo/phone/map/name buttons, and postbacks for identity approval, game reminder, and booking confirmation. The Bot verifies LINE signature; Delivery checks the staff roster and current Booking and uses durable action markers so a second account cannot execute the same action. Delivery must deploy before Bot.
- Delivery TypeScript, daily-brief 27/27, shop card test, flex-ledger 28/28 passed; Bot tests 749/749 passed. No live customer or staff message was sent while testing.

## 2026-10-25 — Suppress older unpaid card after start-day card

- Bot pay-later email queue and AJ Office follow-up now skip the ordinary unpaid Flex after the same rental received its start-day Flex that Bangkok day, including when the sheet marker has not finished writing. Thai and English cards use the same gate.
- Dialogflow LINE greeting fulfillment now requires an actual customer message; follow/join and empty events cannot trigger its greeting. LINE OA Manager auto-greeting is a separate setting and cannot be observed from this code.
- Bot tests passed 749/749. No customer message was sent during verification.

## 2026-10-24 — Trips bar names each console

The bar, the map popup and the live notification now name each trip's console (e.g. PS5-5, MQ3-2). `GET /api/dispatch/active` reads the bookings once per call to fill `deviceName`. trip-live 22/22; browser check OK.

## 2026-10-24 — Queue: trips-on-the-road bar, live trip notifications, two panels hidden

- **Delivery App, panels hidden:** Daily Cash Summary and the "run tomorrow?" banner are hidden by default. Profile → "🗂️ แผงในหน้าคิว" turns them back on for that device (`queuePanelPrefs`).
- **Trips-on-the-road bar:**
  - Appears while any Lalamove or Grab trip is running, from any day, showing the count.
  - Folded by default, and folds itself again a minute after being opened.
  - Each row shows the stage wording for delivery and return in Thai and English, a Grab-style progress track, "ถึงใน X นาที (HH:MM) · เหลือ Y กม.", and the driver.
  - The map button opens that trip's live staff map in a popup.
  - Data comes from `GET /api/dispatch/active` (backend `dispatch/tripLive.ts`).
- **Live notifications:** one updating notification per trip.
  - Browser (Windows/macOS/Android Chrome): same tag, silent.
  - Android app: an ongoing notification on a quiet "Trips on the road" channel.
  - iPhone app: a passive notification.
  - Each is replaced on every refresh and removed when the trip ends. It updates while the app or tab is open. Profile switch, on by default.
- **Not done: iOS Live Activities / Dynamic Island.** They need an ActivityKit widget extension (Swift), an iOS EAS build, and APNs live-activity push from the backend. The app ships as an Android APK plus web today. True Android "Live Updates" with lock-screen progress, and updates while the app is closed, need a native module (e.g. Notifee) and server pushes. Both are left for a decision.
- **Checked:**
  - trip-live 21/21.
  - The web build was run in Chromium with stubbed data: panels hidden, the bar folds and opens with 2 trips, the map popup works, notifications tagged trip-J1/J2 appear, the Profile switch restores Daily Cash Summary, no errors.
  - The native notification path is type-checked only, not run on a device.

## 2026-10-24 — Device registry, morning brief, card preview, durable send-once, customer language

All three repos were changed today. Owner setup steps are at the end.

- **1.3 Card preview** (Delivery App `ada6001`):
  - Dashboard button "💬 ดูการ์ด LINE ตัวอย่าง" opens `/c/staff/cards` through a 30-minute purpose JWT.
  - The page shows every customer card, Thai and English side by side, built from the same `cardSuite.ts` as the LINE test push. The morning brief card is included.
  - Buttons push the set to `LINE_TEST_USER_ID`.
- **1.4 Morning brief** (Delivery App `57f670c`):
  - Sent daily at 08:30 Bangkok to `AJ_SHOP_LINE_USER_IDS`. Contents: today's deliveries and returns with amounts to collect, tomorrow's count, identity holds, unlinked payments from the last 14 days, and Postgres sync failures.
  - Once per day via durable markers (`Sent Markers` tab).
  - `DAILY_BRIEF_TIME` changes the time; `DAILY_BRIEF=off` turns it off. `POST /api/line/daily-brief/send-now` sends it immediately.
- **2.2 Durable send-once:**
  - Bot `52438a8`: receipt, contract and identity cards are remembered in site content (`line-delivered-cards`, hashed, 14 days). The Beam payment record now uses the same `durable-keys.js` helper.
  - Delivery App `389b50f`: the multi-extension shop alert claims its 6-hour slot durably.
  - Other Delivery App guards were already durable.
- **2.3 Customer language:**
  - Delivery App `7269811`: new signed `/api/integrations/aj-rental/customer-language` (on the gate allow list).
  - Bot `567fd8f`: slip replies use the rental's saved language, then the chat text, then what the Delivery App knows, then Thai.
- **2.5 Admin drafts** (website `51c11b2`): unsaved typing is kept on every admin tab.
- **2.1 Device registry:**
  - The `Game Devices` sheet gains columns L–Z: Name EN, Type, Brand, Has Games, Game Platform, Image URL, Ready Date, company quote rates for 3+ days and 1–2 days, kit TH/EN, Quote Family.
  - Bot: `device-registry.js`; `/api/catalog` and the admin device routes carry the new columns.
  - Website: registry rows that have a Type set are added as cards. A Gist card for the same device wins, and the registry only fills an empty ready date or photo, or turns off its games. Registry cards are never pushed into the Gist.
  - Website admin: the "เพิ่มเครื่อง (ทุกระบบ)" form writes the registry, and each registry-linked card has an "แก้ในทะเบียน" editor.
  - Delivery App: the quotation merges registry company rates and kits; the game picker honours Has Games.
  - Old rows with blank registry cells behave exactly as before.
- **Tests:**
  - Website 394.
  - Bot 743 + registry 4.
  - Delivery App: device-registry 20, card-preview 12, daily-brief 30, customer-language 7, plus the related suites. Both tsc runs pass.
- **Owner setup:**
  - Set `LINE_TEST_USER_ID` on the Delivery App (Render) for the preview send button.
  - Confirm `AJ_SHOP_LINE_USER_IDS` lists the shop's LINE accounts for the morning brief.
  - Fill the new registry columns for Ray-Ban (Type `glasses`, Has Games FALSE, company rates 1000/6000/4000 and 2000/8000, kit lines) through the admin form, or leave them blank: the coded defaults already cover Ray-Ban.

## 2026-10-24 — Admin: typed values kept on every tab

- The website admin is rebuilt by background refreshes: promotions every minute, the Gist, the price policy. Each rebuild put stored values back over unsaved typing on every tab, not only the price tab.
- Fields are now kept per tab (`adminFieldDrafts`, keyed by panel and field id/name/data attributes) and restored after each rebuild.
- A tab's drafts are released when its own Save/Add/Delete/Reset/Publish button is pressed. Other tabs keep theirs.
- Terms, VIP, price and FAQ tabs keep their existing draft handling. Password fields are never kept.
- Tests 392/392. The page loads in Chromium with no errors.

## 2026-10-24 — Android build 20261024 prepared; Phase 5 status

- **Delivery App `062bc28`:**
  - Build 20261023 was never built, so it is folded into **20261024**: versionCode, `APP_VERSION_CODE` and a CHANGELOG entry covering everything since 20261015, including Ray-Ban in the quotation and Inventory and Codex's Wise extension.
  - Still not built: this environment cannot reach `api.expo.dev` and has no `EXPO_TOKEN`.
  - `MIN_ANDROID_VERSION_CODE` stays at 20261014 and `LATEST_APK_URL` stays on 20261015 until the APK link exists.
- **Phase 5** (from `docs/POSTGRES_MIGRATION.md` and SHARED-WORKSPACE; live state not readable from here):
  - Done: 5.0 code. 5.0b mostly done on 22 Oct (verify fell from 52 to 2 differences; migration 017 shipped for the shared Rental IDs).
  - Remaining:
    - confirm `db/verify` = 0 and that `bookingSync.failures` does not rise for 2 days;
    - 5.1 switch `DATA_SOURCE_BOOKINGS=pg` out of hours (half a day);
    - 5.2 watch for 1 week;
    - 5.3 customers, then inventory, one at a time;
    - Phase 6 mirror (1 day).
  - Estimate: bookings read from Postgres in about 3–5 days if verify is already 0. Full use, including customers/inventory and the mirror, in about 2–3 weeks. 5.0b/5.1 have no owner assigned yet.

## 2026-10-24 — Step 2 WhatsApp wording; payment instructions as cards with copy / Pay buttons

- **Website, Step 2 "Use WhatsApp" (English only):**
  - The prefilled message read as if the shop would take the booking over in chat.
  - It now reads: "Hello AJ Game Rental, I'm finishing my booking AJ-… on your website. Once it's confirmed, please send my booking updates to this WhatsApp."
  - The welcome reply in the screenshot is not in our code. It is presumably the WhatsApp Business app's own greeting.
- **Delivery App `extensionPaymentFlex`:** the extension bank-transfer text is replaced by a Flex card, in Thai and English.
  - Bank transfer: amount, rental ID, Krungthai account and a clipboard "Copy account number" button that copies digits only.
  - Card / e-wallet: amount, method and a "Pay now" button to the request's Beam link. No card is sent without a link.
  - `bankAccountBlock` gives every Delivery App bank card the copy button.
- **Bot:** the payment-option card's bank block gains the copy button. Other Bot bank cards already had one.
- **Checked:**
  - Remaining plain-text account blocks were reviewed. They are copy texts for WhatsApp/Messenger, staff or driver notes, or an unused LINE text push, so none is sent to a LINE customer.
  - Tests: Delivery App extension-payment-card 44 plus the related card suites; Bot 740; website 391.

## 2026-10-24 — Ray-Ban Meta Gen 3 live deposit corrected to ฿4,000

- Checked the already-pushed website (`6ea488c`), Bot (`148cf46`) and Delivery App quotation (`5f563c3`) changes: their Ray-Ban Meta Gen 3 defaults already specify a ฿4,000 deposit. AJ Office has no independent equipment price table.
- Corrected the live website Gist entry `custom_1792836707440` from ฿2,000 to ฿4,000, preserving the ฿350 daily rate, ฿1,800 weekly rate and 28 October ready date. Verified the Gist readback.
- Added Ray-Ban Meta Gen 3 to the live `Game Devices` sheet at ฿350/day, ฿1,800/week and ฿4,000 deposit, with the same Thai and English kit description as the committed Bot catalog. Verified sheet row 19 and the public Bot APIs: catalog deposit ฿4,000, pricing-policy deposit ฿4,000 and no-identity deposit ฿15,000.
- The Delivery App quotation table already uses ฿4,000 for 3+ days (and its separate 1–2 day company-quotation tier uses ฿8,000). The live Delivery Inventory does not yet contain a physical Ray-Ban unit, so no asset code or stock status was invented; the owner must add the real unit before its 28 October availability date. The Delivery App's shared pricing-policy endpoint currently has no saved policy, so a future owner price-tab save still needs to cover every Inventory model.
- Existing bookings and quotations were not retroactively repriced. No application code changed in this correction.

## 2026-10-24 — Price tab keeps typing and adds missing models; duplicate ฿200 card; Thai slip card; Ray-Ban everywhere

- **Price tab (website):**
  - The admin panel is rebuilt every 60 s by the promotions refresh, which wiped what the owner typed. Unsaved price-tab values are now kept across rebuilds (`pricingDraftDirty`), until a save succeeds.
  - The owner's save was refused because Inventory had XREAL One, Viture Luma Ultra, Viture Luma Pro and MSI Claw 8 AI+, which no price row covers.
  - The Delivery App now answers with those models and their current Inventory prices (`modelPrices`). The admin adds them as rows at the end of the list and asks the owner to check them and save again.
- **Duplicate "ตรวจสอบยอดชำระสำเร็จ" ฿200 card (AJ-20261021-R0011, 24 Oct 07:02):**
  - The Beam payment guards were memory-only. After the day's deploys, a late Beam webhook or the customer reopening the payment page re-ran the paid charge and pushed the receipt card again. "ช่องทางชำระ -" fits this: the link's context was lost too.
  - Bot `63e1770` keeps handled charge and payment-link ids in site content (`beam-processed-payments`, 60 days, 600 entries) and skips repeats.
  - Which of the two triggers it was could not be read from here (no Render logs).
- **Thai slip card for an English customer (AJ-20261021-R0020):**
  - The slip came with no text and the booking lookup had no language, so the card fell back to Thai. The extension card itself was English.
  - The Delivery App now returns the extension request's `language`, and the Bot's extension receipt uses it.
- **Ray-Ban Meta Gen 3:**
  - Delivery App `gameSelectionService` and Bot `gamePlatformForDevice` matched "meta", which would have given the glasses a Meta Quest game picker. Both now match "quest" only.
  - Inventory display order includes Ray-Ban. The after-work promo at ฿350/day prices it at ฿888.
- **Quotation:** coloured note rows are set to left alignment, so the template's spread alignment no longer stretches the few spaces in a Thai line.
- **Tests:**
  - Website 390.
  - Bot 740.
  - Delivery App: ray-ban 6, quotation 52/36/29, payment-pending 36, dispatch 394, flex-ledger 26, both tsc.

## 2026-10-24 — "10 games" only where games come; price-sync failure names its cause

- **Delivery App, quotation:**
  - The rental line drops "พร้อม 10 เกม" / "with 10 games" for Ray-Ban Meta Gen 3, Viture, PS Portal and Logitech G29.
  - The Bangkok note is now `เฉพาะในกรุงเทพฯ` with no space. The justified cell stretched that space wide.
- **Price sync:**
  - The owner's "บันทึกและซิงก์ทุกระบบ" failed with `delivery_pricing_sync_failed`. The Delivery App refuses a policy that does not cover every Inventory model, and the reason was hidden.
  - The Delivery App now answers 400 `pricing_policy_missing_models` with the model names.
  - The website admin shows those names, or the Delivery App's error, in Thai or English.
  - The actual missing model could not be checked from here, because Render and Sheets are blocked in this environment. Likely cause: the Ray-Ban unit in Inventory is named differently from `Ray-Ban Meta Gen 3`.
- **Ray-Ban deposit group:** Ray-Ban moves to the ฿4,000 group as soon as a save succeeds. Until then the stored policy still holds ฿2,000.

## 2026-10-24 — Ray-Ban Meta Gen 3 added; delivery-included line names Bangkok

- **Delivery App `5f563c3`, quotation:**
  - Ray-Ban Meta Gen 3 is in the device picker, priced like the Meta Quest 3.
  - Deposit ฿4,000 for 3+ days and ฿8,000 for 1–2 days.
  - The deposit kit lists glasses, charging case, microfibre cloth and Type-C cable, in Thai and English.
  - With "delivery included" ticked, the green line reads `** รวมค่าจัดส่งทั้งไปและกลับเฉพาะใน กรุงเทพฯ แล้ว **` (EN: "Delivery both ways within Bangkok is included"). The customer message changes the same way.
- **Bot `148cf46`:**
  - Catalog device `ray-ban-meta-gen-3` at ฿350/day, ฿1,800/week, ฿4,000 deposit.
  - The saved pricing policy now gains any device that is in the Game Devices sheet or the code catalog but missing from the policy. Previously a new device showed a deposit guessed from its daily rate.
- **Website:**
  - Photo published at `assets/consoles/ray-ban-meta-gen-3.webp`.
  - Default console entry id 20 with Ready Date 2026-10-28, ordered after Meta Quest 3s.
  - No game picker: `guessPlatform` no longer maps the word "Meta" in its name to Meta Quest games.
  - Kit details in Thai and English.
  - Browser check: card at ฿350 / ฿1,800 / deposit ฿4,000 greyed with "พร้อมวันที่ 28/10/2026"; select option "⛔ Ray-Ban Meta Gen 3 (฿350/วัน) - พร้อมวันที่ 28/10/2026". Tests 387/387.
- **Owner still needs to:**
  - The live console list is the Gist, which this environment cannot reach. In Admin → Consoles → Add:
    - Name `Ray-Ban Meta Gen 3`, Rate 350, Type VR & AR, Brand Meta;
    - untick Show game picker;
    - Image URL `https://ajgamerental.com/assets/consoles/ray-ban-meta-gen-3.webp`;
    - then Edit → Ready Date 2026-10-28 → Save → Push.
  - Add the physical unit to Delivery App Inventory before 28 Oct so the queue can book it.

## 2026-10-23 — Android build 20261023 prepared, APK not built yet

Delivery App `550c7db`: `android.versionCode` and `APP_VERSION_CODE` are now 20261023, and the CHANGELOG has a `build 20261023` entry listing the app changes since build 20261015. The APK was not built. This cloud environment cannot reach `api.expo.dev` because the network policy blocks it, and no `EXPO_TOKEN` is set. `MIN_ANDROID_VERSION_CODE` stays at 20261014 and `LATEST_APK_URL` still points at build 20261015. Raising the minimum before the file exists would lock the shop phones out of the app. Next step: build with `cd frontend && npx eas build -p android --profile preview`, either from the owner's machine or after the owner allows `api.expo.dev` and `expo.dev` and adds an `EXPO_TOKEN` secret. Then put the APK link in the CHANGELOG and `LATEST_APK_URL`, and raise `MIN_ANDROID_VERSION_CODE` to 20261023 in `render.yaml`.

## 2026-10-23 — Delivery queue: finished jobs in columns

Delivery App: the "จบงานแล้ว" section of the delivery queue listed finished jobs one per line in a narrow column. It now lays them out in rows using the same `listColumns` as the active list: 4 per row on a wide PC, 2 on a tablet, 1 on a phone. Browser check at 1300/820/390 px with mocked data showed no errors. Frontend only: the web app updates on deploy, and the Android app gets it in the next APK.

## 2026-10-23 — Padlock photo added after the trip link was sent now appears

Delivery App: the customer trip page (`/c/trip/…`) kept its padlock and payment details for 5 minutes (`tripExtrasCache`). Saving a padlock did not clear that copy. The copy is now keyed on a Padlock Registry version, which goes up on every `savePadlock` (model, colour, photo added or removed), so the new photo shows on the next 15-second refresh. LINE cards already sent cannot change. Tests: dispatch 394/394.

## 2026-10-23 — Duplicate "ได้คนขับรับคืนแล้ว" card during a deploy

Delivery App `679b30a`.

**What happened.** AJ-20261019-R0022 got two identical return-driver cards at 09:41. That was two minutes after the DA push `15634c7`, while Render was running the old and the new server side by side. The dispatch poller started at boot, and its job lock is per process, so both servers followed the trip and both sent the card.

**The fix:**
- The server being replaced stops following trips on SIGTERM, then exits as before (code 143).
- The new server starts following trips 90 s after boot (`DISPATCH_START_DELAY_MS`).
- After a deploy, trip cards can be up to about 2 minutes late. No trip is left unfollowed, because the old server keeps polling until its SIGTERM.

Tests: dispatch 392/392.

## 2026-10-23 — Delivery balance took the ฿200 off twice; repeat "device has arrived" card dropped once paid

Delivery App `15634c7`.

**The balance-due figure was wrong** (AJ-20261022-R0049): total 3,294, ฿200 paid, and the card asked for 2,894 instead of 3,094.

How it happened:
1. The Console Pending quote counted `upfrontPaid` as paid. That field is the pay-now amount the renter chose on the web, written when the request is filed, before any money arrives.
2. The shop confirmed before the ฿200 arrived, so the Booking got a balance of 3,094 with no paid figure.
3. The real ฿200 then came off again in `applyPaymentToBooking`.

What changed:
- The quote now counts only money that actually arrived.
- `applyPaymentToBooking` no longer deducts a payment that the balance already left out.
- The TH and EN cards read the same figure, so both are fixed.
- Bookings that are already wrong were not changed, and no card was re-sent.

**"📦 เครื่องถึงที่อยู่ของคุณแล้ว / Your device has arrived".** This card was sent on Lalamove COMPLETED, which always comes after the handover and the transfer, so it repeated "📍 คนส่งของถึงบริเวณจุดส่งแล้ว". It is now skipped when the near-the-door card was already sent and nothing is left to pay. It is still sent as a reminder while a balance is open, and as before when no near-the-door card went out, because the customer still needs the padlock code.

Tests: dispatch 391/391, console-pending-reservation 75/75, delivery balance 13/13, flex-ledger 26/26. Backend and frontend `tsc` are clean. Backend only, no APK.

## 2026-10-23 — Age rule (20+) on the step guide and every identity page, TH/EN

The rule reads "ผู้เช่าต้องมีอายุ 20 ปีบริบูรณ์ขึ้นไป" in Thai and "Renters must be at least 20 years old." in English.

- **Website step guide, "หลังส่งข้อมูล".** The rule is highlighted right after "ผู้เช่าครั้งแรกต้องยืนยันตัวตนก่อนนัดส่งเครื่อง". The exception was reworded so it applies to verification only: TH "ยกเว้นการยืนยันตัวตนได้หากเลือกไม่ยืนยันตัวตน…", EN "Verification can be skipped only by choosing no identity verification…".
- **Website identity views.** A yellow notice (`ageRequirementHtml()`) appears on booking step 3 under "ยืนยันตัวตน" and at the top of the Verify-now pop-up.
- **Bot pages.** The same notice appears on `/verify` (photos after payment), `/verify-identity` (verify to lower the deposit) and the LINE LIFF contract (under "เอกสารยืนยันตัวตน").
- **Tests.** New: website `age-requirement` and Bot `age-requirement-pages`. Website 385/385, Bot 731/731.
- **Owner to decide: the FAQ conflicts with this rule.** `AGE_FAQ` still says a renter under 20 can have a parent verify for them, or skip verification. Change it if under-20s should no longer be able to rent.

## 2026-10-22 — Returning customer could not pay from the payment link (COP): root cause and fix

**What the customer hit (reproduced in a browser on the live code).** The LINE "unpaid rental" card opens the payment-link page (`?pay=…&t=…`). The customer changed the delivery address with **แก้ไขข้อมูล** under ข้อมูลลูกค้า. The edit window also contains the refund-account block (bank, account number, account name). That page never loads the refund account (it belongs to the agreement on file), and the Bot does not accept refund changes through this link anyway. So **ยืนยันการแก้ไข** stayed locked with "⚠️ ยังกรอกไม่ครบ: เลือกธนาคารสำหรับคืนค่าประกัน (อีก 2 รายการ)". The fields sat at the bottom of the window, so the customer saw "not complete" after filling in everything they could see. This matches "มันบอกแก้ไขข้อมูลไม่เสร็จ… ผมใส่หมดแล้ว". Any renter who edits customer details on that page was stuck the same way.

**Other problems on the same page, found while checking:**
- The page showed "ยังแก้ไขรายการไม่ได้ชั่วคราว เพราะโหลดข้อมูลราคาที่บันทึกไว้ไม่ครบ" when a VIP rental's entitlement could not be re-read. Customers read this as "my data is incomplete".
- Every Pay failure showed one generic toast, "เปิดหน้าชำระเงินไม่สำเร็จ กรุณาลองใหม่", whatever the cause: payment status unreadable, a Booking already in the DA, cancelled, Beam error and so on. Every save failure showed "บันทึกการแก้ไขไม่สำเร็จ".
- A saved Thai name blocked saving on an English page.
- Drawing the hidden order page threw when the rental's device was not in the catalogue, and that aborted Pay.

**Website (index.html).**
- On the payment-link page, refund validation is skipped and the refund block is hidden. The saved name always passes in either language.
- The locked-editing notice now says the details are complete and the customer can pay as usual. To change anything, message the shop on LINE. TH/EN.
- Pay and save failures open a popup with:
  - the specific cause (TH/EN);
  - "no money has been taken" and the Rental ID;
  - a problem code, a retry button, and a LINE button with a pre-filled message carrying the Rental ID and problem code.
  
  Each failure is also sent to analytics as `client_error` `pay_resume_pay_failed` / `pay_resume_save_failed`, with `code:rentalId`.
- The order page skips drawing when the device is missing.
- Tests: new `tests/pay-resume-returning.test.mjs`; 383/383 pass.

**Bot (server.js, new `services/pay-resume-alert.js`).**
- A refusal at Pay sends the shop a TH/EN notice with the Rental ID, name, phone, method and reason, at most once per rental and reason every 30 minutes. Reasons: `payment_state_unavailable`, `booking_exists`, `cancelled`, `amount_unknown`, `rental_update_failed`, `payment_link_failed`, `payment_unavailable`.
- A Beam link error now returns `payment_link_failed` (502) instead of an unhandled 500.
- The payment page retries the VIP lookup once, and logs the case where the entitlement is not found.
- Tests: new `test/pay-resume-alert.test.js`; 730/730 pass.

**Checks.**
- Browser with a stubbed Bot, TH and EN. Live code: the edit is stuck exactly as the customer described. New code: an address edit saves, the delivery fee is re-quoted, and the new map and quote are sent to `/payment-page/update`. Error popups were checked.
- Real Bot with the fake world: payment-link pay reaches Beam in TH and EN.

**Owner:**
- After deploy, the customer can open the same LINE link again, edit the address, and pay.
- Production logs were not reachable from here. To check why COP's Pay itself failed, search the Bot's Render logs for COP's Rental ID around 20:19–20:23: `Payment-page`, `Pay-later Beam status unavailable`, `Pay-later payment status source unavailable`, `rental-settlement-status`.

## 2026-10-22 — Customer trip page laid out for computers and phones; one card picture

Delivery App `c27fbca` changes the customer trip page (`/c/trip/:token`) in both TH and EN.

- **Computers (≥900 px):** the live map fills the left and stays in place while the page scrolls. Status, save, driver, payment, padlock, destination and tracking sit in a 400 px column beside it. Before the map exists, the page is a single centred column.
- **Phones:** one column, ordered status → map → save → driver (bigger call button) → payment → padlock → destination → tracking.
- **"Save trip image" makes one picture, laid out as a card.** The full/summary choice is gone. The card is 760 px wide (a 1520 px file): a square map beside the status and driver, then the padlock (photo, code and unlock steps) and the payment (total next to the account). It has no tracking link or buttons. The static map is now requested at 480×480.
- **Duplicate saves fixed:** a phone uses the share sheet only and shares only the file; a computer downloads only. Each press saves once.
- **Older bug fixed:** the preview's blob URL was revoked as soon as it was created, because opening the new sheet closed the old one. That broke the preview, and the computer download produced a bad file.

Tests: Lalamove dispatch 389/389, weather and flex-ledger pass. Browser check at 1440 px and 390 px (TH/EN) with mock trip data: no overflow, and one download even with a double press.

## 2026-10-22 — Newly ready games lead the picker; centred booking heading on phones

**Game picker, all consoles.** When a game marked "not ready" reaches its ready date, it now moves to the front of the ready games. It sits right behind the games still waiting, however long ago it was added.
- Ready games in ID order are ranked by when they joined the ready group: the ready date for a game that was waiting, or `insertedAt` for a newly added game. The newest is first, and anything else falls back to its admin ID.
- Editing a new game (autoFront cleared), or unticking "not ready" on a game whose date has passed, hands the position back to the admin's ID.
- Nintendo Switch Sports Resort (ready 22/10) now comes before Fire Emblem Fortune's Weave.
- `gamePickerVersion` is bumped to `20261022-1` so phones load the new picker.

**Booking page heading on phones (≤640 px), TH/EN.** The "ทำรายการเช่า / จองคิวเช่าเครื่องเกม / เลือกเครื่อง…" block is full-width and centred, with a larger title and a balanced subtitle. The LINE profile card beside it ("ประวัติการเช่า") is hidden on phones only. PC and tablet are unchanged.

Website tests 378/378, including 2 new ordering behaviour tests. Browser check at 360/390 px (TH/EN) and 1280 px: centred, no overflow, no errors.

## 2026-10-22 (later) — Website fixes, DA dependency patch, Phase 5 sync and `pg` mode

**Website (`ac66f2c`, main + claude branch).**
- Admin FAQ drafts no longer vanish. The panel redraws every 60 s when rental promotions refresh, and on tab changes, rebuilding the FAQ inputs from the saved list. Drafts are now carried across redraws, add/delete and remote syncs (`faqDraftDirty`, the same pattern as the VIP drafts).
- New built-in FAQ, TH/EN: taking the console to another province or abroad. Answer: anywhere during the rental, but delivery and return must be in Bangkok and nearby provinces, or Chonburi/Pattaya. It is inserted by `normalizeFaq` after the date-change question, so it appears even with the stored Gist FAQ.
- Promotion artwork cards no longer show "ดูโปรนี้ / View offer"; the picture is still the link.
- On phones, the Google Maps and Facebook review buttons sit side by side.
- The analytics privacy note on the before-renting page is removed (TH/EN).
- 376/376 tests pass, including the new `admin-faq-draft`. Browser check at 390 px (TH/EN): no overflow, no errors.

**DA Render build log red line (`f3225d7`).** It is the `npm audit` summary printed during `npm install`, not a failed build.
- Fixed: `proxy-addr` (critical) and `body-parser` via `npm audit fix`, and `qs` forced to 6.16.1 through `overrides`.
- Left: `node-forge` under `googleapis@118` (no patched version; needs a googleapis major upgrade; the vulnerable `.p12` path is unused because we use JSON keys), and `uuid` (advisory covers v3/v5/v6; we use v4).

**DA Phase 5 (`4377704`).** Design: Sheets stays the record in both `dual` and `pg`.
- **Booking sync** (`services/bookingPgSync.ts`): `config/googleSheets.ts` now announces every values write. The sync takes the Booking Log rows touched, reads them fresh, and copies them whole to Postgres.
  - Rows are matched on Booking ID, not row number. A reused id is stored as `id~n`, and a Rental ID that moved is released from its old row.
  - Failed copies retry at 5 s, 15 s, 1 min, then 5 min.
  - A full pass every 5 minutes repairs differences, including hand edits, and prunes bookings gone from the sheet. It does not prune when the sheet read returns less than 80% of the stored rows.
  - Repairs are logged in `sync_conflicts` as resolved. Stats appear in `GET /api/admin/db/status` (`bookingSync`), and `POST /api/admin/db/sync-bookings` runs a pass on demand.
  - This also catches writes that shadow mode never saw, such as bundle-partner rows written inside BookingService.
- **`DATA_SOURCE_BOOKINGS=pg`** (`PgReadBookingRepo`):
  - Postgres answers the booking list and single bookings, through a cache keyed on the sync's version.
  - Writes still go to Sheets first, then wait for Postgres.
  - Before writing by row number, it checks that the sheet row still holds that booking. If the booking moved, it writes there; if it cannot be found, or the phone differs, it refuses.
  - Queue tasks stay on Sheets, because Postgres has never carried `finance_sales`. Reading tasks from Postgres would drop the Finance purchase/sale jobs.
- **Migration 016**: Postgres lacked 12 booking fields the app reads: paid amount, reservation due/method, the no-contract choice and its 3 terms fields, games, VIP rental discount, VIP deposit, delivery discount and bundle parent. They are now added, mapped and verified, and a test fails if the sheet mapping gains a field the Postgres mapping lacks.
- **Migration 015**: customer language (W) and identity document (AA–AD) are written through `customerRepo`. `lineIdentityService` uses `customerRepo.ensureFromBooking`. The customer import now stores real sheet rows; before, it stored list position + 2, which was wrong below any row without an ID.
- Tests: `test:booking-pg-sync` 14/14 against a real Postgres 16, and every backend suite passes except header-guard, which needs live Sheets. The perf harness in `pg` mode copies all 650 bookings and no longer downloads the 500 KB Booking Log. Console Pending still waits on the request log, contracts and payments, which stay on Sheets.
- **After deploy, production is in `dual` mode, so the sync starts by itself.** The first full pass, about 1 minute after boot, will rewrite most rows to fill the new 016 columns.
- **Owner/Codex next:**
  1. `POST /api/admin/db/import {"only":"customers"}`
  2. `POST /api/admin/db/verify`, which must show 0
  3. Close the old conflicts with `conflicts/resolve`, giving a reason.
  4. Watch for 2 days at 0, with `bookingSync.failures` not rising.
  5. Set `DATA_SOURCE_BOOKINGS=pg` outside business hours. Rollback is setting it back to `dual`.
  6. Later: carry `finance_sales` and customers, then move the queue tasks.

## 2026-10-22 — Rental booking heading copy (TH/EN)

- Updated the live calculator section's three heading lines to “ทำรายการเช่า / จองคิวเช่าเครื่องเกม / เลือกเครื่อง เช็คคิวว่าง และจองออนไลน์”, with matching English copy. The fallback HTML and both I18N entries agree.
- All 373 site tests and inline JavaScript syntax checks passed. Chromium confirmed both languages at 375 px and 1280 px with no heading overflow.

## 2026-10-22 — Audit after the Codex commits; Delivery App slowness; Phase 5 readiness

**Audit.** All four repos pulled to the latest `main` (Bot 36 new commits, Delivery App 36, AJ Office 9, website 30+ including docs). Suites: website 373/373, AJ Office 71/71, Delivery backend + frontend TypeScript pass, and every Delivery `test:*` script passes except `test:header-guard`, which needs real Google credentials by design. Bot was 724/726 on `main`; both failures are fixed in `0c73ca2` (Bot `main` and `claude/blissful-brahmagupta-pawyxg`), now 726/726:
- `normalizeBroadcast` validated a scheduled send against `Date.now()` instead of the broadcast service's injected clock, so the scheduled-send test broke once its fixed date (21/10) passed. It now uses the service clock.
- The verify-later page test waited a fixed 35 ms and lost the race in a busy full-suite run; it now polls for the outcome.
- Delivery had two stale tests failing on `main`: `test:console-pending-reservation` still expected the LINE chat gate that was removed on purpose on 13/10 (`ce43265`), and `test:bind-rental-code` reached real Google Sheets through a phone lookup added later. Both now match current behaviour (73/73, 20/20). This also clears the "unrelated Invalid URL" note in the VIP entry below.

**Delivery App slowness — measured, causes, fixes.** Production is unreachable from the container, so a harness (`npm run perf:sheets` in `delivery-app/backend`) runs the real routes against a fake Sheets client with real-world latency (350 ms per trip plus transfer time) and 20 pending rows. Opening Console Pending as the app does it (list, then a quote for every row):

| | before | after |
|---|---|---|
| first open | 10.2 s, CPU 2.3 s | 3.9 s, CPU 0.47 s |
| reopened at once | 5.7 s, CPU 2.3 s | 0.16 s, CPU 0.18 s |
| reopened after cache expiry | 9.4 s, CPU 1.8 s | 3.0 s, CPU 0.26 s |

Causes found and fixed:
1. **Each row's quote rebuilt the whole Pending list.** The modal prices every row on open, and `POST /api/console-pending/quote` called `listConsolePending()` to find one row: 20 rows meant 20 full listings. The list and the quotes now share one build, `listConsolePendingShared()`. It is kept for 10 seconds or less, and dropped as soon as any write touches the tabs it was built from. Confirm, cancel and the payment webhooks still build a fresh list.
2. **The Console Pending prewarm fetched the wrong ranges.** It fetched `Booking Log!A:BA` and `Inventory`, but the booking reader asks for `A:EZ`, so every open downloaded about 0.5 MB that nobody read. It also blocked the other reads. It now fetches only LOG, AJ Contract and Rental Payments; the ledger ranges come from `ledgerReadRanges()`. Bookings and Inventory start in parallel.
3. **Finance row inserts cleared every cached read.** Inserting or colouring a Finance row (a separate spreadsheet) after every booking edit cleared the read cache of the main sheet too. Structural invalidation is now scoped to the written `spreadsheetId`, with a test.
4. **Dual mode compared with Postgres on every read.** Every Booking list read started a full `SELECT * FROM bookings` and diff, plus up to 50 sequential conflict upserts, dozens of times a minute. This is now at most once per 5 minutes (`DUAL_READ_COMPARE_MS`). `POST /api/admin/db/verify` remains the full check.
5. **Smaller fixes.** `queueHoldOf` threw on every blank JSON cell for every row. The resubmission extras lookup scanned the whole log per item.
6. **The modal waited on a blank spinner.** It now shows the previous list at once, with "กำลังอัปเดตรายการล่าสุด…". Confirm and cancel stay disabled until the fresh list arrives.

Still Sheets-bound: every first read after the 20–30 s cache is one or more round trips of 0.5–3 s each, plus a fresh read before each write. Only Postgres removes that.

**Render plan (owner to check).** `delivery-app/render.yaml` declares the backend as `plan: free`. On free, the instance has about 0.1 CPU and 512 MB of memory, and sleeps after 15 minutes idle, so the first open takes about a minute. The harness CPU figures would be about 10× on it. If the dashboard really shows Free, moving the backend to Starter (about $7/month, always on) is the quickest improvement. The Bot's `render.yaml` already says `starter`.

**Phase 5 (Postgres) readiness — recommendation: yes, start now, but as a short project, not a flag flip.**
- Ready: every Booking field, including the new Queue Hold, Promotion Snapshot, Financial Correction and VIP No Identity Deposit fields, has a migration (011–014), a `pgBookingRepo` mapping, and full-column comparison in `verifySheetsVsPg`.
- Not ready:
  - (a) `bookingRepo` has no `pg` mode yet; it is deliberately unreachable.
  - (b) Parity is unknown since 09/10, when there were 51 differences and 72 open conflicts.
  - (c) `shadow()` Postgres writes are fire-and-forget, with no retry or count, so a failed write is permanent drift.
  - (d) Customers are still written outside the repo: `customerIdentityService` writes W and AA–AD directly, and `lineIdentityService` calls `CustomerService.ensureFromBooking`.
  - (e) Owner decision 6.2 is still open: staff editing Booking Log directly in Sheets has to stop after the switch.
  - (f) The Sheets mirror (6.1) is built but `SHEET_MIRROR_ENABLED` is off.
- Phase 5 moves bookings, customers and inventory. Console Pending also reads LOG, AJ Contract and Rental Payments, which stay on Sheets, so that screen will improve less than the Booking list and queue.
- Suggested order:
  1. Deploy these fixes and check the Render plan.
  2. Add a retry queue for shadow writes, with a count in `/api/admin/db/status`, and route the Customers writes through `customerRepo`.
  3. Implement `DATA_SOURCE_BOOKINGS=pg` (Postgres answers, Sheets mirrored) with tests.
  4. Re-import, then `db/verify` must show 0; close the conflicts.
  5. Watch for 2 days at 0.
  6. Switch outside business hours, with the flag ready to roll back.

Delivery App commit `2bd4e0a` (main); details in its CHANGELOG and SHARED-WORKSPACE §4 (22/10).

## 2026-10-21 — Nintendo Switch 2 game IDs use one store offer by default

- Follow-up `ecd167c`: Codex fixed the PS5-page switcher tab to say Nintendo Switch 2 and corrected the generated Switch page's legacy-platform normalizer. The builder's broad text replacement had changed its regular expression, so old Gist entries still showed “Nintendo Switch” under each game. Both pages now display that legacy label as Nintendo Switch 2 without changing the stored data. All 373 tests passed; browser checks confirmed the tab and old-label conversion on both pages.
- Codex updated `ajconsole` commit `2e85b01`: the generated Switch list now says Nintendo Switch 2 in Thai and English titles, tabs, game cards and rental messages. Existing Gist platform labels saying Nintendo Switch are displayed as Nintendo Switch 2 without rewriting the Gist.
- The public Switch 2 list displays only the first store ID offer per game. Extra duration/price offers and customer ID offers remain saved but hidden. The help popup describes only store ID while this mode is off. An authenticated Admin switch restores all saved offers and the full store/customer ID explanation; its setting is kept locally and included in Gist sync when the existing GitHub token is configured. PS5 keeps its existing behavior.
- The generated-page test, all 373 website tests and inline JavaScript syntax checks passed. Browser checks at 375 px and 1280 px verified Thai/English single-offer display, no horizontal overflow, Admin restoration and persistence after reload. No live Gist record or customer booking was changed. GitHub Pages deploys after pushing this commit to `main`.

## 2026-10-21 — Public payment-request links in the customer's language

- Delivery App now copies and sends payment summary links on `https://ajgamerental.com/payment-request/`, using this static bridge to open the signed, current Booking summary on its backend. New copy previews choose Thai or English from the customer's name; copying always fetches a fresh validated link and does not send a LINE card.
- The customer summary starts in that language and offers Thai / English links at the top. Switching preserves the signed rental and payment terms. The existing Booking and payment ledger checks still run before display and again before Beam checkout.
- Backend build, signed payment-page checks, and payment-card checks passed. The bridge script passed syntax validation. No real customer card or payment link was generated during verification.

## 2026-10-21 — Preserve VIP Admin drafts and set personal no-identity deposits

- The VIP form now retains unsaved text, checkboxes, rates, and deposit fields when Admin refreshes or another tab is opened. A delayed VIP fetch does not overwrite a draft. Saving clears the draft flag only after the server accepts the update.
- Admin can set a separate no-identity deposit for each VIP member in the ฿5,000, ฿10,000, and ฿15,000 tiers. Blank means the normal tier. The existing all-device/selected-device choice applies to these rules too. The Bot stores the private per-member map in a new JSON column in `VIP Customers` and includes only the matched member's entitlement in signed lookups.
- The booking site computes the ordinary no-identity tier from the selected device, then applies the member's chosen amount only after returning-customer verification. It sends both the VIP standard deposit and the VIP no-identity deposit so later identity verification can lower the deposit correctly. The Bot validates a submitted no-identity VIP amount against its private member record and the device's pricing tier.
- Delivery App keeps the two deposits separate on Console Pending and Booking Log, with a new Booking field/migration. Its shared charge calculation supplies the same amount to Thai/English confirmation cards, email and other Booking views. A device change drops the old override for staff review.
- Browser checks at 390 px confirmed a typed VIP name and ฿8,000 field survived a delayed Admin refresh and tab change, then saved together; the PS5 Pro quote was ฿15,000 normally and ฿8,000 for the configured member. No production VIP member or customer message was created during testing.
- Website suite passed 372/372, Bot suite passed 723/723, and Delivery TypeScript/build plus VIP charges 48/48, no-contract deposits 44/44, confirmation totals 45/45, payment pending 35/35, and flex ledger 26/26 passed. The unrelated Console Pending reservation script stops at its Wise-link fixture with `Invalid URL`; no VIP assertion in that script failed.

## 2026-10-21 — VIP Admin accepts international phone numbers

- The VIP phone field on the live booking site's Admin page now accepts an optional country prefix and up to 15 phone digits instead of cutting input off at 10. Both Thai and English show guidance and a useful save error. Thai numbers starting with 0 still require 10 digits.
- The Bot VIP API normalizes international formatting (including `+` and `00` prefixes), validates 7–15 digits, and matches international numbers to the same LINE contact or VIP entitlement when the formatting differs. The private Google Sheet continues to store phone numbers as text.
- No existing VIP customer records were changed as part of this code update.

## 2026-10-21 — New balance slips after a paid reservation

- The previous Bot settlement guard treated any existing Booking with an earlier paid reservation as if a later slip were already recorded. For `AJ-20261021-R0020`, this made a verified THB 2,804 bank slip receive a short English “already recorded” text even though the delivery card still requested that balance. This was a logic error in the guard added earlier today.
- Delivery's signed read-only status now returns the existing Booking balance and whether this slip's exact transaction reference is in the payment ledger. A verified slip matching a positive outstanding balance is forwarded as a new balance payment. Delivery returns whether the ledger accepted new money, applies it to the existing Booking, and suppresses an unrelated repeat Booking confirmation. Only after that acknowledgment does the Bot send the bilingual “PAYMENT VERIFIED” Flex receipt. Duplicate, mismatched, or failed records receive no new receipt card and alert the shop as needed.
- The owner explicitly said not to send a receipt card for Rosario's existing THB 2,804 slip. This code does not retrospectively record the 13:11 slip or send a card; the Bot also suppresses a receipt card for this rental if that same slip is verified again. The earlier SlipOK verification result was not retained for replay. The owner checked that live Booking `AJ-20261021-R0020` still shows THB 2,804 outstanding. Staff must verify the incoming transfer and record the balance as paid in the operational Booking/ledger before arrival; the dispatch card cannot safely infer payment from the chat image alone.
- A fully paid delivery still sends its nearby arrival notice, but its card omits the balance, bank account, copy-account button and pay action in Thai and English. Dispatch checks the Booking/ledger again just before sending both nearby and completion cards, so a payment arriving while the card is assembled removes the payment request. Because the owner reports this one THB 2,804 transfer as paid while Booking is still stale, dispatch temporarily suppresses payment requests for `AJ-20261021-R0020` only. This exception does not alter Booking or ledger and must be removed after staff reconciles the financial records.
- Bot tests passed 720/720, including the English payment Flex and historical no-repeat checks; Delivery backend build, settlement status, auto-booking payment, no-new-Booking payment, flex-ledger and Lalamove dispatch (386/386) checks passed. No live customer message or payment was made during verification.

## 2026-10-21 — Prevent duplicate unpaid cards after a manually confirmed Booking; expand customer tracking maps

- Codex changed Delivery App and Bot together. Delivery now exposes a signed read-only `/api/integrations/aj-rental/rental-settlement-status` endpoint and allows it through the version gate. It reads Booking through `bookingRepo` and the confirmed payment ledger; it makes no payment or customer-message changes.
- Before an unpaid reminder, pending email, or new checkout, the Bot checks that operational Booking/ledger state and every stored Beam link. A confirmed Booking blocks an unpaid card even if the Bot's earlier Console Pending row still says unpaid. If the status source fails, sending is blocked for review.
- Slip replies now use the rental's saved Thai/English language. A uniquely matched recent Console Pending rental can supply it when the history record has no timestamp. Unmatched or pending slips are rechecked automatically; a confirmed Booking stops the retry without forwarding the slip or sending another card. Beam QR slips are never booked a second time based only on the screenshot.
- The customer tracking map can expand to the viewport and close with its bilingual button or Escape. This affects `/c/track/` only. No card was sent to `AJ-20261021-R0020` during this work, and its historical Bot payment record was not rewritten. The Beam dashboard evidence supplied by the owner says Paid THB 1,000 for charge `ch_3KzQLvDbJ4fjIeJhVPIoDEqLlY4` and link `lzhdcnjcIn`; the Bot had stored a different newer link, so the old payment cannot be recovered from its saved URL alone.
- Bot tests passed 716/716. Delivery backend build, settlement checks, flex-ledger and Lalamove dispatch tests (384/384) passed; the generated map script passed a JavaScript syntax check. Deploy Delivery backend before Bot because the Bot requires the new read-only route.

## 2026-10-20 — FAQ deposit tiers are readable by device (TH/EN)

- Replaced the dense no-identity-verification FAQ paragraph on the live booking page with color-separated deposit tiers. Each tier lists every current device, its standard deposit, and the deposit without identity verification; PS5 Bundle is shown in its tier. The FAQ page and popup use the same dynamically priced view in Thai and English.
- Inline script syntax and 369/369 site tests passed. Chromium checked Thai and English at 375 px and 1280 px, with all 20 default device/bundle entries present and no horizontal overflow. Pricing calculations and admin settings were not changed.

## 2026-10-20 — More readable delivery timing and corrected LINE totals (TH/EN)

- Delivery App increased type size and line spacing for the delivery/return estimate on the booking confirmation and saved-change LINE cards, placing the notice in a padded block below Location.
- The Bot now labels the final payment amount “ยอดรวม” / “Total” on the rental start-day and other booking payment cards, since delivery charges are already listed above it. Amount calculations did not change.
- Delivery App backend TypeScript, confirm-totals 43/43 and reminder-language 6/6 passed; Bot booking-language 44/44 and start-day-reminder 3/3 passed.

## 2026-10-19 — LINE binding landing page opens without duplicate token read

- `/line-bind/` now redirects directly to Delivery App's binding page. Its former `no-cors` preflight loaded the same token page twice and could time out before the customer saw the link button. The backend now renders the page immediately and validates the token on POST; the actual write remains guarded there.
- Inline JavaScript syntax check passed. Delivery App binding now checks for a LINE account already attached to another phone, persists the verified account on the target Booking through `bookingRepo`, and opens the exact rental from the confirmation card.
- Current Booking #590 shows 098-294-4909 while the LINE confirmation card shows 061-524-3008. The owner has been asked which phone belongs to this booking before the live record is changed.

## 2026-10-19 — Thai shop alerts and compact rental/game photos

- Discord, Telegram and shop notification emails now use Thai headings and labels for identity uploads, payments, contracts, refund details, fraud checks, rental changes and alerts from Delivery App. Removed repeated English after Thai `/` labels; customer emails still follow the customer's chosen language.
- The booking page shows the relevant rental-device photo beside each PS5 Bundle name, using the same images as the rental catalogue. Selected game rows show the game catalogue cover beside each name. Both thumbnails fit their existing cards at phone and desktop widths.
- AJ Console inline scripts passed syntax checks, 369/369 tests passed, and Chromium confirmed 46 px Bundle and 44 px game thumbnails without horizontal overflow at phone/desktop widths in Thai and English. Bot 684/684 tests passed. Delivery App backend TypeScript, My Rental Link 168/168, extension stale and rental change checks passed.

## 2026-10-19 — First-time renters no longer enter returning-customer verification (TH/EN)

- The booking page was accepting the LINE eligibility response’s profile even when `eligible: false`. That created a returning-profile edit baseline without a verification token. Continuing from step 2 then showed an expired returning-customer verification error to a first-time renter who had never selected that option.
- The page now loads returning details only when eligibility is confirmed and a token exists. First-time renters skip returning-profile saving, including when a previous draft left stale data. Customer and refund details from a previous rental appear only for verified returning renters. The API also omits the profile when eligibility is false.
- AJ Console inline JavaScript syntax passed, 369/369 tests passed, and the page rendered without script errors in Chromium at phone and desktop widths in Thai and English. Bot server syntax passed and its 684 tests passed after correcting an outdated rental-terms version assertion in the test suite.

## 2026-10-19 — Shareable Rental Terms popup link (TH/EN)

- The website's public Rental Terms information popup now has a Copy link button. It copies `?terms=1&lang=th` or `?terms=1&lang=en` according to the language selected at the moment of copying; opening the link shows the same popup immediately with the server-owned current terms in that language.
- A direct terms link suppresses the site announcement and LINE friend promotion for that visit, so neither covers the requested terms. Existing booking and contract acceptance flows remain unchanged.
- Inline JavaScript syntax passed. AJ Console 368/368 tests passed; browser checks at desktop and 375 px phone widths in both languages confirmed the popup, copied URL, clipboard value, and language switching.
- AJ Console `5f09f28` was pushed to `main`. The production site served the new code; a phone-width browser opened the live Thai and English links, confirmed the correct embedded terms language, and copied the exact public URL in both cases.

## 2026-10-19 — AJ Office future operations assignment fix (TH/EN)

- The owner found อลีฟ shown as working on return inspection #585 scheduled for 25/10 while delivery prep #587 and #582 were due on 19/10. AJ Office now keeps upcoming Delivery App tasks in the queue without starting them before their Bangkok calendar day. A sync also puts previously auto-started future tasks back in the received state; completed source facts and explicit owner completion are preserved.
- The 3D staff card and its activity/stats ignore future operations tasks. It lists the current day's due work in scheduled-time order, showing both delivery prep jobs, and Dashboard labels future tasks “รอถึงวันนัดหมาย / Waiting for the scheduled day.”
- AJ Office `npm test` 71/71 passed. Browser checks covered the 3D staff card and Dashboard at desktop/mobile widths in Thai/English with two current delivery jobs and a future return; the card showed only the two current jobs. This was a local mock because the cloud workspace has no production owner key.
- AJ Office `9ef8468` was pushed to `main`. Production `/healthz` returned 200 with the correct Delivery App backend, and `/office3d/logic.js` served the new work selector after Render deployed. The live authenticated staff card could not be inspected without the owner's session.

## 2026-10-19 — AJ Office 3D mini shop floor (TH/EN)

- The owner asked to complete prep and call Lalamove directly from the 3D queue, without returning to Dashboard. The 3D queue ribbon and today cards now open a working dialog with all jobs in the current ±7-day Office range, ordered today → upcoming → newest past.
- The dialog uses the same owner-only AJ Office routes as Dashboard: self-pickup prep, delivery/return dispatch with Lalamove quote, route, contacts, vehicle and payment method, return pickup schedule and auto-plan, global automatic return toggle, arrival, inspection, and deposit refund with slip. It refreshes the queue and 3D activity after writes. No action runs without an owner press and the Delivery App remains the booking source.
- AJ Office `npm test` 68/68 and syntax checks passed. Desktop Thai and mobile English browser tests used a local fake Delivery App for prepare, requote, confirm, auto-plan, pickup schedule, arrival, inspection, refund slip and global auto toggle; production jobs were not used for the write-path test.

## 2026-10-19 — AJ Office today queue visibility and Delivery App read resilience (TH/EN)

- Owner reported two delivery jobs visible in Delivery App on 19/10 but none linked in AJ Office. AJ Office `ff134a0` now defaults its Delivery App URL to the known production backend when the optional `DELIVERY_APP_URL` setting is absent, exposes a non-secret `deliveryAppConfigured` flag in `/healthz`, and puts a today queue card at the top of the dashboard and a queue ribbon/list in 3D. Both link to the relevant delivery/return cards; connection and key errors are explicit in Thai and English.
- Delivery App `d79325b` now keeps the core booking queue visible when optional full booking details, Lalamove jobs or auto-dispatch settings fail to load. Driver jobs also reconnect by booking ID when the Sheet row changes. No new writes or data fields.
- After the owner saw `0 งาน` despite two Delivery App jobs, AJ Office `a50f845` replaced locale-dependent `en-CA` date formatting in Dashboard and 3D with Bangkok `formatToParts` and explicit `YYYY-MM-DD`. Safari can render `en-CA` as `MM/DD/YYYY`, which never equals Delivery App's ISO job dates. A mobile browser test forced that Safari-style output and still showed both jobs on both pages.
- Root cause confirmed from the production `/healthz` host-only diagnostic in `f1a3ad0`: the AJ Office Render setting pointed to `delivery-app-web.onrender.com`, while the live queue of 2 jobs (29 jobs in the ±7 day range) is at `delivery-app-backend-68pm.onrender.com`. AJ Office `315c08a` resolves that stale web host to the live backend; local URLs and other explicit hosts still work. No key or customer details are exposed by the diagnostic.
- The owner refreshed the authenticated production Dashboard and confirmed it shows 2 jobs on 19/10. They then found delivery/return cards were ordered by unfinished status followed by oldest date, burying the current day. AJ Office now sorts today's cards first, upcoming dates ascending, then prior dates descending, with unfinished before finished within each date. A browser preview covered delivery and return cards at desktop/mobile widths in Thai and English.
- Local checks: AJ Office 68/68 tests; desktop/mobile Thai/English browser preview with two queue jobs and a running bike; Delivery App office integration 14/14, flex ledger 24/24, backend/frontend TypeScript checks. Production AJ Office `/healthz` reports `deliveryAppConfigured: true` and `deliveryAppHost: delivery-app-backend-68pm.onrender.com`. No production key is available in the cloud workspace.

## 2026-10-18 — AJ Office live 3D delivery trips and shop logo

- Deployed code to `main`: Delivery App `a343909`, AJ Office `bdc24c0` (including previous 3D scene commit `45807a8`). Render is configured to auto-deploy both services from `main`.
- The office wall uses the shop's AJ logo asset. The outdoor road shows one animated motorbike for each currently moving Lalamove job, including evening work beyond the ±7-day booking queue. Bikes show the real driver name and trip state and open the real trip map; the road movement is a visual animation, not live GPS positions.
- The `driver` roster card is a visual role, not a hired Lalamove shift. No fixed 2–3 employee slots were created; simultaneous active jobs determine the number of bikes shown.
- Local checks: AJ Office 67/67 tests plus desktop/mobile Thai/English browser preview with two simultaneous 22:30 trips; Delivery App office integration 13/13, flex ledger 24/24, Lalamove dispatch 376/376, backend and frontend TypeScript checks passed. Delivery App production `/health` returned 200 after push. The presumed AJ Office domain `aj-office.onrender.com` returned proxy-level 403 from this cloud workspace, so its post-deploy page could not be verified here.
- **Production integration check:** unauthenticated request to Delivery App `/api/integrations/aj-office/active-trips` returned `503 {"error":"office_key_not_set"}` on 18/10/2026 13:02 UTC. The owner set `AJ_OFFICE_API_KEY` on both Render services; the same request returned the expected `401 {"error":"unauthorized"}` at 15:31 UTC, confirming Delivery App now has a key. After the owner published the cloud environment on 19/10/2026, AJ Office `/healthz`, `/office3d.html`, `/office3d/scene.js`, and the wall logo all returned HTTP 200. The deployed scene calls `/api/ops/active-trips`, and the deployed logo checksum matches the repository asset. An authenticated trip read still needs checking during an active delivery; this workspace has no production owner key.

## 2026-10-18 — AJ Office 3D scene, idle routines and configurable statistics (TH/EN)

- AJ Office branch `codex/office3d-activities-stats` (`45807a8`) was based on `origin/main` at `1723db7`, including the new motorbike trip map interaction from another chat.
- The 3D office now has more detailed desks, wall windows, plants, a pool table and a gaming area. People move through the central aisle with smoother turns and short animations for typing, waiting, coffee, gaming and pool.
- During a quiet working shift, staff with normal breaks rotate among their desk, pool, gaming, coffee and lounge; an open task keeps them at work. Staff with `breaks: none` keep their straight-through schedule.
- The owner can choose small, medium or large scene layouts and select which live statistics to show. Preferences stay in browser storage. Large retains a full-scene view with a compact stats overlay; smaller desktop and phone layouts show scene and stats together.
- Thai and English were checked in Chromium at desktop (1360 px) and mobile (390 px) sizes using a local test owner session and the 10:30 time view. `npm test`: 66/66 passed. No external service was changed.

## 2026-10-18 — AJ Office 3D office + trips on the real map (P2)

- **AJ Office `4e73c92`, `1723db7`:**
  - `/office3d.html` is a low-poly isometric office in three.js, served from `node_modules` (no CDN). It has team zones, desks, a lunch corner, a lounge, a restroom, a smoking corner, the exit and the road.
  - **What people do** comes from the real presence and open work: desk, lunch, lounge, restroom, smoking corner, out for snacks, a beer before home, waiting at the door in the last 15 minutes. Three or more open jobs is "stressed" (faster typing, 💦); none is "relaxed".
  - อลีฟ wears the red Man United shirt with a white collar; จาจี้ has headphones.
  - Tapping a name or a person opens a card: activity, mood, task, shift, salary this month.
  - **Time picker:** "now" or another time today (`/api/office?at=`, display only).
  - Refreshes every minute; low-power mode on phones; button from the dashboard header.
  - **Trips:** each running driver trip rides the road outside. Tapping it, or its still button in the bottom bar, opens the real map (Leaflet + OpenStreetMap): shop, customer and driver pins, route, status, ETA, distance, driver and plate. Refreshes every 15 seconds.
  - `public/office3d/logic.js` is pure and tested. Suite 64/64. Checked in Chromium at 1280 px and 390 px.
- **DA `7b3f423` (main):** `GET /api/integrations/aj-office/trips/:jobId` (staffMapState, read-only). office-integration 12/12, flex-ledger 24/24.

### For Codex: what is left (owner asked Claude to stop at a good point and hand over)

1. **When the owner adds `ANTHROPIC_API_KEY`:**
   - Press "Run now: Accountant" on the dashboard and check that `byAi` and the cost appear.
   - `agents/claude.js` uses `client.beta.messages.create` with `betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default'` for Sonnet and Opus. If the API rejects that, drop the fallback, not the call.
2. **Content team (P3):**
   - Content creator: drafts posts with Claude Sonnet from `content-week` tasks, captions TH/EN plus picture briefs.
   - Graphics: OpenAI Images only. It needs the owner's `OPENAI_API_KEY`; add `agents/openai.js` with the same budget and costing pattern as `claude.js`.
   - Merge step goes to the owner's approval.
   - Facebook and LINE Broadcast posting need a Facebook Page token and the LINE broadcast API, both from the owner. Post only after approval.
3. **Customer support:** needs the Bot to forward inbound LINE/WhatsApp messages. Draft replies only; ready-made answers for repeat questions; the owner approves.
4. **3D polish:** the operations zone is crowded when every position is filled (9 desks); a second row or a bigger zone would help. Real walking paths around desks, and a glTF character look if wanted.
5. **Programmers + QA (P4, on demand):** open PRs against these repos with a GitHub token the owner provides; QA runs the suites; never merge.
6. Keep the rules in `aj-office/AGENTS.md`:
   - nothing reaches customers without approval;
   - no key, no budget, no AI;
   - AJ Office stores no phone numbers or bank accounts;
   - TH/EN everywhere.

## 2026-10-18 — AJ Office P1: IT, Accountant and Admin at work (AI joins when the key is added)

- **Owner:** budget set on Render (`OFFICE_MONTHLY_BUDGET_THB`). The API key comes later, after topping up.
- **AJ Office `13bbe93`:**
  - `src/agents/`:
    - `claude.js` is the only Claude caller. Tiers are Haiku / Sonnet / Opus 5.5; Sonnet and Opus use the server-side refusal fallback.
    - Each call is costed from its usage (`pricing.js`) and booked as the position's salary.
    - `budget.js`: no budget, or the budget reached, means no AI.
  - **IT** (code first): checks the Bot, the Delivery App and the website every 15 minutes, for free. Two failures in a row make an incident; the AI (Haiku) writes the note when it is on. Recovery is noted.
  - **Accountant:** a 09:30 brief built from exact figures (refunds waiting, returns missing a refund account, the month's money, the next 3 days). The AI (Sonnet) writes it when on; otherwise it is written straight from the figures.
  - **Admin:** every 2 hours from 10:00 to 20:00, drafts follow-ups for due unpaid requests (from a template, or by the AI) into the approval box. Approving sends the (editable) text plus the payment card through the Bot. A request the owner sent back is not drafted again.
  - IT and Admin open from 18/10/2026.
  - Dashboard: an AI section (key on/off, budget, service states, the latest brief, IT alerts, run-now buttons), TH/EN.
  - Tests 57/57.
- **Bot `b84c19c` (branch and main):**
  - `GET /api/office/pending-requests` returns summaries only: no phone number, no LINE ID.
  - `followUpDue` is true when the request was made before today, starts after today, is on LINE, and was not followed up in the last 24 hours. The start day itself stays with the 10:00 reminder.
  - `POST /api/office/follow-up` re-checks (open, unpaid, not settled elsewhere), pushes the text and the payment card, and marks `officeFollowUpAt`.
  - Both use `AJ_OFFICE_API_KEY`. Tests 4/4; suite 683/684 (the old terms failure only).
  - Checked against the real Bot with the fake world: 401 without the key, no private data in the list, the push of text and card, and no second draft the same day.
- **Owner still to do:**
  - Add `AJ_OFFICE_API_KEY` on the **Bot**'s Render service: the same value as on AJ Office and the DA.
  - Later: `ANTHROPIC_API_KEY` on AJ Office, after a $10–25 top-up.

## 2026-10-18 — AJ Office: four positions merged, cheaper running (owner approved)

- **Merged:**
  - assistant manager → shop manager
  - housekeeper → accountant
  - social media → customer support & social
  - data analyst → HR & data
  - That leaves 23 positions. Earlier hires into a merged position leave it, with the reason on file, and the dashboard still names them.
- **Cheaper running, used by P1:**
  - Models are now three tiers: small (Haiku), medium (Sonnet) and large (Opus). Shop manager, head accountant and customer support use Sonnet by default.
  - Each position has a `cadence`:
    - `code-first`: IT and HR. Code checks; the AI is woken only for a problem or the write-up.
    - `on-demand`: the programmers.
    - `event`: customer support (ready answers for repeat questions).
- **Estimate:** about $90–110/month for the full team (it was ~$225). P1 (IT, Accountant, Admin) about $15–20/month.
- **API credit:** the owner does not need to top up the Claude Console until P1 is built. Claude will say when it is ready.
- aj-office `00ab931`: tests 45/45.

## 2026-10-18 — "รายละเอียดการเช่าเปลี่ยนหลังยืนยัน" no longer blocks payment: a popup that fixes it (TH/EN)

- **Owner report:** a customer on the payment page (opened from LINE) tapped ชำระเงิน and got only a toast: "รายละเอียดการเช่าเปลี่ยนหลังยืนยัน … ระบบไม่ได้สร้างรหัสการเช่าใหม่". They could not pay or go on.
- **Why it happens:** `confirmedRentalCodeForPayment` refuses when `rentalSignature()` no longer equals the signature saved when step 3 issued the Rental ID. Ways to get there:
  1. The renter changed something after confirming (dates, console, games, extras).
  2. The page changed something by itself. On page load, a returning-customer verification that no longer matches this device's LINE account turns the returning-customer discount off (`ret = false`). This is a likely match for a customer arriving from LINE.
  3. The signature was built differently from how it was saved, with nothing actually changed.
  - The old code only showed a toast, and gave no way back.
- **Fix (website):**
  - Step 3 now keeps a snapshot of what was confirmed (`state.calc.confirmedRental`).
  - If nothing the renter chose has changed, payment goes ahead on the same Rental ID (case 3).
  - Otherwise a **popup**, not a toast, opens (`showRentalChangedPopup`) on pay, on step-3 confirm and on LINE confirmation. It lists exactly what changed ("confirmed X → now Y") and how to fix it, with these buttons:
    - **"ใช้รายละเอียดที่ยืนยันไว้ / Use the confirmed details":** puts the rental back as confirmed, then retries the payment at once.
    - **"ยืนยันลูกค้าเก่า / Verify returning customer":** shown when the returning-customer discount was lost. That discount is never put back without verification.
    - **"ทักร้านทาง LINE / Message AJ on LINE":** with the Rental ID pre-filled, for a real change.
    - Close.
  - No new Rental ID is ever created; identity and the agreement stay filed under the confirmed one.
- **Checks:**
  - New `tests/rental-changed-popup.test.mjs` (5).
  - Existing rental-code and confirm-order tests updated for the popup.
  - Website suite 368/368, including the new tests.
  - Popup rendered at 390 px in TH and EN.

## 2026-10-18 — AJ Office: remembered sign-in, shop floor open from today

- **Owner:** Render settings are done. Asked Claude to choose the start dates, and to stop the dashboard asking for the key every time.
- **Start dates (Claude's choice, in code as `SHOP_FLOOR_START`):**
  - **Open from 18/10/2026:** head accountant (จาจี้), accountant, order taker, device prep (อลีฟ), pickup, driver. Their work is real now: the owner presses the buttons, and the order sheet needs no AI.
  - **Not dated yet:** the AI positions. Each gets a date when its agent is switched on (P1: IT, Accountant agent, Admin), so nobody shows as "at work" doing nothing.
  - The owner can still change any date in the dashboard; their choice wins.
- **Sign-in:** `POST /auth/login` sets an HttpOnly cookie for a year from the last visit, so there is no key to type again on that device.
  - Remembered devices are hashed in the store and tied to the owner key: changing `OFFICE_OWNER_TOKEN` on Render signs everyone out.
  - Cookie-signed changes need the `X-AJ-Office: 1` header. Ten wrong keys in 15 minutes are refused.
  - A key the old page stored is used once, then deleted.
  - The form works with password managers.
- **iPhone:** boxes no longer zoom in when tapped.
- **Checks:** AJ Office `be5e327`, tests 42/42. Browser check at 390 px: sign in, reload, new tab, sign out, wrong key, migration from the old stored key. Production itself cannot be reached from here.

## 2026-10-18 — AJ Office shop floor: new positions, deliveries/returns, refunds, shop money; DA auto return pickup on confirmation

- **New positions:**
  - Head accountant **จาจี้**: 100%, 10:00–19:00, cheerful, music, snack runs, a beer before clocking off. Cannot be let go.
  - Order taker.
  - Device prep / return inspection **อลีฟ**: 100%, 10:00–19:00, works straight through, beer before going home, Man United shirt on the avatar (and for the 3D office later).
  - Pickup.
- **DA `e0e1bff` (main):**
  - `/api/integrations/aj-office/*` with `AJ_OFFICE_API_KEY`: money, work queue, driver calls, automatic plan, schedule edits, refund (slip, then close).
  - A customer confirming the return place and time now **switches the automatic pickup on**. A pickup staff switched off stays off. There is a global switch.
  - Tests: office-integration 12/12, flex-ledger 24/24, lalamove-dispatch 376/376, frontend tsc passes.
- **AJ Office `a23d679` (main and `claude/blissful-brahmagupta-pawyxg`):**
  - Delivery: order sheet → owner presses ready → Lalamove call with editable places, names and phones → driver.
  - Return: automatic or manual pickup with edit and cancel → back at the shop → inspection → refund account shown → slip → closed in the DA.
  - Shop money by month. Tests 38/38; checked in a browser against a fake DA, TH and EN, desktop and phone.
- **Not live yet:** the owner must set the same `AJ_OFFICE_API_KEY` on both Render services and `DELIVERY_APP_URL` on AJ Office. Not exercised against the real DA or Lalamove from here.
- Details: `docs/AI-TEAM-PLAN.md` §3 and §9.

## 2026-10-18 — AJ Office P0 (AI team): all positions, content week, approvals, dashboard

- **Owner decisions:**
  - Create the `aj-office` repo.
  - Build every position now, each with its own start date.
  - Host on Render.
  - Take all the recommended positions.
  - Claude key and budget: later.
- **New content positions:** Content creator, Graphics (ChatGPT / Codex only, 10 pictures a week), Facebook posting, LINE Broadcast posting. Weekly run: Mon = After Work 3 Days, Wed/Fri = regular devices; plan → pictures → merge → owner approves → post on both channels.
- **Code:** new repo `aj-office`, commit `258a97d`. Positions as data, generated personas with SVG faces, presence by shift, lunch and breaks, the task state machine with the owner-only approval gate, hire/fire, costs, audit log, TH/EN dashboard. Tests 24/24; dashboard checked at 1280 px and 390 px in TH and EN.
- **Repo:** the owner created `ajgamerental2021/aj-office`. Commit `258a97d` is pushed to `main` and `claude/blissful-brahmagupta-pawyxg`. Not deployed on Render yet. Codex still needs the repo connected in Codex.
- **Rain question answered:** the rain overlay sits on top of the map container, so it works on Google Maps. The test screenshots showed OpenStreetMap only because the test machine has no Google browser key.
- Plan and progress: `docs/AI-TEAM-PLAN.md` §3, §8, §9. Codex: read that file first.

## 2026-10-18 — Rain on maps (Google Weather), and the AI team plan

- **Rain, DA `25d8716`:**
  - `services/weather.ts` reads Google Weather current conditions with the DA's existing `GOOGLE_MAPS_API_KEY`, cached per ~1 km cell for 10 min. Without a key, or when Google fails, no rain is shown and nothing errors.
  - `weather` is added to the `/c/track`, `/c/trip` and `/c/staff-map` state, and to `/api/dispatch/prepare` and `/api/dispatch/quote`.
  - **Customer pages and the staff map:** animated rain over the map (light / moderate / heavy, with lightning for storms), a label saying where it is raining (TH/EN), and "ฝนตก คนขับอาจถึงช้ากว่าปกติ / It is raining, so the driver may be slower than usual" under the ETA.
  - **Dispatch card:** a `RainBanner` with falling drops, showing rain at the pickup and drop-off and warning that drivers may be slow to find and fares may rise.
  - **Tests:** test:weather 25/25, lalamove-dispatch 376/376, flex-ledger 24/24. Checked in a 390 px browser with a heavy-rain state in TH and EN.
  - **Not done:** no real call to Google Weather yet (the container cannot reach Google). If the server key is restricted to certain APIs, Weather API must be added to its allowed list.
- **AI team:** plan written in `docs/AI-TEAM-PLAN.md`. It covers the agreed principles, the positions plus recommended additions, the architecture, where to build, the phases, and the decisions the owner still has to make. No code yet. Codex: read that file before working on it.

## 2026-10-18 — Start-day payment reminder at 10:00 (TH/EN)

- **Owner request:** AJ-20261016-R0018 was booked on the 16th for the 18th and still unpaid on the 18th. On the start day, a renter who has not paid the reservation should get the same payment card again at 10:00, saying they can still pay and start today.
- **Bot:**
  - `pendingPaymentFlexMessage(..., { startDay: true })`: the same card, buttons and rows, with only the title and notice changed.
    - Title: **"วันนี้เป็นวันเริ่มเช่าของคุณ" / "Your rental starts today"**.
    - Notice: "ร้านยังไม่ได้รับค่าจอง หากยังสนใจเช่าอยู่ ชำระค่าจองได้เลย และยังเริ่มเช่าได้ภายในวันนี้" / "We have not received your reservation yet. If you still want this rental, pay now and it can still start today."
  - `runStartDayReminders` runs every 5 minutes. It sends between 10:00 and 17:00 Bangkok (a server that was asleep catches up), to Console Pending rows that:
    - start today;
    - have status Pending;
    - have a LINE account;
    - are unpaid, after checking both records and Beam just before sending.
  - It sends once per rental per day, using the `startDayReminderSentAt` marker on Console Pending. New module: `src/services/start-day-reminder.js`.
- **Checked:**
  - unit tests 3/3; Bot suite 682/683 (only the pre-existing terms failure);
  - real Bot with the fake world: the card was pushed to LINE once, the marker was saved, and a restart did not resend.
- **R0018:** if the Bot deploys before 17:00 on 18/10 and the row is still unpaid and Pending, it receives the new card on the first run after the deploy. Production cannot be reached from here.

## 2026-10-17 — Customer tracking page: "ติดตามคนขับ / Follow driver" after the map is moved

- **Owner report:** on the customer's ติดตามการจัดส่ง page (DA `/c/track/<token>`), once the map was moved there was no way back to following the driver.
- **Cause:** that page fitted the map only once (`if (!fitted)`). The customer trip page (`/c/trip`) already had a follow button; this page did not.
- **DA `7240889`:**
  - The map now re-fits to the driver and route on every 15 s update until the customer drags, pinches or scrolls it.
  - After that, a "📍 ติดตามคนขับ" / "📍 Follow driver" button appears at the bottom centre of the map, clear of the ETA chip and the zoom buttons. Tapping it resumes following and hides the button.
  - Works with Google Maps and the OpenStreetMap fallback.
- **Checked:** in a 390 px mobile browser, TH and EN (the button is hidden at first, shows after a drag, and goes after a tap); lalamove-dispatch 376/376; flex-ledger 24/24; tsc passed. Takes effect after the next Render deploy of the DA backend.

## 2026-10-17 — Customer delivery cards always show the booking's ยอดโอนก่อนส่ง (TH/EN)

- **Owner report:** booking 584 (AJ-20261017-R0003) showed ยอดโอนก่อนส่ง 2,967 in the Delivery App, but the delivery card sent to the customer said 2,867. The owner asked for the Delivery App booking to be the source.
- **Cause:** `ensureDeliveryPaymentLink` showed whichever was lower: the Rental Payments ledger remaining (grandTotal − paidTotal = 2,867) or the booking (2,967).
- **Not established:** why the booking holds 2,967. By its own lines it should be 3,067 − 200 = 2,867. The confirmation card sent at 15:24 already read 2,867 from the booking, so the field changed afterwards. Production data is not reachable from here.
- **DA `933f3c2`:**
  - The delivery card, arrival card, customer trip page and delivery payment link (bank / card / e-wallet) now use the booking's ยอดโอนก่อนส่ง. The ledger is used only when no booking figure is given.
  - **Kept in sync:** when the ledger takes a payment as new for a booking that already exists, `applyPaymentToBooking` lowers ยอดโอนก่อนส่ง by the amount received and raises ชำระแล้ว. It builds on the booking's own figures, so a hand-corrected balance stays the base.
  - **Skipped:** duplicates, a failed ledger write, the payment that created the booking, and bookings with a shop-requested reservation (tracked separately).
- **Tests:** delivery-balance-cap 11, auto-booking-payment (new existing-booking cases), delivery-card 68, lalamove-dispatch 374, paid-booking-line, payment-not-new-booking 9, bundle-from-payment 20, payment-request 36, flex-ledger 24, tsc passed. The live `testDeliveryPaymentLink` needs Sheets credentials and was not run.
- **Action for the shop:** correct booking 584's ยอดโอนก่อนส่ง in Edit Booking if 2,867 is right. Booking Log already flags "⚠️ ยอดไม่ตรง" when the balance ≠ total − paid.

## 2026-10-17 — Same-day delivery time counted from when the money arrived (TH/EN)

- **Owner report:** booking 584 (AJ-20261017-R0003) was requested at 09:31 and paid at 15:24. Its confirmation card said delivery 12:30; under the shop's 3-hour rule it should be 18:30.
- **Cause (DA):** `confirmConsolePending` computed the same-day schedule from the request's `createdAt`, even when the booking was created by a payment that arrived hours later.
- **DA `7cbc1c2`:**
  - New `deliveryTiming.preparationStartsAt(requestedAt, startedAt)`, which uses whichever is later.
  - `ConfirmConsoleInput.scheduleFrom` carries the start time:
    - the payment's `paidAt` (Beam webhook and poller, slip, manual Wise) via `confirmConsolePendingByRentalCode`;
    - otherwise the moment it was seen;
    - for a staff Confirm, the moment staff pressed it.
  - A time the shop typed still wins. The existing rules stand: cutoff → 10:00, after 22:00 → 13:00, 19:00–19:59 → +1 h, advance rentals → 10:00.
  - The confirmation card, in both Thai and English, reads the booking's time, so both are fixed.
  - The Bot already sends `paidAt` on every path; no Bot change.
- **Tests:** delivery-timing 59/59 (including the booking 584 case: 09:31 request, 15:24 payment → 18:30), console-pending-overrides 30/30, auto-booking-payment passed, flex-ledger 24/24, tsc passed.
  - `test:console-pending-reservation` has 4 failures (pay-now button order in the card). They are pre-existing and identical on main before this change.
- **Not changed:** booking 584 keeps 12:30 until it is edited by hand. No APK needed.

## 2026-10-17 — Order summary and payment choice no longer show under steps 1–3 (TH/EN)

- **Owner report (screenshot):** step 1 (เลือกเครื่องและวันที่) was showing with the whole order page under it: the Rental ID, customer, payment summary, payment choice and Pay button.
- **Cause:** in the unified flow, `.demo-only{display:block!important}` beat `#demoOrderPage`'s own `display:none`. Whenever the renter was sent back to the steps, the last order page stayed visible under them. Several code paths do this: a payment refused for an expired LINE link, an agreement problem, a reset after changing details, and others.
- **Fix:**
  - CSS: `body.unified-flow-demo:not(.demo-order-open) #demoOrderPage{display:none!important}`.
  - The order page's HTML is cleared when the renter leaves it, so its Pay button and ids are not duplicated.
- **Reproduced against the local Bot:** reached the order page, then made Pay now fail with `line_connection_required`.
  - Before the fix: steps and order page were visible together.
  - After the fix, TH and EN: step 2 only, and the order HTML was emptied.
  - Normal TH reservation: still reached Beam (฿200) and paid.
- **Tests:** website 363/363.

## 2026-10-17 — Delivery App: delivery fare report (booking quote vs actual Lalamove fare)

- Owner chose option (b): a report page in the Delivery App, instead of exporting sheets.
- **DA `c72d762`:** new Finance tab **"🚚 ค่าส่ง"**. It shows the last 6 months, grouped by rental start date. It is read only.
- **Per rental, it shows:**
  - the round trip quoted at booking (Booking Log Delivery Fee + Delivery Discount), the shop discount, and what the customer paid;
  - the actual cost of each leg: completed Lalamove Jobs trips (fare includes the priority fee; a redelivery counts every trip; cancelled trips are ignored), or the cost filed when the task was closed (ค่าส่งขาไป / ค่าส่งคืนเครื่อง);
  - the change from the booking quote (แพงขึ้น / ถูกลง) and what the shop paid on top of the customer's fee.
- **Rules:**
  - A customer pickup or drop-off counts as ฿0.
  - A trip carrying several rentals counts once, on the rental it was called from.
  - A task closed with no cost is "ยังไม่ทราบ" (unknown), not ฿0.
  - Bundle partner rows and cancelled rentals are left out.
- **Month summary:** quote / paid / actual / change / shop extra. It counts only rentals whose two legs are both known, and shows how many came in over or under the quote. Filters: all / over the quote / incomplete.
- **Backend:** `GET /api/dispatch/fare-report?from&to` (auth). Test `test:delivery-fare-report` 19/19.
- **Checked:** at 390 px with sample data from the test, through the built web app with the API mocked. Backend and frontend tsc passed; flex-ledger 24/24; lalamove-dispatch 374/374.
- **Not run against production data,** because the container cannot reach it. The owner can open it on the web app after the next Render deploy; the APK gets it with the next build.
- **Caveat:** for bookings made before the web Lalamove quote, "quote" is the fee typed by hand.

## 2026-10-17 — Delivery App web: iPhone no longer zooms when a text box is tapped

- Owner request: on iPhone, tapping a text box (for example "เรียกก่อนเวลางาน" in the Lalamove dispatch form, or "Customer Name" in Edit Booking) zoomed the screen in and left it zoomed. Staff had to pinch out every time.
- Cause: iPhone Safari zooms into any text box whose type is smaller than 16px.
- **DA `4fa0936`:** `npm run build:web` (`frontend/scripts/prepare-web-push.mjs`) now sets the viewport to `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no`.
- Only the Render web app changes. The APK is unchanged, with no new build and no min-version change.
- **Checked:**
  - build:web passed;
  - the built `index.html` has exactly one viewport tag, the new one;
  - the app loads normally at 390 px in Chromium;
  - backend and frontend tsc passed; flex-ledger 24/24.
- **Not checked on a real iPhone,** because the container has no WebKit. It takes effect after Render's next deploy of the static site.

## 2026-10-17 — Emailed "continue payment" link asks Lalamove again before paying (TH/EN)

- Owner request: the "ทำรายการชำระเงินต่อ / Continue to payment" link in the pay-later email should behave like the booking page before payment.
- **Bot `fb9db8c`:**
  - Every stored delivery quote now carries `quotedAt`.
  - Pay now (Beam) and Wise on the private payment page check the stored price first. If it is older than 30 min, or the rental was never priced, the Bot asks Lalamove again, using the place stored on the rental, never one the page sends.
  - Same price: payment goes straight on, and the price holds another 30 min.
  - New price: the Bot saves it on Console Pending (quote, fee, the delivery line in costs, total, pay-now and balance amounts) before telling the page. The page then gets 409 `delivery_quote_changed` with old, new and the updated rental. The history mirror is updated too; if the mirror lags, the Bot only logs it, because Console Pending wins.
  - Lalamove down: 409 `delivery_quote_required` and an alert to the shop. Out of area: 422 `delivery_out_of_area`.
  - Edits from that page now keep a delivery price only if this server sealed it. A made-up price is ignored, and Pay re-quotes.
  - The identity-upgrade reprice now uses the same code, and it also updates the delivery line.
  - New module: `src/services/rental-delivery-quote.js`.
- **Website:**
  - New price on the payment page: the page shows the new amounts, then the same "ค่าจัดส่งอัปเดตแล้ว / Delivery fee updated" dialog, old struck out and new. **ดำเนินการต่อด้วยยอดใหม่ / Continue with the new price** pays.
  - A rental priced for the first time shows "ได้ราคาค่าส่งไป-กลับจาก Lalamove สำหรับรายการนี้แล้ว / Lalamove has now priced…" with no struck-out amount.
  - No price: the "ต้องได้ค่าส่งก่อนไปต่อ / Delivery fee needed first" dialog.
- **E2E against the local Bot** (rental booked with pay-later; stored quote aged to 35 min; fake Lalamove ฿265 per trip):
  - TH: dialog ฿230 → ฿430; the page showed ฿630 / -฿200 / ฿430, total ฿13,330; Beam reservation ฿200 paid.
  - EN: the same dialog, with WhatsApp; Beam reservation ฿1,000 paid.
  - Stored price unchanged after re-quote: went straight to Beam.
  - The Lalamove-down path on this page is covered by unit tests only.
- **Tests:** Bot 676/677 (the one pre-existing terms failure), website 362/362.
- **Still open:** comparing the actual Lalamove fare against the delivery fee charged (needs production data).

## 2026-10-17 — Delivery price holds 30 minutes; a changed price is shown before payment (TH/EN)

- Owner request: 6 h is too long, because rain or a driver shortage raises Lalamove's price.
- **Bot `611eb79`:** an issued or sealed delivery quote is valid for 30 min, down from 6 h.
- **Website:**
  - The page treats a quote as fresh for 28 min.
  - "Next" at step 2, "Confirm" at step 3 and "Pay now" each ask Lalamove again if the quote is older than that.
  - Same price: the renter goes on without noticing.
  - Different price: a dialog "ค่าจัดส่งอัปเดตแล้ว / Delivery fee updated" explains that Lalamove's price went up or down because of current traffic and driver availability. It shows the old amount struck out, then "ค่าจัดส่งที่ต้องชำระตอนนี้ / Delivery fee you pay now", and says nothing has been charged and the new price holds 30 min.
  - The dialog offers **ดำเนินการต่อด้วยยอดใหม่ / Continue with the new price**, contact on LINE (and WhatsApp in English only), and close.
  - The step-2 box also notes "อัปเดตเป็นราคาปัจจุบันของ Lalamove แล้ว (เดิม ฿X)".
  - The Rental ID stays the same.
- **E2E against the local Bot** (fake Lalamove; the page clock moved 35 min; price raised to ฿215 per trip):
  - TH and EN: the dialog showed ฿230 → ฿330, then "continue" opened Beam;
  - EN full bank payment: Beam charged ฿5,230 (was ฿5,130).
- **Tests:** website 361/361, Bot 667/668 (the one pre-existing terms failure).
- **Open:**
  - the emailed "continue payment" link still uses the stored delivery price (link valid 48 h) and does not re-quote;
  - the actual Lalamove fare versus the delivery fee charged has not been compared yet, because production data is not reachable from the dev container.

## 2026-10-17 — Step-2 delivery fee box: one line per item, colour-coded (TH/EN)

- Owner request: separate the lines clearly, put the vehicle type on its own line, separate the discount and the amount to pay, and use colour.
- The box now has a title "🚚 ค่าจัดส่ง (Lalamove) / Delivery fee (Lalamove)", then one row each for:
  - ค่าจัดส่งไป-กลับ / Round-trip delivery;
  - ประเภทรถ / Vehicle type;
  - ส่วนลดค่าจัดส่งจากทางร้าน / AJ delivery discount, in green;
  - ค่าจัดส่งที่ต้องชำระ / Delivery fee you pay, a larger red figure on a light-red band.
- Checked in the browser at 390 px in both languages. Website tests 360/360.

## 2026-10-17 — Delivery-fee problem box: Thai shows LINE only

- Owner request: in Thai, the delivery-fee problem box and dialog (not served / error / slow) offer LINE only. English keeps LINE and WhatsApp.
- Changed `deliveryQuoteActionsHtml` and `showDeliveryQuoteProblem`.
- Checked in the browser with an out-of-area quote against the local Bot:
  - TH: ปิด / ตรวจหมุดแผนที่ / เช็คค่าส่งอีกครั้ง / ติดต่อร้านทาง LINE;
  - EN: Close / Check the map pin / Check delivery fee again / Contact AJ on LINE / Contact AJ on WhatsApp.
- Website tests 360/360.

## 2026-10-17 — Delivery fee from Lalamove shown in step 2; still required before payment (TH/EN)

- Owner decision: keep blocking without a delivery fee, but the fee must work reliably and appear from the start so the renter decides with it. If checking takes long, offer "check again" and "contact the shop", in Thai and English.
- **Bot `cb488e7`:**
  - Each trip quotation is retried on timeout, a dropped connection, 429 or 5xx.
  - If the first request has not answered within 6 s, a second is sent alongside it, and a third if needed; the first price back is used, with a 26 s limit. Refusals are not retried.
  - Coordinates are sent with 6 decimals.
  - The same round trip within 4 min is answered from a cache, and identical requests in flight share one call.
  - A Lalamove out-of-service-area refusal returns `delivery_out_of_area`.
  - The shop alert now also fires for step-2 failures, with name and phone, and says the renter cannot pay until the fee is found.
  - The per-address quote limit went from 30 to 120 per 15 min.
- **Website:**
  - Step 2 shows the round-trip fee (Lalamove), the AJ promotion and "you pay" right under the delivery place, quoted automatically once the place is known. Only a new place, device or dates triggers an automatic quote; retries are by button, so there is no loop.
  - After 10 s of checking: "taking longer than usual" with **Check delivery fee again / Contact AJ on LINE / Contact AJ on WhatsApp**.
  - On failure, the same buttons appear, plus pin/location buttons when the pin or service area is the problem.
  - Step 2→3 is now gated on a confirmed quote. Without one, a dialog "Delivery fee needed first / ต้องได้ค่าส่งก่อนไปต่อ" offers the same choices; "check again" retries and then continues the same step. Step 3 confirm and the order page use the same dialog and buttons. The old message that blamed the map pin is gone.
- **E2E against the real Bot with fake Lalamove,** each ending at Beam paid:
  - normal (TH): fee shown in step 2;
  - first 3 Lalamove calls failing (EN): fee shown with no visible error;
  - Lalamove taking 13 s (TH): the "still checking" buttons at 10 s, then the fee at about 11 s;
  - Lalamove down (EN): problem box and dialog; after recovery, "Check delivery fee again" continued to step 3.
  - Out of service area (TH): a clear message with pin and contact buttons, blocked as intended.
- **Tests:** Bot 667/668 (new `test/lalamove-quote-resilience.test.js`). The one failure, `current bilingual return handover clause…`, is pre-existing. Website 360/360.
- **Not verified:** a call to production Lalamove. Production is not reachable from the dev container, so the real API keys and pickup point on Render were not exercised.

## 2026-10-16 — Booking to payment hardened end to end (TH/EN): photos, slow Google, deploys, payment groups

- Owner request: shorter wait than 2.5 min, smaller but legible photos, and find anything that can stop a renter between the steps and a normal payment, in Thai and English.
- **How it was checked:** the real Bot ran locally behind a fake of every outside service (scratchpad harness, not committed): an in-memory Sheets API, Apps Script Drive/history with configurable latency and hangs, Beam checkout with signed webhooks, Lalamove, LINE and Telegram. The website was served as `ajgamerental.com` and driven with Playwright at 390 px.
- **Matrix, all passing on the final code:**
  - Thai and English verify-now, verify-later, and full payment by card or bank, each ending at Beam paid and the success page;
  - a Bot restart while the renter is on the payment page;
  - slow Google: Sheets 0.8–2.5 s per call, Drive 6–15 s with 30 % of uploads hanging. Confirm to payment page took 19–20 s; Pay now to Beam took 5–7 s;
  - a total Drive outage: a clear error at about 37 s; once Drive is back, "Send again" opens the payment page in 4 s;
  - verify-to-lower-deposit from the order page, Thai and English;
  - the "continue payment" link opened after a restart.
  - At normal latency, confirm to payment page takes about 4–5 s and Pay now to Beam about 2 s.
- **Photos:**
  - Long edge 1440 px. JPEG quality steps down from 0.72 until each photo is at or under about 300 KB; before, it was 1600 px at 0.8 with no size cap. Applies to the website and to the Bot's verify-identity, LIFF and verify pages.
  - Each photo is encoded once, as soon as it is chosen.
  - The smallest print on an ID card stayed readable in tests.
  - The watermarked copy is saved at quality 82 with mozjpeg.
- **Bot `638a7d4`:**
  - The renter waits only for the two original photos to reach Drive. Each upload has a second attempt started after 7 s and a hard limit of 35 s.
  - Watermarked copies, the status merge into both stores (retried for up to about 2 min), the delivery-app forward and the shop alert now run after the answer.
  - The identity upgrade still waits for its copies, but uploads them alongside the originals.
  - Delivery quotes now carry an HMAC seal: identity-link secret, falling back to the LINE secret, valid 6 h. Before, after any restart or deploy every Pay now was refused with `delivery_quote_required`, and the renter saw "Unable to open the payment page" on every retry. Found by the restart test.
  - Console Pending writes from the booking page no longer scan the whole contract sheet for a LINE ID; the server already verified the LINE account.
  - Sheet header rows are written once per process, the contract tab lookup is cached for 10 min, and the device catalogue for 60 s (cleared on admin edits).
- **Website:**
  - The status poll waits up to 60 s, down from 150 s.
  - Pay now quotes again if the Bot no longer knows the quote. It continues only if the total is unchanged; otherwise it shows the new total and asks the renter to tap again (TH/EN).
  - The sealed quote is sent with the booking and with the recorded quote.
  - **Bug fixed:** an opened "Pay the full amount before delivery" group snapped shut on the page's redraw (DOM morph), so a renter who opened it right after the order page appeared could not pick card, bank or e-wallet. Reproduced before the fix and confirmed fixed. The opened group is now remembered per picker.
  - The pay-later email request uses the newest booking context.
- **Tests:** Bot 664/665 (new `test/delivery-quote-seal.test.js`, rewritten behavioural identity-storage tests). The one failure, `current bilingual return handover clause…`, is the same pre-existing failure from the 2026-10-16 terms commits. Website 359/359 (new `tests/checkout-resilience.test.mjs`).
- **Not changed, owner decision needed:** when Lalamove cannot quote at all, confirm stops with "The round-trip delivery price could not be confirmed. Please check the map pin…". This is the rule from `c48cf38` / `631aa98`, so a Lalamove outage blocks every booking. Options are a delivery-fee-pending path that the shop confirms later, or at least wording that does not blame the map pin.

## 2026-10-16 — Identity photos: "Send again" looped and never reached payment

- Report (21:10–21:14, `AJ-20261016-R0029`, English): step 3 showed “The identity images could not be sent” although Telegram already had “ลูกค้าส่งรูปยืนยันตัวตนแล้ว / Identity images received”; every Send again ran for a while and failed again.
- Cause: the Bot saves the photos with four Drive uploads through Apps Script (30 s each, one retry) and then two sheet writes with retries. That took longer than the page's 30 s wait. The Bot finished and notified the shop after the page had given up, and every Send again started a fresh, equally slow upload: a new Telegram message and another timeout.
- Bot `58b322a`: each photo pair carries a random upload id. A repeat joins the running upload or gets its finished result; only new photos count to the 3-per-context limit. `GET /api/booking-context/:token/identity/:uploadId` reports pending, ok, failed or unknown, with no personal data. Each upload logs `Identity upload finished` with its duration, to tell a slow Drive from a broken one. Old pages without an id behave as before.
- Website: the page asks for the status first; if the Bot already holds the photos it goes on with no upload. Otherwise it waits up to 60 s on the upload. If the answer is lost, it shows “Still saving your identity photos…” and checks the status every 3 s for up to 150 s instead of failing. The selected photos stay if the upload really failed. The agreement request wait went from 30 s to 60 s because it uses the same slow storage. The Verify-now pop-up shows the waiting line in its own status.
- Verification:
  - website 355/355, including new `tests/identity-upload-retry.test.mjs`, which runs the real page functions: lost answer, already stored, new photos, refused, never received;
  - Bot 659/660 with new `test/identity-upload-jobs.test.js`. The one failure, `current bilingual return handover clause…`, also fails on `main` before this change and comes from the 2026-10-16 terms commits;
  - page loads with no script errors.
  - Not exercised with a real customer upload or live Drive.

## 2026-10-16 — Revised returning-customer deposit conditions

- The Bot now ships rental terms version `2026-10-16` with the owner's three-paragraph returning-customer deposit wording in Thai and English. The shared versioned terms feed the public rental-terms page, LIFF, contract PDF and rental-order PDF. Version `2026-10-11` remains built in so previously accepted terms rebuild unchanged.
- Verification: Bot rental-terms tests 9/9; generated Thai and English contract PDFs and extracted the revised headings and deposit amounts with `pdftotext`.
- Follow-up: Bot version `2026-10-16-2` removes “พร้อมแก้ไข” / “Revised” from the heading on the page and in new PDFs. The earlier `2026-10-16` wording remains available for agreements already issued under that version. Tests 9/9 and generated Thai/English PDFs checked again.

## 2026-10-16 — LINE pending-payment shortcuts and visible edit controls

- Synced delivery-app, Bot, and booking site with the latest `origin/main` before editing. The pending-payment LINE card now displays the saved payment method's due-now amount and total, including the payment fee when applicable. Its primary action opens the private payment page with automatic checkout for that same method; the Bot still calculates the payable amount and the website still checks availability before opening Beam. Wise opens its existing transfer instructions.
- The card's change-method action adds `focus=payment`; once the private page loads it scrolls to the payment choices. Legacy `checkout=reservation` links still open. Both booking summary and payment-resume edit buttons are larger blue controls with explicit Thai and English guidance.
- Verification: Bot pay-later/payment-method tests 25/25; booking-site pay-later/payment-method tests 15/15; booking-site inline JavaScript syntax check passed. Live LINE and Beam navigation was not exercised with a customer payment.

## 2026-10-15 — Four follow-up checkout guards: Wise resume, timeout, pending row, legacy contract

- English pay-later page now offers Wise with its full, fee-free amount, preserves Wise after unpaid identity upgrade, and opens the manual Wise instructions after saving the choice on the Bot; it never asks Beam for a Wise link. The Bot rejects this route for Thai rentals or paid rentals.
- Loading a private payment-resume link now stops after 15 seconds and offers the existing retry instead of hanging indefinitely.
- The website no longer navigates to Beam or displays Wise transfer details until its Console Pending upsert is acknowledged. A failed write has a bilingual retry message and leaves the payment unstarted. Pay-later email scheduling also waits for a successful row. Background writes at confirmation remain non-blocking but their rejection is no longer swallowed.
- Public `legacyFlow=1` links now use the staged-agreement checkout. The Bot's direct LIFF `/api/contracts` route rejects a known unpaid rental code before signing a PDF, with Thai/English guidance to return to payment; paid and unrelated standalone contracts retain their existing path.
- Verification: website 351/351, Bot 655/655 automated tests. Local Bot `/liff/` initialized and switched Thai→English; old `legacyFlow=1` URL visibly opened the three-stage modern booking on desktop and 375px mobile. No production booking, payment, PDF, LINE or email was created as a test. Full provider/customer-device checkout still requires a supervised test.

## 2026-10-15 — Unpaid identity upgrade created a contract; duplicate pay-later email guard

- Rental `AJ-20261015-R0030`: screenshots show two identical awaiting-payment summaries (21:03, 21:09), a contract/PDF notification marked “Website booking, paid” at 20:50, and Beam links created at 20:52/20:53 still pending. Code confirms that the identity-upgrade endpoint created a signed PDF and sent its email without checking payment; its contract notification treated the website source as paid. The website also had a fallback from the signed upgrade flow to generic agreement submission when the upgrade token was unavailable. Those paths explain how a PDF could be issued before payment. The exact trigger for the two pay-later emails cannot be proven without production queue/SMTP logs; the five-minute queue retry plus failure/delay of the persisted email marker was a plausible path.
- Bot: unpaid upgrades now store a durable pending signature and identity photos, reduce/recalculate the deposit and payment amounts, clear old checkout links, and return to payment without a contract or confirmation email. Payment finalization still signs the pending agreement and sends the PDF email. A selected full-payment method no longer creates a fictional refund before money arrives. A stale browser write cannot restore the pre-verification quote; payment completion may clear the pending signature. Contract alerts now say “paid” only when the paid path explicitly confirms it, never merely because the source is the website. The separate verification page tells customers in Thai/English to continue paying and does not claim a PDF was sent.
- Website: “verify to lower deposit” requires the signed upgrade API; if unavailable, the photos/signature remain and the customer can retry instead of creating a premature contract. Success returns to the order summary/payment choice with a Thai/English explanation.
- Pay-later queue: records a durable “sending” claim before SMTP; after email is accepted, LINE/status/marker failures no longer requeue that same email. A process dying between claim and result leaves a “sending” row requiring staff review rather than risking an automatic duplicate. Manual force-resend remains available to staff. No production customer record, Beam payment, email, LINE message, or historical contract was changed during this investigation. Production queue/SMTP audit and correction of the already-sent R0030 PDF remain manual follow-up.
- Verification: Bot full test suite 654/654 and website suite 350/350. Website inline scripts parsed; local Bot served `/liff/` (HTTP 200); website loaded at mobile and desktop widths in TH/EN with no browser console errors. No real customer identity/payment flow was executed.

## 2026-10-15 — Missing deposit-refund account alert on LINE return receipt

- The “AJ received the rental” Flex card now puts a red-bordered warning before the large proof photo when the customer's refund account is missing. Its bold Thai/English heading, separate instruction line (“กรุณาแจ้งเลขบัญชีที่ปุ่มด้านล่างครับ” / “Please provide your account using the button below.”) and large red primary account button sit in one alert box. The button retains the existing signed edit URL; if no URL is available the card does not refer to a nonexistent button. Cards with an existing account are unchanged.
- Delivery App commit `e6e1a62` is live; `/api/version` reports it. Lalamove dispatch 365/365, version gate 24/24 and backend/frontend TypeScript passed. This is backend-generated LINE content, so no APK or minimum-version change. No message was sent to a real customer as a test.

## 2026-10-14 — Refund bank placeholder removed from My Rental

- Removed the example bank name from the deposit-refund bank field in both Thai and English. The field now stays visually blank when no bank was saved; actual saved bank names are unchanged. This is backend-served HTML, so no new APK or minimum-version change was needed.
- Delivery App commit `a6630e1` is live. The production Thai My Rental page contains the empty-placeholder branch and no `bankNameHint`/Kasikorn example. My Rental 159/159, version gate 24/24 and backend/frontend TypeScript passed.

## 2026-10-14 — Delivery App driver-map overlap and Android release

- Fixed the staff-only map in normal and expanded views: the “ตามคนขับ” / “Follow driver” button and ETA/distance chip now share a vertical flex container with a real gap. This replaces the fixed-pixel top offset that overlapped on some phone sizes. Customer tracking cards are unchanged.
- Delivery App backend commit `ec85621` and release commit `2188b58` are live. Lalamove dispatch tests 363/363, version-gate tests 24/24, backend/frontend TypeScript and web export passed.
- Android APK `versionCode 20261014` built successfully: https://expo.dev/artifacts/eas/lcUDs8nte_D-DCd5zTHt-qqryQ_3L7MReFZESzp17F4.apk (HTTP 200, 78,949,882 bytes). `CHANGELOG.md`, `render.yaml` minimum and latest APK URL are updated. Production `/api/version` reports minimum 20261014 and that URL; an old Android version gets 426, the new version passes the gate (then receives 401 on an unauthenticated bookings request). Physical-device installation and a real active trip were not tested.

## 2026-10-14 — Codex: urgent Step 2/3 confirmation blocked by delivery-quote ordering

- Root cause confirmed against production: the Bot's unified `/api/booking-context/:code` now returns HTTP 409 `delivery_quote_required` until it sees a live server-issued round-trip quote. The website's `openDemoOrder()` still called that endpoint **before** `fetchDemoDeliveryQuote()`. The quote only started after a successful context, so Thai/English and verify-now/verify-later/no-identity branches all failed at the same point. The website then hid the API reason behind a generic “rental could not be prepared” modal. A safe diagnostic POST with synthetic data returned the exact 409 without creating a context.
- Website fix: confirm the quote for the current pin, device and dates before allocating/submitting the booking context; include the quote ID and fare in that request. If the Bot loses its in-memory quote on a restart, fetch a new quote once and retry the **same Rental ID**. If the pin is unresolved or the quote provider fails, explain the issue in Thai/English on Step 2 and stop before creating a booking or payment. Pre-confirmation quotes cannot trigger stale Console Pending/payment-email side effects.
- Verification: 347/347 website tests pass, including new executable Thai/English tests for no-identity and immediate-identity checkout, quote-unavailable stop, and server-forgotten-quote retry. Inline website script syntax and local browser initialization in both languages passed with no console error. No live customer identity upload, contract signature or payment was performed; the owner's real-device full-flow check remains advisable after deployment.
- Repo: `ajconsole` only. The Bot API itself already enforces the quote correctly; its production response was used to identify the mismatch. Owner action: retry the existing in-progress form after the website update is live; if it still shows the old generic modal, refresh the page first. Do not start a duplicate payment.

## 2026-10-13 — Codex: historical rental correction and revised confirmation (`aj-line-oa-bot` 7f50c7e, `delivery-app` dd7ee9f, `ajconsole` 4c9c30b)

- Completed production correction `AJ-20261013-R0001` from Booking ID 581 (Booking Log Sheet row 549). Re-quoted the stored Chon Buri pin for nine rental days: CAR round trip ฿1,809 gross, ฿200 AJ discount, ฿1,609 payable. Previewed Brian Koehn's complete English email to the stored address, then saved rental ฿3,300 + deposit ฿2,000 + delivery ฿1,609 = grand ฿6,909; verified prior Beam payment ฿1,000; balance ฿5,909. Delivery App displayed “Saved to the rental, Booking Log and payment ledger”; its row now shows transfer-before-delivery ฿5,909. Pressed the separate manual send; UI confirmed “Updated email sent” to the stored customer address. Delivery send path rechecked the ledger against the Bot preview. SMTP accepted by system; recipient inbox/read status was not inspected. Original signed PDF was not rewritten/reattached, and the revised email says so.
- `aj-line-oa-bot`: signed Delivery App correction API (`quote` / `preview` / `save` / `send`) reprices from cost rows, preserves verified paid money, rejects expired/mismatched quotes and missing audit reason, persists both rental mirrors, hashes the exact email preview, and sends a revised TH/EN email only after an explicit matching send. Existing Bot Admin editor now recomputes rather than accepting typed totals and does not create a new payment link after payment. `parseBaht` handles comma/dot grouping; revised email states that the original signed PDF is unchanged.
- `delivery-app`: staff Booking Log modal edits rental, deposit, delivery and named discounts; quotes from the stored pin, previews the entire email and recipient, saves the Booking Log and reconciles Rental Payments without adding a payment event, then sends manually. Correction snapshot is mirrored to Postgres via migration 011. A ledger mismatch blocks send. Language follows the customer name.
- `ajconsole`: calculator `/quote/`, booking checkout, and resume-payment summary show a red Thai/English car-only notice beneath delivery for a Bot-verified out-of-metro pin. No client-side province guessing.
- Verification: Bot 643/643 and live `/healthz` 7f50c7e; website 339/339 and live `/quote/` UI tested with the Chon Buri Google Maps link in both languages — car delivery and the red out-of-metro notice appeared immediately beneath it; Delivery backend/frontend TypeScript and web export, confirmation totals 41/41, delivery-card 68/68, localized-money 7/7, booking-language 18/18, live backend `/api/version` dd7ee9f. Live Booking Log modal loaded, current quote/preview/saved totals matched, then send succeeded. No new payment event was created.

## 2026-10-13 — Codex: direct booking actions and paid reminder guard

- Booking Confirmation Flex cards sent from the Delivery App now open each button's destination directly in Thai and English. The first-button LIFF instruction is removed. A LINE Unique ID or rental history does not prove that the customer has sent a message in the shop's chat, so the existing post-payment Attention card remains the specific prompt when no inbound message is recorded. Already delivered Flex URLs cannot be edited; old cards retain their prior LIFF gateway.
- The Bot's 15-minute unpaid reminder checks current payment state before email and again before LINE Flex, awaiting both rental history and Console Pending and checking Beam when a link exists. A paid history marker wins over a stale Pending row, and an unavailable payment source defers the reminder rather than sending an unverified unpaid card. Reminder timestamp writes are narrow and merge into the latest Pending JSON rather than overwriting the whole booking with an old snapshot.
- Verification: Bot full suite 636/636 and syntax, Delivery App backend/frontend TypeScript, chat-shop 32/32, flex-ledger 24/24. No production record for booking 580 was edited, and its exact timeline cannot be confirmed without service logs.

## 2026-10-13 — Codex: Step 2 returning-profile save and Maps error recovery

- Investigated the screenshot's exact message: `saveReturningProfileEdits()` collapsed every API, network and verification failure into one generic modal. Step 2 accepted any `https` Maps field, but the Bot profile-save API accepted only four Google URL patterns. A customer could pass Step 2 validation then fail only when saving the changed returning-customer profile. The Bot's 30-minute verification token could also expire during the form, and a successful Google Sheet write was reported as a 502 if the Delivery App sync failed or slept. Production request logs for the particular customer were unavailable, so the exact one of those paths for that attempt is unconfirmed.
- Website: validate the same supported Google/Apple Maps links as the profile API in both languages, and show a field-specific explanation with an edit action. Other API field errors are identified; network/server failure or a save taking over 30 seconds offers a same-page retry. An expired returning-customer verification offers a same-page renew action. LINE renewal retries automatically when an access token is available; manual renewal opens the existing verification form. Both paths keep the customer's changed fields and the original unsaved baseline.
- Bot: the verification session lasts four hours; profile validation reports the invalid field; a successful Google Sheet save responds immediately while the signed Delivery App update retries in the background. This avoids a false failure after a successful save.
- Verification: website 338/338 tests and inline script syntax passed; Bot 635/635 tests and server syntax passed. Added supported/rejected map-link cases and save-recovery checks. Browser automation in the cloud container did not complete (Chromium crashpad startup), so the live phone flow still needs a real-device check after release.

## 2026-10-13 — Codex: booking-card LIFF chat gate and payment chat attention

- New Booking Confirmation Flex buttons (TH/EN) route through website booking LIFF `2010212481-IXO3gDQp` before opening their original destination. The old “รับทราบ · ทักแชทร้าน” action was removed from this card only. The first eligible one-to-one LINE tap sends a rental-ID message from the customer's account. Later taps consult durable chat presence sourced from the signed Bot webhook and redirect without another message. Copy-account and Copy-Wise-email actions show a copy control after the gateway; clipboard access needs the customer's tap. Previously sent Flex card URIs cannot be changed; those retain their earlier buttons, and new cards still enter the LIFF briefly on every tap because their URIs are immutable.
- The Bot stores first one-to-one inbound chat per LINE User ID in a separate `LINE Chat Presence` sheet. The token-verified `/api/customers/line-chat-presence` endpoint reports whether a chat exists and grants one short send lease so two quick taps do not send twice. Bot payment receipt for a rental followed by no known inbound chat sends a compact TH/EN Attention Flex with a customer-origin message action containing the Rental ID. It is omitted when inbound chat is already known. LINE's real chat origin and `chat_message.write` scope still need a phone check after deployment; external browsers fall back to a manual message link.
- Tests: website 336/336 plus inline JS syntax; Bot 633/633; Delivery App backend TypeScript, chat-shop 30/30, Console Pending reservation 73/73, booking totals 38/38, flex-ledger 24/24 and paid booking LINE passed. This change did not write Booking Log, Customers or Inventory.

## 2026-10-12 — Codex: arrival timing, settled balance, return warning and LINE customer chat (`aj-line-oa-bot` 5c161de, `delivery-app` ae721b5, `ajconsole` 93f148a)

- **Why:** delivery near-arrival used a 50 m fresh-GPS threshold that a polling cycle could miss. The completed-trip fallback could then send an “arrived” card after handover without checking a recently verified balance transfer; the card could repeat the Booking balance. A LINE push card alone also does not create a customer-origin chat in LINE OA Manager.
- **Delivery App backend:** delivery near-arrival now uses 500 m with a fresh position and existing post-pickup/origin guard; return-pickup stays at 50 m. The nearby, completed and corrected arrival paths suppress the reminder when staff marked no balance, confirmed ledger amounts cover the Booking charges, or a confirmed transfer after driver pickup covers the recorded delivery balance. A stale ledger total alone cannot imply full payment. The return driver-at-pickup card repeats the handover warning below the Rental ID in TH/EN. The paid booking confirmation card offers a TH/EN LINE message button for the customer to open an inbound shop chat. No Booking Log, Customers or Inventory write or new endpoint.
- **Bot:** the greeting gate recognizes that payment message in TH/EN and keeps it out of the chatbot. Beam/slip payment webhooks already notify the shop through the configured external alert channels, and the Delivery App already owns the paid booking confirmation card. Production `/healthz` currently reports `adminLineNotificationsConfigured: false`, so the Bot does not send a private LINE Admin alert; Discord and Telegram are configured. The customer must tap the message action or send a text to make their chat appear in OA Manager; a server push cannot silently create it.
- **Website:** payment success shows the same TH/EN LINE chat action after payment confirmation for linked LINE customers. The link opens the OA with the payment message prepared, and the page offers its text to copy. English remains optional and WhatsApp stays available. The page no longer implies that a payment push creates a replyable customer chat.
- **Verification and release:** Delivery backend TypeScript and dispatch 353/353, chat-shop 36/36, delivery-card 68/68, flex-ledger 24/24, confirmation totals 38/38, paid-booking LINE, balance-done 12/12; Bot full `npm test` 631/631; website suite 331/331. Bot `/healthz` reports 5c161de and Delivery `/api/version` reports ae721b5. The live `https://ajgamerental.com/payment-success.html?v=93f148a` is byte-for-byte identical to the tested payment-success.html from 93f148a; the unversioned URL now includes the new action too. No real trip, production payment, customer LINE push or customer-origin LINE message was made for testing.

## 2026-10-12 — Codex: delivery balance, driver note and staff route; LINE chat limitation (`delivery-app` 4f08399, 3c0d85a, 402e66d)

- Delivery App: the delivery card now caps a stale payment-ledger balance at Booking's “ยอดโอนก่อนส่ง” (e.g. ฿3,288 ledger vs ฿3,088 Booking after ฿200 reservation), while later verified payments can lower it. This prevents the card charging a reservation twice; the customer's map/card layout is otherwise unchanged.
- Staff-only map: while the driver is going to pickup, both delivery and return jobs show the route, distance and estimated arrival time. The app map can expand to full screen, follow the driver and close back to the trip panel. Driver name and plate remain visible. When Google Routes is unavailable the line/distance are labelled an estimate.
- Driver note before placing a trip follows the selected remaining-balance method: bank is the base amount; credit adds 3.50%; E-Wallet adds 2.95%. The duplicated English suffixes on the specified Thai Delivery App controls are removed.
- LINE chat visibility: the website already attempts a LIFF `sendMessages` text automatically after linking and checks for an inbound webhook before claiming the shop can see it. LINE's official API permits this only when the LIFF app was opened from that chat with `chat_message.write` permission. A LIFF redirect from the external booking site cannot send on the customer's behalf; the system cannot guarantee that a never-messaged OA chat appears without a user action. No permission bypass or false “delivered to shop” state was added.
- Verification: Delivery backend/frontend TypeScript, balance-cap 5 cases, dispatch 346 cases, delivery-card 68 cases, auto-dispatch, flex-ledger 24 cases. Android preview APK build 20261013 succeeded: https://expo.dev/artifacts/eas/yV2ld4Z8Wjz5uU0EWbQjfJNogkWy3yW2k-mM-M7yQf8.apk (HTTP 200). No live customer message, real driver trip, production payment or installation on a physical phone was tested. The backend minimum app version was not raised.

## 2026-10-12 — Claude Code: add-friend pop-ups: no booking pop-up on the home page, close button, one Admin switch, faster (ajconsole)

- **Owner reported:**
  1. The add-friend pop-up took very long to appear on the home page.
  2. The pop-up seen in LINE's browser on the home page was the booking one ("เพิ่มเพื่อนเพื่อรับข้อมูลการเช่า"). They asked for a close button on it, the sentence "ร้านจะส่งข้อมูลการเช่าให้ทาง LINE" removed, and for no pop-up to appear anywhere once it is switched off in Admin. TH/EN.
  3. They also asked whether the pop-up is annoying.
- **Cause:**
  - Inside LINE, `verifyCurrentLineSession` confirms the remembered LINE sign-in on every page load and calls `saveVerifiedLineConnection`. That opened the booking gate over the home page after LIFF init plus a Bot call, so it looked slow.
  - The real invitation was skipped inside LINE, and elsewhere waited 2.5 s plus the setting fetch plus up to 8 s for the returning check.
- **Built:**
  - **Gate:**
    - opens only when booking is on the customer step (`!beforeRentActive && step === 2`), checked after the first await;
    - has an × button; closing does not count as added, so the step-2 button is still required;
    - the sentence is removed in both languages.
  - **Switch:** `lineFriendPopupsAllowed()` makes the Admin switch govern both pop-ups. The setting is fetched once per visit with a 5 s timeout; unreadable means no pop-up. The Admin hint was reworded. The step-2 button stays.
  - **Invitation:**
    - the setting is requested at boot; the pop-up shows at 2 s and waits at most 3 s for the returning check;
    - it now also shows in LINE's browser;
    - only on the page before booking (`beforeRentActive`).
- **Verification:**
  - `node --test` 330/330.
  - Browser:
    - signed in to LINE on the home page (TH/EN): no gate, invitation at about 2.3 s;
    - switch off, or setting unreadable: no gate after connecting, no invitation, step button kept;
    - × closes the gate and Next still asks for the tap;
    - earlier suites still pass (gate → name box, returning exemptions, once a day, after the announcement).

## 2026-10-11 — Claude Code: "มีคำขอเช่าต่อหลายรายการ" dead end fixed (Delivery App `e14016e`)

- **Owner reported:**
  - Booking "Pro2 กัญจเจศ 4–11/10": tapping "เช่าต่อ" on the return-day card showed "มีคำขอเช่าต่อหลายรายการ — please contact the shop".
  - They asked whether it affects other customers, and to stop it happening.
- **Cause:**
  - `GET /c/extension` refuses when `openExtensionRequestsForBooking` returns more than one.
  - "Open" includes `pending_payment` and `expired`, even after the 24 h window, until the customer cancels. That rule came in with `6ded092` on 2026-10-08.
  - Before that commit nothing stopped duplicate requests. Any booking with two or more such lapsed rows was stuck, and other customers were affected the same way.
  - The production sheet was not readable from here, so the exact rows for this booking were not seen. The code path allows no other way to reach the state.
- **Built:**
  - `services/extensionStaleRequests.closeLapsedExtensionRequests(bookingId)` runs before the page renders and before a request is created.
  - It marks `failed` ("closed automatically: payment window passed without payment") any request that is `expired`, or `pending_payment` past `expiresAt`, and has no `transactionId`. This happens under the settlement lock.
  - Card and e-wallet requests are checked with `checkExtensionBeamStatus` first; paid or unknown are left open.
  - Settlement refuses such requests anyway, and a late Beam payment on a failed one already alerts the shop, so no money changes.
  - If more than one is still open, `alertShopMultipleExtensions` sends a shop alert with each request (at most every 6 h per booking).
- **Verification:**
  - New `test:extension-stale`, 3 scenarios:
    - a legacy bank pair is closed and a new request is possible;
    - paid or transacted requests are kept and alert the shop once;
    - Beam paid or unknown is kept, confirmed unpaid is closed.
  - The other extension suites pass: queue 11, editing, pricing 60, deposit 15, pending; flex-ledger 24; tsc passes.

## 2026-10-11 — Claude Code: no add-friend prompts for Thai returning customers (ajconsole)

- **Owner asked:**
  - A customer who has rented before (used the returning-customer discount, or has a LINE ID with rental history) must never see the home-page add-friend pop-up or the step-2 add-friend button. A LINE connection alone does not count, since that customer may never have rented.
  - English keeps the button for everyone, with LINE or WhatsApp to choose.
  - Booking must never be held up.
- **Built:**
  - `knownReturningCustomer()` is true when `state.calc.retVerified` holds, or when the device flag `aj_returning_customer_v1` is set.
    - The flag is set by `saveLocal` whenever `retVerified` holds, which covers phone or Rental ID verification and the LINE check.
    - It is also set when the LINE returning check (`/api/customers/returning-eligibility`, rental history) answers eligible.
  - `lineFriendExempt()` is Thai only and applies to:
    - the step-2 button;
    - the `need("lineFriendBtn")` check;
    - the gate pop-up;
    - the site pop-up.
  - After a LINE connection, the gate waits for the returning check, re-run with the new LINE ID. Each wait is capped at 8 s and then the gate opens, so the flow is never stuck. If the check answers eligible later, an open gate closes.
  - The site pop-up waits for the page-load returning check (capped) before deciding.
  - `loadLineSdk`: a script tag that had failed to load made every later call wait forever. It now retries with a fresh tag.
- **Verification:**
  - `node --test` 329/329.
  - Browser with a LIFF stub:
    - new TH or EN customer: gate, button and Next blocked until tapped;
    - returning TH (answer in 0.3 s or 3 s): no gate, no button, Next not blocked by add friend;
    - returning EN: gate and button as before;
    - home pop-up: new TH shown, returning TH hidden, returning EN shown.
  - Earlier suites still pass: gate → name box, step button, promo once a day and after the announcement.
- **Limit:** a returning customer on a new device, without a LINE account the site can recognise and before verifying as returning, is treated as new until the check proves otherwise.

## 2026-10-11 — Claude Code: faster Admin Passkey sign-in; LINE add-friend pop-up shows reliably (Bot `c6fa289`, ajconsole)

- **Owner reported:**
  1. Admin Passkey login is very slow before the phone asks to sign in.
  2. With the add-friend pop-up switched on, it did not appear on the home page (TH/EN).
- **Causes:**
  1. Before returning a challenge, `listAdminPasskeys` ran `ensureSheetHeaderByTitle` (spreadsheets.get plus a header write) and then a read. Verify did the same and awaited a full clear-and-rewrite before answering. On top of that, the challenge was only requested after the tap.
  2. The pop-up was skipped whenever `state.adminToken` was set (the owner was signed in to Admin in the same visit), or once add friend had ever been tapped in booking. It also gave up after 90 s if the announcement was still open, and it is once a day per device.
- **Built:**
  - **Bot (passkeys):**
    - the header is checked once per process;
    - the passkey list is cached for 60 s and replaced by every save;
    - verify issues the session first and saves the counter in the background.
  - **Website (passkeys):**
    - `AJAdminPasskey.prepare()` fetches the options when the login window opens, on index, game_index, ajgameid and switch (regenerated);
    - a challenge is used once and refetched after 4 min;
    - the script URL now carries `?v=20261011-1`.
  - **Pop-up:**
    - it no longer looks at the admin token or earlier taps;
    - it waits while the announcement, the gate, Admin or another dialog is open, for up to 10 min;
    - once a day via `lineFriendPromoSeenToday`;
    - the Admin save message explains once-a-day and points to Preview.
- **Verification:**
  - ajconsole `node --test` 327/327; Bot `npm test` 627/627.
  - Browser, TH and EN: with the announcement open the pop-up waits, then shows after OK, even when add friend was tapped before.

## 2026-10-11 — Claude Code: LINE add-friend step in booking + daily add-friend pop-up (ajconsole)

- **Owner asked:**
  - After the customer connects LINE in booking step 2 (TH; EN when LINE is chosen), require one tap on an add-friend button (https://lin.ee/9CIG3uzq) under the connect button, with a note to come back to finish.
  - On return from connecting, show a pop-up "เพิ่มเพื่อนเพื่อรับข้อมูลการเช่า": one green button, no cancel. Tapping it counts, closes the pop-up and moves to the name box.
  - Block "next" until the tap.
  - Add a site pop-up inviting visitors to add friend for news and promotions: LINE logo, Close and Add friend, at most once a day, switchable in Admin, TH/EN.
  - English keeps LINE and WhatsApp, both optional.
- **Why it helps:** LINE delivers Messaging API pushes only to users who have added the OA, and the OA chat list has no thread for someone who has never added or written. The step makes both happen before payment.
- **Built (index.html):**
  - Step 2:
    - `lineFriendStepHtml` under the connect row whenever `bookingLineConnection()`.
    - `demoStep2Problems` adds `need("lineFriendBtn", lineFriendClicked(), …)`.
    - The tap is stored per LINE userId in `aj_line_friend_clicked_v1`.
  - Gate pop-up `#lineFriendGate` opens from `saveVerifiedLineConnection` when not yet tapped. Its only control is the add-friend link; tapping marks, closes, re-renders and focuses `#demoCustomerName`.
  - Promo pop-up `#lineFriendPromo`:
    - shown 2.5 s after load, at most once per Bangkok day (`aj_line_friend_promo_day_v1`);
    - skipped inside LINE, on the return from LINE connect, in embeds, once add friend was ever tapped, and while the announcement, gate or Admin is open;
    - setting stored in site-content key `line-friend-popup` `{enabled}`, on by default; Admin → ประกาศหน้าเว็บ has a toggle and preview.
  - English with WhatsApp (no LINE connection) has no add-friend requirement.
- **Also fixed:** the earlier quote-page change (`be2c2e8`) broke one `quick-quote-page` test assertion; it was updated, with a new test for the non-blocking load.
- **Verification:**
  - `node --test tests/*.test.mjs` 326/326, including the new `line-friend.test.mjs`.
  - Browser at 390 px, TH and EN:
    - return from LINE opens the gate;
    - tapping closes it, focuses the name box and opens lin.ee;
    - Next before tapping shows "กรุณากดปุ่มเพิ่มเพื่อน LINE ก่อน…";
    - the step button marks it done;
    - the promo shows once, not again after reload, and not when switched off.
- **Limit:** a tap is not proof of friendship; LINE gives the website no such signal.

## 2026-10-11 — Claude Code: bag-code box redesign, sharp full-screen padlock photo (Delivery App `28142c8`)

- **Owner asked:**
  - The bag-code box is too cramped; space out the lines.
  - "กดที่รูปเพื่อขยาย" is too easy to miss, so make it stand out.
  - Make the photo bigger.
  - The enlarged photo opened small; show it full size and sharp. TH/EN.
- **Built:**
  - With a photo, `padlockRowsFlex` lays out vertically:
    1. model/colour and the code;
    2. the photo at full width, 4:5;
    3. a red pill button "🔍 กดที่รูปเพื่อขยาย" / "🔍 Tap the photo to enlarge";
    4. the steps at size md with md spacing.
    - The photo and the button both open `/c/padlock/:code/:photoId/view?lang=`, a dark full-screen page with the image at `width:100%` and pinch zoom allowed.
  - That page's image is `?full=1`, which now reads the Drive original first (`readReturnProofImage(..., full=true)`) before falling back to a 2000 px preview. The preview regex also handles the `sz=w…` form.
  - The app uploads at 1600 px, quality 0.8; the backend accepts up to 16 MB of base64.
- **Verification:**
  - `test:delivery-card` 68/68 (includes the viewer page TH/EN), `test:return-day-card` 36/36, `test:lalamove-dispatch` 336/336, `test:flex-ledger` 24/24; both tsc pass.
  - The viewer page and an HTML mock of the box were checked at 390 px.
  - Real LINE rendering is not verified.
- **Note:** a photo uploaded before this change was shrunk to 900 px on the web. For the sharpest result, upload it again from Inventory → 🔐 แม่กุญแจ.

## 2026-10-11 — Claude Code: customer cards name the edited contact (Delivery App `63b8177`)

- **Owner reported:** staff changed the recipient's name and number in the trip panel ("คุณว่าน · 0653549950 (แก้ไขแล้ว)"), but the customer's cards still showed the booking's name and number ("ดลญา · 0969687826"). Fix both legs (on a return, the sender at the origin), TH/EN.
- **Cause:** `customerEnd` in `dispatch/flex.ts`, the arrival card input and the trip/track `recipient` all read `job.customer`. `job.contacts`, which `confirmTrip` stores only when an end is edited, went to Lalamove alone.
- **Built:**
  - `customerContactOf(job)` returns `contacts.to` on a delivery and `contacts.from` on a return, falling back field by field to the booking.
  - It is used in `customerEnd`, which covers every card with the ส่งถึง/จุดรับเครื่อง box; in the arrival card (`buildPaymentCard`); and in the `recipient` of the trip and track states.
  - The greeting still uses the booking customer.
- **Verification:**
  - `test:lalamove-dispatch` 336/336: edited delivery TH/EN, driver card, edited return sender, greeting unchanged, unedited unchanged.
  - `test:delivery-card` 67/67, `test:flex-ledger` 24/24; tsc passes.

## 2026-10-11 — Claude Code: padlock photo opens full size when tapped (Delivery App `c63b57e`)

- **Owner asked:**
  - The padlock photo on the cards should open larger when tapped.
  - Add "กดที่รูปเพื่อขยาย" under it, TH/EN, on every card that has the photo.
- **Built:**
  - In `padlockRowsFlex`, the photo is a box with a `uri` action to `/c/padlock/:code/:photoId?full=1`. That route serves Google's preview at s1600, cached separately from the s640 card image.
  - A caption under the photo reads "กดที่รูปเพื่อขยาย" / "Tap the photo to enlarge".
  - It covers every card that uses `padlockRowsFlex`: driver found, arrived, the delivery card and the return-day card.
- **Verification:**
  - `test:delivery-card` 67/67, `test:return-day-card` 36/36, `test:lalamove-dispatch` 331/331, `test:flex-ledger` 24/24; tsc passes.
  - How it renders in real LINE has not been checked from here.

## 2026-10-11 — Claude Code: staff map follows the driver, place-based driver notes, delivery auto-close, quote page loading, padlock photos (Delivery App `123ee9f` `9da407e`, ajconsole `be2c2e8`)

- **Owner asked:**
  1. The staff live map was zoomed out; zoom to where the driver is, as the customer page does.
  2. In the Lalamove note, write "ต้นทางแจ้ง:" instead of "ลูกค้าแจ้ง:".
  3. Deliveries only: when the trip shows delivered, close the queue task automatically with the real fare from Lalamove. Returns stay manual.
  4. The ajgamerental.com calculator stuck on "กำลังโหลดรายการเครื่อง".
  5. Padlock photos by code on the bag-code cards, managed from Inventory (top right), with a per-lock tick that adds the three unlock steps, TH/EN.
- **Built:**
  - **(1)** The staff map fits the driver, where they are heading (the pickup before PICKED_UP, the drop-off after) and the route, on every update. It stops following once staff pan or zoom; "📍 ตามคนขับ" resumes.
  - **(2)** "ต้นทางแจ้ง:" on a return. On a delivery the customer is the drop-off, so "ปลายทางแจ้ง:" is used instead; "ต้นทาง" there would mean the shop. Old "ลูกค้าแจ้ง:" text in staff notes is still de-duplicated.
  - **(3)** `services/taskDoneService.finishTask` is extracted from `PUT /api/bookings/:row/done`.
    - `refreshJob` calls it when a delivery becomes COMPLETED, with `job.fare` (the order's `priceBreakdown.total`, including the priority fee).
    - A cost staff already filed wins.
    - It is skipped when the task is already done (`autoFinished='already'`) or when the row now holds another booking (`'row_moved'`).
    - The notice reads "(อัตโนมัติ · Lalamove ส่งสำเร็จ)".
  - **(4)** Cause: `quote/index.html` waited on the gist catalogue and Bot `/api/pricing-policy` together with no timeout, so a Render cold start or slow sheet hung it for good (reproduced in a browser). Fix:
    - the list shows from the catalogue at once and prices are applied when they arrive;
    - both requests time out and the catalogue retries twice;
    - a localStorage cache gives instant return visits;
    - `QUOTE_PAGE_VERSION` is 20261011-1.
  - **(5)** Padlock photos:
    - Padlock Registry gains columns E–H.
    - `POST`/`DELETE /api/padlocks/:code/photo` store the photo through ProofService, folder "Booking PADLOCKS - รูปแม่กุญแจ".
    - `/c/padlock/:code/:photoId` is a public image proxy; the file id must match, and an expired Drive preview is re-read from the folder.
    - `padlockRowsFlex` shows the photo beside the code on every bag-code card. Delivery cards also print the steps for ticked locks.
    - In the app, Inventory header "🔐 แม่กุญแจ" opens `PadlockManagerModal`. `utils/photoPicker` is shared with the queue.
- **Verification:**
  - DA `test:lalamove-dispatch` 331/331, `test:delivery-card` 64/64, `test:return-day-card` 36/36, `test:flex-ledger` 24/24; tsc and `build:web` pass.
  - Browser checks:
    - the staff map zooms on the driver and 🏠;
    - the quote page shows devices within 1 s with pricing hung, and updates prices when they arrive late;
    - the padlock manager: add code, upload photo, tick steps.
- **Not verifiable here:** the deployed Drive upload path for padlock photos (Apps Script or service account) and how LINE renders the photo in a real card. Check after deploy by adding one photo and sending a delivery card to the LINE test recipient.

## 2026-10-11 — Claude Code: return live map follows the staff tick (Delivery App `48eec5f`, corrects `addcbf6`)

- **Owner clarified:**
  - The tick that lets a customer see the return live map must stay, as before.
  - They only wanted to confirm that without the tick, normal cards give the customer no way in.
- **Answer:** yes. No return LINE card links the trip page or the tracking page; those links only reach a customer if staff send them.
- **Built:**
  - Restored the `customerPageTrackLink` switch; the modal label is now "ให้ลูกค้าเห็นแผนที่สดและลิงก์ติดตาม".
  - The switch now gates the map too, via `returnLiveShown`:
    - **Unticked:** `publicTripState` strips the driver's position and route, `trackUrl` is empty, `publicTrackState` returns null, and `map.png` 404s.
    - **Ticked:** live map and tracking link.
    - **Unticked again:** both stop at once.
  - The client draws a return map only when the server sends a position.
  - The staff map is always on.
- **Verification:**
  - `test:lalamove-dispatch` 324/324 (unticked, tick, untick, staff map) and `test:flex-ledger` 24/24.
  - Both tsc and `build:web` pass.
  - Browser check of the return trip page in TH and EN: unticked has no map; ticked shows the map and the link.

## 2026-10-11 — Claude Code: return trips: live map for the shop only (Delivery App `addcbf6`)

- **Owner confirmed:** a customer must never see a return driver's realtime pin or map, through any card or link. Only the shop sees it, in the Delivery App.
- **Gap found:**
  - `f39d7ee` had turned on the map for returns on the customer trip page.
  - The older staff switch could also show the return tracking link, and `/c/track` served returns.
- **Built:**
  - `publicTripState` strips the driver's lat/lng, route and `driverHidden` for returns, and `trackUrl` is delivery only.
  - `publicTrackState` returns null for returns, and `/c/trip/:token/map.png` 404s.
  - The trip page and the saved image draw no map for returns. Return wording no longer mentions a map.
  - `customerPageTrackLink`, `setCustomerPageTrackLink` and the modal switch are removed. `POST customer-page` just returns the links, so older apps still work.
  - The staff map (`/c/staff-map`) is unchanged.
- **Left as is (cards unchanged):** the "ได้คนขับรับคืนแล้ว" LINE card still carries:
  - a static map snapshot taken when the driver is assigned (cached per driver);
  - a Google Maps directions button from that position to the pickup.
  - Neither is live.
- **Verification:**
  - `test:lalamove-dispatch` 320/320, with new checks for no position, no link, no track page, and the staff map still showing the driver. `test:flex-ledger` 24/24.
  - Both tsc pass; `build:web` passes.
  - Browser check of the return trip page in TH and EN, fed a state that still carried coordinates: no map and no link.

## 2026-10-11 — Claude Code: live map in the staff trip panel; trip page shows arrival time and map (Delivery App `f39d7ee`)

- **Owner asked:**
  1. Staff trip panel (call and track views): remove every "/ English" after the Thai text.
  2. Customer trip page `/c/trip`: show "อีกประมาณ … · ถึงราว …" and the realtime pin and map, as the track page does; hide the long URL and keep only Copy and Open; return trips too. Customers get the same cards as before.
  3. Staff trip panel: a realtime map under the destination box for delivery and return, visible only in the Delivery App.
- **Built:**
  - **Panel:** `LalamoveDispatchModal` text is Thai only.
  - **Staff map:** `DispatchLiveMap` (native WebView, web iframe), 280 px, under the destination. The data path is:
    - `GET /api/dispatch/jobs/:jobId/staff-map` (staff login) → `staffMapUrl`;
    - `/c/staff-map/<token>`, where `aj-staffmap:` is an HMAC with a 12 h expiry;
    - `/state` → `staffMapState`: shop, customer, driver, route, ETA.
    - The page shows 🏪 shop, 🏠 customer, 🛵 driver, the route and a Thai info box, refreshed every 15 s.
    - `mapScript` gained `origin()`, used by the staff page only; a test checks customer pages never call it.
  - **Trip page:**
    - ETA uses `etaText` (TH/EN) even without a driver position.
    - The map shows from `on_the_way`, for returns too; the driver stays hidden until picked up and away from the shop.
    - `#trackUrl` text is removed; the Copy and Open buttons stay.
  - LINE cards are unchanged.
- **Verification:**
  - DA `test:lalamove-dispatch` 320/320, `test:flex-ledger` 24/24.
  - Backend and frontend tsc pass; `build:web` passes.
  - Screenshots at 390 px: the trip page (ETA, map, buttons only), the staff map page, and the panel with the map under the destination.
  - The panel screenshot caught "…เหมือนเดิม's cards stay the same." left over from the English strip; fixed before the commit.
- **Release:** staff web and customer pages on deploy. The in-app map on phones needs the next APK, which is still blocked on EXPO_TOKEN and Firebase.

## 2026-10-11 — Claude Code: complete driver notes, alerts for every trip event, Lalamove money alerts, lost padlock ฿1,500 (Delivery App `fa66bf2`, Bot `efc3c89`)

- **Owner asked:**
  1. The customer's delivery note (delivery) and "ลูกค้าแจ้ง" (return) were not reaching the Lalamove note. Add them above the transfer and foreign notes, never replacing them.
  2. Return-day card padlock box: add "สูญหาย: ฿1,500" with an emoji, and use ฿ instead of บาท.
  3. Rental Terms and contract PDF: add "หรือสูญหาย" after destroying the padlock and after damaged fitted equipment, TH/EN.
  4. A delivery (บรรยง) failed because the Lalamove wallet was short. They want a popup on the queue and a phone notification, plus a warning below ฿200 before it runs out.
  5. No notifications arrive for called, driver found, cancelled, changed, picked up or delivered, on iPhone, Android or the web app.
- **Causes:**
  - (1) `defaultDriverNote` never read the return note (it lives in `modifyNote` as "DD/MM HH:MM ลูกค้าแจ้ง (รับคืน): …"). "ไม่ใส่โน้ต" was ticked by default, and auto plans default to `noNote`, so even the delivery note and transfer were dropped.
  - (5) Only 4 alert kinds existed. Phones need APK 20261010, which is not yet built: the old app neither registers push nor reads the feed. Web needs web push switched on (iPhone: Home Screen PWA).
- **Built:**
  - **Notes:** `customerDriverNotes`, `systemDriverNotes` and `composeDriverNote` are applied in `confirmTrip`, so manual, auto and older apps all get the same note. The order is: staff note, customer notes, transfer, foreign. Duplicates of an old pre-filled default are skipped. Prepare returns `systemNotes`, which the card shows as "ส่งให้คนขับเสมอ".
  - **Alerts:** `staffAlertsDue` returns a list. New kinds: `order_placed`, `order_failed`, `picked_up`, `completed`, the shop's own cancel and change-driver, and `wallet_low`/`wallet_empty`. `POST /api/staff-alerts/test`; Profile → "Driver alerts" card with per-device status and a test button. The queue shows a popup for wallet and failure kinds.
  - **Wallet:** the Bot maps a refusal for lack of money to `lalamove_insufficient_balance`. The Bot `/webhook/lalamove` is auto-registered at start-up via `PATCH /v3/webhook`; this replaces any other webhook URL on the Lalamove account, and `LALAMOVE_WEBHOOK_AUTO_REGISTER=false` disables it. `WALLET_BALANCE_CHANGED` below ฿200 goes to DA `POST /api/integrations/aj-rental/staff-alert` (version gate allow-listed), at most every 3 hours while low. The setup answer carries `wallet`, and the card shows the balance.
  - **Terms:** Bot Rental Terms 2026-10-11, effective 2026-10-11 11:30 Bangkok. 2026-10-09-2 is kept for signed contracts. The PDF uses the same text.
  - **Card:** "❓ สูญหาย: ฿1,500" and ฿ amounts.
- **Unverified:** the Lalamove wallet webhook payload and refusal code could not be confirmed (developers.lalamove.com is unreachable here), so both are parsed defensively. Check the Bot log line "Lalamove wallet balance" after the first top-up or order.
- **Verification:** DA `test:lalamove-dispatch` 312/312, `test:return-day-card` 36/36, other suites pass except the two that need credentials; tsc and web build OK; card checked at 390 px. Bot 622/622 at first run; new wallet tests 5/5.
- **Release:** backend and web on deploy. Phone push still needs APK 20261010 with Firebase. If the shop published Rental Terms from the admin panel with a version ≥ 2026-10-11, that version wins.

## 2026-10-10 — Claude Code: auto-dispatch did not call after an earlier manual order (Delivery App)

- **Owner reported:** a return (ภูมิ, PS5-9, 18:00) was called by hand and cancelled, then set to auto-call at 17:45. Nothing was called.
- **Cause:** `autoDispatchTick` skipped any job whose latest order was placed today ("even one cancelled later"). It set `lastSuccessKey` silently, with no `lastError` and no alert.
- **Fix:**
  - `plan.armedAt` is stamped on every save with auto on.
  - A today order blocks the call only if it was created after `max(armedAt || enabledAt, global.enabledAt)`, meaning staff took it over.
  - Any skip writes a reason to `lastError`, which the queue card shows. A take-over also sends `sendShopAlert`.
  - Old plans fall back to `enabledAt`.
- **Verification:** `test:auto-dispatch` with both cases added; `test:lalamove-dispatch` 301/301.
- **Release:** backend only.

## 2026-10-10 — Claude Code: AJ sign-off and logo at the foot of the customer pages (Delivery App)

- **Owner asked:** under the tracking page, "AJ Delivery System Powered By AJ Game Rental" with the shop logo, a little larger than the text, in TH and EN, and where the logo should go.
- **Built:**
  - Recommended and built: logo on the left, two lines on the right, centred as a pair.
  - On `/c/track` and `/c/trip` under the update line, via `poweredFooter`/`poweredLines` in `routes/customerTrack.ts`.
  - The logo is `public/aj-logo.jpg`, cut from the owner's image to 192 px.
  - TH: "ระบบจัดส่ง AJ Delivery System / ให้บริการโดย AJ Game Rental". EN: "AJ Delivery System / Powered By AJ Game Rental".
  - The saved trip picture footer matches.
- **Verification:** `test:lalamove-dispatch` 301/301; footers screenshotted (track TH, trip EN, saved picture EN).
- **Release:** backend only; live on deploy.

## 2026-10-10 — Claude Code: driver alerts on the shop phones; Grab as a second company beside Lalamove (Delivery App `bd89c84`, Bot `c9d896c`)

- **Owner asked:**
  - A phone notification when a driver is assigned or cancels.
  - Prepare Grab as an alternative to Lalamove, switchable at any time, working and notifying customers exactly the same way.
- **Alerts built:**
  - **When:** `refreshJob` raises `staffAlertDue` alerts: driver assigned, new driver, driver cancelled (back to finding one), or trip cancelled/expired by the company.
  - **No repeats:** each fires once per trip and driver (`job.staffAlerts`). Staff's own cancel or switch raises no alert.
  - **Delivery:** `services/staffAlertService.ts` sends each alert three ways:
    - Expo push to phones registered at sign-in (sheet tab "Staff Push Devices"; `DeviceNotRegistered` tokens are dropped);
    - `WebPushService.broadcast` to the staff web's existing web-push subscriptions;
    - an in-memory feed `GET /api/staff-alerts?since=`. The app (`src/services/staffAlerts.ts`) reads it every 20 s while open and shows alerts itself when it has no push token; on the web it uses `Notification` unless web push is active.
  - Logout unregisters the token.
  - **Push with the app closed needs Firebase.** `frontend/app.config.js` adds `googleServicesFile` only when `google-services.json` exists or the EAS file env `GOOGLE_SERVICES_JSON` is set; the file is gitignored. The owner must:
    - create a Firebase Android app for `com.ajgame.deliveryapp`;
    - set the EAS file env;
    - upload the FCM V1 service-account key (`eas credentials`);
    - build APK 20261010.

    Optional: `EXPO_ACCESS_TOKEN` on Render if Expo enhanced push security is turned on.
- **Grab built:**
  - **Bot:** `services/grab-express.js` uses GrabExpress Delivery API v1:
    - OAuth `grab_express.partner_deliveries`; staging until `GRAB_SANDBOX=false`; off until `GRAB_CLIENT_ID`/`GRAB_CLIENT_SECRET` are set.
    - Routes `/api/integrations/delivery-app/grab/{setup,quote,order,status,proofs,cancel}` mirror the Lalamove shapes.
    - A Grab price is held in the Bot under a `grabq_` id, and statuses are mapped onto Lalamove's. Priority fee and change driver return `not_supported_by_provider`.
    - Written from the documented v1 shape and a third-party OpenAPI profile, because developer.grab.com is unreachable from this session. Verify field names on staging first.
  - **Delivery App:**
    - `job.provider` (absent = Lalamove); `botClient` routes by provider.
    - `prepareTrip` returns `providers[]` with configured/sandbox/features.
    - Switching uses `confirmTrip({ replacesJobId })`:
      - only before pickup;
      - cancels the old order first, under its lock; if that fails, nothing changes;
      - copies `sent.confirmed`, so there is no second confirmation;
      - sends "driver changing" only if a driver had been announced;
      - if the new order fails, the old trip's cancel card goes out;
      - a retry after a lost reply does not cancel or announce again.
    - `publicTrackState` and `publicTripState` follow `switchedTo`, so links already sent keep working.
    - Customer flex footer, return-handover text, waiting-time button (Lalamove only) and the trip page's "masked plate" line name the provider.
    - Auto-dispatch config has `provider`.
    - Staff UI:
      - company chips on the call form;
      - "🔁 เปลี่ยนไปเรียก …" on the trip panel;
      - tip and change driver hidden for Grab;
      - queue labels name the company.
- **Verification:**
  - DA `test:lalamove-dispatch` 299/299 (31 new: Grab flow, switch, failed cancel, failed new order, lost-reply retry, alerts and their de-duplication, push fan-out). All other DA suites pass except `header-guard`/`bind-rental-code`, which need Google credentials this environment lacks.
  - Backend and frontend `tsc`; `npm run build:web` OK.
  - Bot 621/621 (8 new).
  - Dispatch card checked on the exported web at 390 px (Grab chosen, switch banner, Grab trip panel, Grab not set up). Web alert fallback checked in Chromium.
- **Release:**
  - Bot and DA backend deploy on push, in either order: Grab shows "not set up" until the Bot has credentials.
  - The new staff UI and phone push need APK 20261010. It is not built: there is no `EXPO_TOKEN` here, and `api.expo.dev` is blocked.
  - The staff web gets the UI on deploy.
  - Keep `MIN_ANDROID_VERSION_CODE` at 20260913 until phones run 20261010.
- **Seen, not changed:** `webPushService.ts` keeps a fallback VAPID private key in source (pre-existing). Set `WEB_PUSH_VAPID_PUBLIC_KEY`/`WEB_PUSH_VAPID_PRIVATE_KEY` on Render and remove the fallback in a separate change.

## 2026-10-10 — Claude Code: one-tap "message the shop" on LINE cards; APK 20261010 still waits for Expo (Delivery App `255de9f`, Bot `ae8380b`)

- **Owner asked:**
  - A customer booked on the website, linked LINE, paid and got every card, yet the shop could not see the chat in LINE OA Manager until staff phoned and asked them to write. Make a message come from the customer's chat so the shop sees it, in TH and EN.
  - Build the APK, and update the changelog and the min version.
- **Why:**
  - OA Manager lists a chat only after the customer writes. Pushed cards never count.
  - The website's existing `liff.sendMessages` handoff works only when LIFF is opened from inside the OA chat. The current flow connects LINE from the browser (LIFF context `external`), so nothing is sent.
  - The shop cannot write as the customer. A LINE `message` action is the only thing that does.
- **Built:**
  - Delivery App `services/chatShopButton.ts` adds "💬 รับทราบ · ทักแชทร้าน" / "💬 Got it · message the shop" to three cards: booking confirmation, identity received, and LINE linked.
  - Tapping it sends, from the customer's account, "👋 รับทราบข้อมูลการจองแล้ว\nรหัสการเช่า AJ-…" (or the identity/linked text, or the English equivalent). All existing buttons stay, in the same order.
  - Bot `services/chat-shop-message.js` plus the greeting gate:
    - those exact texts never go to Dialogflow, even days after the card;
    - the day is marked, so the customer's next messages stay with staff;
    - a customer's own "👋 …" still goes to the chatbot.
  - Phrases must stay identical in both repos; each file names the other.
- **Verification:** new DA `test:chat-shop` 34/34; every DA suite passes except `header-guard` and `bind-rental-code`, which need Google credentials that this environment lacks; DA `tsc`; Bot 613/613 (2 new gate tests). The LINE validate API is unreachable from here, so the Flex JSON was not validated by LINE. Labels are ≤40 characters and texts ≤300.
- **APK:** not built. This session has no `EXPO_TOKEN`, and the network policy blocks `api.expo.dev`.
  - Build 20261010 is ready: `versionCode` and `APP_VERSION_CODE` are both 20261010.
  - The CHANGELOG build section now lists the staff customer-page section and the release order.
  - `MIN_ANDROID_VERSION_CODE` stays at 20260913 on purpose. Raising it before an APK exists would lock every shop phone out (426). Once the APK link exists: set `LATEST_APK_URL`, install on the shop phones, then raise it to 20261010.
- **Release:** DA backend and Bot deploy on push. The chat button needs no app update.

## 2026-10-10 — Claude Code: "เซฟรูปขนส่ง" on the customer trip page (Delivery App `4f49c9f`)

- **Owner asked:**
  - Confirmed: the trip page is reached from the staff "ติดตามงาน" panel, and the return LINE cards are unchanged (no track button added). Everything else stays as it was.
  - New: a save-image button, because iPhone cannot take a long screenshot. Two choices:
    - full details;
    - a summary with only what the customer needs: no tracking link, no copy-account button.
  - Both in TH and EN.
- **Built:**
  - The button "📷 เซฟรูปขนส่ง / Save trip image" sits under the status card and opens a sheet: "รูปรายละเอียดเต็ม / Full details" or "รูปรายละเอียดย่อ / Summary".
  - The page draws the picture itself on a canvas, at 2× and 390 px wide; there is no DOM screenshot. Thai lines break with `Intl.Segmenter`; times, links and amounts never split.
  - Full includes the track card plus copy/open, copy-account and pay buttons. The summary leaves all of those out but keeps the status, ETA, map, driver, bag code, amount and bank account.
  - Saving: iPhone uses the share sheet ("บันทึกรูปภาพ"), with long-press as a fallback; other browsers download the file. File name: `<rentalId>.png` or `<rentalId>-summary.png`.
  - New same-origin routes, so the canvas can be exported (`services/dispatch/tripImages.ts`):
    - `GET /c/trip/:token/map.png`: Google Static Maps, which needs `GOOGLE_MAPS_API_KEY`; without the key the picture has no map. It marks the customer's point, plus the driver and route when shown, never the shop. Cached 2 minutes.
    - `GET /c/trip/:token/driver-photo`: https png/jpeg/webp only, ≤3 MB, cached 10 minutes.
- **Verification:**
  - `test:lalamove-dispatch` 268/268 (9 new checks); flex-ledger, auto-dispatch, delivery-card and dispatch-hold suites pass; backend and frontend `tsc` clean.
  - All 8 pictures generated in headless Chromium (delivery and return × TH/EN × full/summary) and checked by eye.
- **Release:** backend only. Live on the next Render deploy, with no APK needed.

## 2026-10-10 — Claude Code: customer trip page (Delivery App `23065a5`)

- **Owner asked:** a customer version of the staff "ติดตามงาน" panel. Staff open it and copy it from that panel; LINE buttons are unchanged. TH/EN.
  - **Delivery:** destination only; the driver photo and pin after pickup and beyond the threshold; ETA and distance; a tracking link to copy and open; the amount by chosen channel; the bag code.
  - **Return:** pickup point only; the driver photo, minutes and distance at once; the shop tracking link hidden unless staff show it, and staff can open it.
  - The owner chose the shop's own tracking link, not Lalamove's, for both.
- **Built:**
  - `/c/trip/<token>`: a separate signing prefix `aj-trip:`, so a forwarded `/c/track` link can't open it. It is served from `routes/customerTrack.ts`, with the map code shared with the tracking page.
  - `publicTripState`:
    - track state plus `driverCard`;
    - `trackUrl` (delivery always; return only when `customerPageTrackLink`);
    - `locks`;
    - `payment` via the new `resolveDeliveryPayment` export (bank: no fee), cached 5 minutes.
  - `/c/track` now handles return legs: on the way to the customer, then no position after pickup. Return route `returnRoute` is refreshed every 2 minutes while ON_GOING.
  - Staff:
    - `GET/POST /api/dispatch/jobs/:jobId/customer-page`;
    - a "หน้าสำหรับลูกค้า / Customer page" section: Open, Copy link; on returns, a "show tracking link" switch and a staff open link.
- **Verification:** `test:lalamove-dispatch` 259/259 (12 new trip-page checks); flex-ledger 23/23; backend and frontend `tsc` clean. Page rendered at 390 px TH/EN in 4 states: delivery bank on the way, delivery credit preparing, return on the way, return collected with the link shown. Copy and open, and the staff section with copy and the switch, checked in Expo web.
- **Release:** backend on push. The staff button needs APK build 20261010; the staff web has it after deploy.

## 2026-10-10 — Claude Code: later identity verification that works, Verify-later dialog, back from payment, photo reading, Thai cards for Thai names

- **Owner asked:**
  1. Thai names always get Thai cards.
  2. What "Read details from photo" is, since tapping it did nothing.
  3. Step 3 "Verify later" jumped back to step 2 and ticked "prefer not to verify". It should ask Yes/No; Yes goes to the summary, No unticks.
  4. Back from Beam left "Opening the payment page…" on screen. It should say payment was not completed, with pay later / try again.
  5. "Verify to lower the deposit": Send did nothing with no reason given, and closing lost the photos, ID number and expiry. Must be reliable; image size must not be a problem. All in TH/EN.
- **Causes found:**
  - **(5)**
    - The pop-up re-sent the booking with the 24-hour LINE connection token, plus the Bot's in-memory booking context, which is lost on every deploy. When either had gone, sending was blocked with "connect LINE".
    - Every message went to a toast at `bottom:24px`, under the phone browser's bottom bar, so nothing appeared to happen.
    - Closing restored the whole pre-open snapshot, so the entered photos and ID were lost.
  - **(2)** It is an optional on-device reader (Tesseract) for the document number and expiry. The first use downloads about 10 MB but was allowed 10 seconds. Its status was shown far below the button, and a late result never replaced typed text.
  - **(3)** Ticking set `noContract`, and the no-verification flow has no step 3.
- **Bot `7547bf8`:**
  - `POST /api/identity-upgrade/link` exchanges the page's view token for the signed upgrade token, plus CORS for `/api/identity-upgrade` from the booking site.
  - Console Pending rewrites keep server-owned fields (contract, identity photos and document, `identityUpgradedAt`) from the existing row when the browser doesn't send them.
- **Website:**
  - The verify pop-up submits to `/api/identity-upgrade/:token`; no LINE token or context is needed. It falls back to the old path only for a rental with no view token on this device.
  - It asks for identity only: photos, number, expiry, consent, signature. The step-2 card and its location pop-up were removed; details are edited from the order page.
  - The answer, or what is missing, appears in a red box above Send and on the fields.
  - Closing keeps the photos, number, expiry and consent.
  - Toast raised above the browser bar (safe-area + 96 px).
  - Verify-later Yes/No dialog → `confirmDemoOrder`.
  - Back from Beam: a `sessionStorage` marker, plus `pageshow` / reload, opens "การชำระเงินไม่สำเร็จ / Payment not completed" with "ชำระเงินทีหลัง / Pay later" and "ลองชำระเงินอีกครั้ง / Try paying again". The success and failed pages clear the marker.
  - Photo reader: renamed "อ่านเลขและวันหมดอายุจากรูป (ไม่บังคับ)" / "Fill number and expiry from the photo (optional)"; progress shown under its button; 120 s; a tap replaces the boxes.
- **Delivery App `7ef2855`:** a Thai-letter name is always sent Thai (`resolveLanguage` / `languageForBooking`). The Bot's own cards follow the booking page, whose name field is Thai-only on TH and English-only on EN, so they already match.
- **Verification:**
  - Bot 611/611; website 321/321 (4 new); DA `test:booking-language` 18/18, `test:lalamove-dispatch` 245/245, flex-ledger 23/23.
  - Playwright TH/EN with mocks:
    - photo reader progress, then fill;
    - Verify-later No/Yes;
    - verify pop-up with an expired LINE connection: close/reopen keeps entries; missing consent/signature shown; success lowers the deposit to the normal one;
    - server refusals (expiry, 503) shown above Send;
    - a 4032×3024 photo; the old-path fallback;
    - back from a fake Beam page → dialog → retry → back → pay later;
    - plain reload shows no dialog;
    - step-2 "prefer not to verify" still reaches the order page;
    - normal TH deposit and EN credit payments still open Beam.
- **Known, not changed:** paying from the website order page in Thai still needs a live LINE connection (24 h). After that, the customer is asked to connect LINE again. The pay-later link and the payment page don't need it.

## 2026-10-10 — Claude Code: foreign customer numbers on Lalamove, 3.8 km at Sinthorn, payment cards checked

- **Owner asked:**
  1. The customer's end carries the customer's name (the return origin was jj). A + number is not given to Lalamove, and the driver gets a note instead.
  2. The tracking page waits until 3.8 km from the Sinthorn village origin (155 ซอย 31 หมู่บ้านสินธร… / 13°47'09.5"N 100°38'15.4"E), deliveries only; elsewhere 2 km.
  3. Check the payment content of the dispatch cards and show real TH/EN examples.
- **Bot `1bd40f8`:**
  - `dispatchContacts`: the customer end uses the customer's name.
  - `isForeignPhone` is `+`/`00` other than `+66`. That end gets the shop number. This also applies to a foreign number typed on the card.
- **Delivery App `3070742`:**
  - `withForeignContactNote` appends `FOREIGN_CONTACT_NOTE[leg]` (the owner's wording) to the remarks, after the balance note. It is sent even with "no note", not duplicated, cut to fit 1,000 characters, skipped when a Thai number is typed on the card, and used by auto-dispatch.
  - Card: shows a 🌏 TH/EN hint, the note that will be added, and the confirm dialog's actual number.
  - `hideNearOriginMeters`: 3,800 m at the Sinthorn address or within 100 m of the pin, otherwise 2,000 m. Used by the tracking page and its route refresh.
- **Payment cards (checked, no change):**
  - Bank: bag code + balance + account + copy button.
  - Credit card: balance + 3.50% fee + total + pay button.
  - E-Wallet: 2.95%.
  - Fees round up, e.g. ฿3,291 → ฿3,407 / ฿3,389.
  - The driver-assigned and arrival cards were rendered TH (บรรยง) and EN (Thomas).
- **Language:** a Latin-only name always gets English. A Thai-script name gets Thai unless the web booking was made in English or, with no booking row, the stored preference is English. Reported to the owner; not changed.
- **Verification:** Bot 609/609; DA `tsc` (backend and frontend) clean; `test:lalamove-dispatch` 245/245; `test:auto-dispatch`; `test:flex-ledger` 23/23; `test:delivery-card` 58/58; `test:booking-language` 15/15; Expo web harness checked for return/delivery foreign and Thai.
- **Release:** the APK is still build 20261010 (not built; needs `EXPO_TOKEN`). Staff web and backend deploy on push.

## 2026-10-10 — Claude Code: edit origin/destination name and phone on the Lalamove dispatch card

- **Owner asked:** on the dispatch card, for both delivery and return trips, be able to change the origin and destination contact name and phone. It should start from the system default, in Thai and English.
- **Bot `d90f1dc`:**
  - `/api/integrations/delivery-app/lalamove/order` accepts optional `sender` (origin) and `recipient` (destination) `{name, phone}`.
  - `dispatchContacts` keeps the defaults for anything blank: delivery is jj · 0816244715 → the customer; return is jj on the customer's number → jj · 0816244715.
  - A bad phone is still refused (`phone_required`).
- **Delivery App `366316e`:**
  - Card: each end shows 👤 name · 📞 phone with "แก้ไขชื่อ-เบอร์ / Edit name & phone". It reads "แก้ไขสำหรับงานนี้ / Changed for this trip" once edited, and "ใช้ค่าเริ่มต้น / Use default" resets it.
  - Phone check: a phone Lalamove would refuse shows a TH/EN warning and blocks confirm. The backend refuses it too (`invalid_contact_phone`), before any order.
  - Confirm dialog: lists both contacts.
  - Auto-dispatch: saves the contacts (`fromContact`/`toContact`) and uses them.
  - Trip panel: shows a changed contact.
  - Backend: `prepare` returns the default `contacts`. Only changed ends are sent to the Bot and stored on the job.
- **Verification:**
  - Bot 608/608.
  - DA: `tsc` (backend and frontend) clean; `test:lalamove-dispatch` 229/229; `test:auto-dispatch`; `test:flex-ledger` 23/23; `test:delivery-card` 58/58; `test:dispatch-hold` 27/27; `test:my-rental-link` 141/141.
  - Expo web harness at 320/390 px: defaults; edit; bad-phone block; confirm payload and dialog; reset; typed-back-to-default counts as default; auto-save payload.
  - A label that overflowed at 390 px was shortened before the push.
- **Release:**
  - Render deploys the Bot, DA backend and staff web on push. The Bot was pushed first.
  - The APK needs build 20261010 (needs `EXPO_TOKEN`).
  - `APP_VERSION_CODE` had stayed at 20261008 in APK 20261009, so that APK reports 20261008. Do not raise `MIN_ANDROID_VERSION_CODE` to 20261009; wait until 20261010 is installed.
- **Logged** in `delivery-app/SHARED-WORKSPACE.md` §4 and `CHANGELOG.md`.

## 2026-10-09 — Claude Code: full audit of booking, identity, payment and Lalamove dispatch (TH/EN)

- **Owner asked:**
  - a detailed check of every Delivery App system and every Lalamove trip, both delivery and return;
  - the website from booking through identity, later identity verification by email or link, and every payment channel;
  - that the website, Bot and Delivery App link to each other correctly, in Thai and English;
  - errors and suggestions reported.
- **How it was checked:**
  - all test suites;
  - a contract check of every cross-system call (paths, HMAC header, DA version-gate allowlist, response shapes);
  - Playwright walkthroughs of the website in TH/EN: verify now / verify later; deposit, full bank, credit, e-wallet, Wise; the payment-success page; the Bot's `/verify-identity/:token` page. External services were mocked;
  - a code review of the dispatch poller, staff actions and customer cards for delivery and return.
- **Bugs found and fixed:**
  1. **Website, English Wise payment** always ended in "Unable to open the payment page": Wise has no Beam link. It now shows the transfer details (amount, Rental ID as reference, account, name, email, "No SWIFT code is needed", WhatsApp/LINE buttons) in TH/EN.
  2. **Website, Beam checkout description** was blank for the Thai reservation and for full bank payment ("  - AJ-…"). These now read "ค่าจองคิว" / "Reservation by Card, E-Wallet or Thai QR scan" and "ชำระเต็มจำนวนด้วยการสแกน QR" / "Full payment by Thai QR scan".
  3. **Bot, Console Pending duplicate rows:** concurrent upserts for one Rental ID could both append. They are now serialised per Rental ID (Bot `e543b9a`).
  4. **Delivery App, Lalamove jobs:**
     - the poller, the staff refresh and staff actions (payment method, cancel, tip, change driver, proofs) could work on one job at once, sending duplicate customer cards (proven: 3 "picked up" cards) or saving a stale copy over a staff change;
     - every job change now goes through a per-job lock and re-reads the job (DA `9e09934`).
  5. **Delivery App test** `test:my-rental-link` failed when run after 20:00 Bangkok. The test is now time-independent (test only).
- **Verified OK:**
  - every Bot↔DA↔website endpoint and the allowlist;
  - booking steps 1–3 TH/EN, including the LINE requirement for Thai and the WhatsApp option for English;
  - Thai ID checksum, identity drafts, verify later (deposit raised, pay-later email queued);
  - all payment amounts and fees (reservation 200/1,000, credit +3.5%, e-wallet +2.95%, Wise weekdays EN only);
  - the payment-success page TH/EN; the later-verification page TH/EN;
  - Lalamove delivery and return cards, proofs, driver change, cancel and the tracking page;
  - the DA kept awake by Bot pings.
- **Verification:** website 317/317; Bot 607/607; DA `tsc` clean, `test:lalamove-dispatch` 221/221, `test:flex-ledger` 23/23, `test:my-rental-link` 141/141, `test:delivery-card` 58/58, `test:dispatch-hold` 27/27, `test:auto-dispatch` ok.
- **Not tested live:** real LINE pushes, Beam payments, Lalamove orders, Google Maps (no keys here; the proxy blocks them).
- **Suggestions:**
  - remove the unused `refundBlock` in the Bot's `public/verify-identity/index.html`;
  - after the later-verification upload, say "ส่งแล้ว รอร้านตรวจ" / "Sent — the shop will review" rather than "verified";
  - give the APK build an `EXPO_TOKEN`;
  - make sure the Google browser key's referrers include `delivery-app-backend-68pm.onrender.com`.

## 2026-10-09 — Claude Code: payment on Lalamove driver cards, no stale driver photo, route on the tracking page

- **Owner asked:**
  1. no "รูปคนขับจัดส่งของคุณ" card when it would arrive more than 3 minutes after the driver card;
  2. bag codes, balance and payment channel inside the "ได้คนขับจัดส่งแล้ว" and "ได้คนขับจัดส่งใหม่แล้ว" cards;
  3. the driver's route with distance and time on the tracking page, like Lalamove's.
- **Delivery App `a4dbd68`** (backend only; no new APK needed). It builds on the dispatch work already on `main` from the owner's other sessions (`fd58d45` and earlier):
  - **Photo card:** sent only within 3 minutes of the driver card (`sent.driverIntroAt`). A later photo is marked handled and not sent. This applies to a new driver too.
  - **Driver cards:** when a channel was chosen at dispatch, or later confirmed in the queue, the delivery driver card carries the shop's delivery-card section: bag codes, balance, and either the bank account with copy button or the pay button. This applies once per driver per channel (`sent.driverPaymentKey`). The pickup card is then the plain "on the way" card. A channel chosen afterwards still gets its separate payment card, as before. With no channel chosen, there is no payment section. Thai and English.
  - **Tracking page:**
    - Draws Google's road route from the driver to the customer as an orange line, with the stretch already driven trimmed off.
    - Shows the distance left in the ETA line, in a chip on the map ("🛵 18 นาที · 6.3 กม." / "18 min away · 6.3 km") and in the details.
    - The route is refreshed every 2 minutes, and shown only once the driver is more than 2 km from the shop.
    - A destination that is only coordinates reads "ตำแหน่งที่ปักหมุดไว้" / "Your pinned location".
- **Verification:**
  - `test:lalamove-dispatch` 219/219 (new checks: photo window, payment on assigned and new-driver cards in TH/EN, plain pickup card, route and distance only when the driver is shown); `test:flex-ledger` 23/23; `test:auto-dispatch`; `test:delivery-card` 58/58.
  - Backend and frontend `tsc` clean (frontend after `npm ci` for packages another session added).
  - Page rendered at 390 px in TH/EN, both with Leaflet and with a stubbed Google Maps.
- **Logged** in `delivery-app/SHARED-WORKSPACE.md` §4 and `CHANGELOG.md`.
- **Owner action:** none beyond the Render deploy, which started on push. The route uses the Routes API key already used for ETAs.

## 2026-10-09 — Codex: checkout quote and manual Booking identity request

- Website checkout: switching verification on the confirmed order now keeps its Rental ID while preserving the guard against equipment/date changes. Previously saved checkouts with only the old identity-choice signature are repaired on revisit, so the affected customer can continue with the same code. A malformed delivery quote falls back to paying rental and deposit now with delivery settled later; quote requests time out sooner, and a reply for an old map pin cannot overwrite or save the current quote. The Thai and English checkout follow the same path.
- Delivery App and LINE Bot: a shop-created Booking can send a bilingual identity card. The deployed backend reserves and stores a Rental ID through `bookingRepo`; the Bot seeds its normal signed identity and agreement form with the shop's existing deposit. The customer enters a legal name, ID/passport number and expiry, uploads document and selfie, signs, and confirms. This uses the existing contract and identity callbacks. Staff can tap Send while a status check is unavailable.
- Verification: website 315/315 tests; Bot 605/605 tests including manual contract-schema checks; Delivery backend/frontend TypeScript, flex-ledger 23/23, Expo web export, and inline JavaScript syntax passed. A live customer payment or LINE push was not executed by tests.
- Release: website `be3f097` (initial checkout fix `f0008ac`) is live; the production `index.html` matches the tested local file byte for byte. Bot `/healthz` reports `5078540`; Delivery backend `/api/version` reports `2c828f5`. The signed Bot route and staff route both reject unsigned/unauthenticated requests with HTTP 401. This workspace's proxy returned 403 for the separate staff web hostname, so its live page could not be inspected here. The existing app also receives the new backend status for a manual Booking without a Rental ID and can show the Send button; the revised frontend exposes it immediately during a delayed status lookup. No real customer card was sent for testing.

## 2026-10-09 — Codex: deposit-reduction identity photos unlocked

- **Website `ajconsole` `47c3815`:** Fixed the verification modal opened from “Verify your identity to lower the deposit”. A previously saved Verify later flag stayed on and disabled both file and camera controls. The modal now clears that flag while verification is in progress, preserves the prior choice in its snapshot, and restores it on cancel. The upload grid also ignores stale skip state while this modal is active. Camera inputs remain visually hidden but are no longer `display:none`, improving mobile picker compatibility. The existing Thai and English labels remain available.
- **Regression checks:** Added a state-transition test covering open/cancel and the upload controls. Website tests 311/311, inline JavaScript syntax, and Chromium interaction checks at 375px and 1280px in Thai and English passed; both file and camera pickers opened, two images appeared in the modal, cancel restored the old choice, and no page errors occurred. An unrelated existing test still expected Rental Terms `2026-10-08-2`; its assertion now matches the already deployed `2026-10-09-2` fallback.
- **Phase/owner action:** No Bot or Delivery App API changed. GitHub Pages updates on push; the renter can reload the booking page and open verification again. No real identity photos or customer data were uploaded during testing.

## 2026-10-09 — Auto-call lead time, return receipt, POD display, and call confirmation

- Delivery App `a08b222` (backend) / `3b6813f` (staff web) adds 0–180 minutes of call-ahead time under the all-jobs switch, and an optional per-job override in that job's dispatch settings. Zero calls at the queue time. A blank per-job override follows the all-jobs value while it is on, otherwise zero. The backend checks the next day's queue near midnight when an early call crosses the Bangkok date boundary. The original per-job checked choices still survive turning the all-jobs switch off.
- Calling a driver manually now presents a second confirmation naming the fare and whether a customer LINE card will be sent. A completed return now sends one concise TH/EN card confirming AJ received the rental and will process the deposit refund after inspection in queue order. The existing completed-delivery card was confirmed to include destination, recipient, bag lock codes and payment details only from the payment method previously confirmed by staff; no new payment method is invented.
- Bot `6b366ee` and Delivery App on completed jobs: the staff tracking panel displays Lalamove POD thumbnails beside the origin and destination, with a refresh control for photos uploaded later. The Bot reads available HTTPS proof links from order detail and, if needed, read-only POD endpoints; the shop-only Lalamove share link is exposed as an open-job button. That link may open the app if the phone associates Lalamove links, otherwise it opens the browser. API proof fields and app-link behavior have not been verified against a real account/order; missing images are shown as unavailable, never fabricated.
- Verification: backend TypeScript build, 139 dispatch simulations, lead-time scheduler scenarios, frontend TypeScript check and web export, Bot 601 tests. Lalamove and LINE test calls were faked; no paid order or customer push was performed. Live version checks: Bot `/healthz` reports `6b366ee`, Delivery `/api/version` reports `a08b222`. Installed staff phones still require a new native build; this workspace has no `EXPO_TOKEN`.

## 2026-10-09 — Lalamove queue auto-dispatch and customer card refinements

- Delivery App `7e300aa` adds a per-delivery/return auto-call checkbox and an all-jobs switch below the queue date tabs. The all-jobs switch overrides each job without changing its saved checkbox, so turning it off restores the earlier selection. Per-job settings can save either endpoint, vehicle, note, priority and whether to notify the customer; defaults still come from the booking and shop. A server-side scheduler calls Lalamove at the Bangkok queue time, using a persistent Sheet tab, a stable order request ID, retry protection and an alert on failure. The always-on Bot sends a signed wake call every minute so the sleeping Delivery backend checks due jobs without a staff phone open. The switch defaults to off; no live Lalamove call was placed during verification.
- Customer LINE transport Flex cards now keep numeric coordinate values together, use a spaced return-collected message with a separate estimated-minute and arrival-clock line, tell the renter that AJ will confirm receipt, and end with a bilingual Lalamove provider line. The delivery arrival card has the same provider footer. When Lalamove's order response supplies an estimated arrival timestamp, it takes precedence over Google routing; when it does not, Google remains the estimate. The Bot `daaf899` fixes the sender name to `jj` on both legs while retaining the customer's phone for return pickup.
- Verification: backend TypeScript build, frontend TypeScript check and web export, 134 dispatch simulations, 21 auto-dispatch scenarios and 599 Bot tests. Live Lalamove ETA field availability and the actual “Placed by” label need a sandbox order to confirm; no paid order was submitted. Live checks: Delivery `/api/version` reports `7e300aa`, the unsigned scheduler endpoint returns 401, and Bot `/healthz` reports `daaf899`. The staff web export passed locally but this cloud proxy returned 403 for its Render URL. The installed native staff app needs a new build for the new controls.

## 2026-10-09 — Driver assigned cards for delivery and return

- Delivery App now sends a separate customer LINE card as soon as Lalamove assigns a delivery driver. It shows the driver name and plate, estimated minutes, Bangkok arrival time and route distance from the driver to the pickup point. The delivery card contains no driver-to-shop map image, map link, shop address, fare or Lalamove tracking link.
- Both delivery and return initial confirmation cards say that the system is searching for a driver and will send assignment details in the chat. The assigned ETA cards in Thai and English mark times as estimates. The staff tracking panel shows the assignment and ETA notifications for both legs.
- Validation: Delivery App dispatch simulation 127/127, backend TypeScript build, frontend TypeScript check. External LINE/Lalamove calls were faked; no paid vehicle order or live customer card was sent in this verification. Pushed Delivery App `cef0c19` to `main` and confirmed production `/api/version` reports `cef0c19`. The staff panel change needs a new native app build for installed phones.

## 2026-10-08 — Returning-customer deposit requires identity evidence

- Separated returning-customer discount eligibility from proof of identity. The Bot checks signed contract history and a signed Delivery App lookup for a paid or fulfilled booking at a standard ฿2,000/฿3,000/฿4,000 deposit. An old higher-deposit rental alone no longer produces `legacy_verified`; a later standard-deposit rental does. Older signed agreement records still count. Expired Master Agreements still require renewal.
- Website Step 2 now starts a returning renter without proven identity on the higher no-verification deposit, while keeping the 10% returning discount. The renter may switch to verification in Step 2 or on the summary; choosing to verify later keeps the higher deposit. LINE and manual lookup both use this rule in Thai and English. Booking drafts preserve the separate identity-evidence state.
- Delivery App's signed history endpoint reads Booking Log without revealing rows and excludes cancelled, unpaid, and no-contract records from standard-deposit evidence. Its no-contract terms and the Bot's Rental Terms now explain the returning-customer rule in both languages. The Bot's new `2026-10-08-2` terms are used by new contract and Rental Order PDFs; prior version text is retained for historical PDFs.
- Validation: Delivery backend TypeScript build and 9 deposit-history scenarios; 596 Bot tests; 309 website tests; website inline JavaScript syntax; Chromium load at 390px and 1280px in Thai and English without page errors or overflow. Live customer-account history has not been queried from the cloud workspace.
- Pushed to all three `main` branches. Live checks: website serves the new Step 2 rule; Bot `/healthz` reports commit `689a570` and Rental Terms `2026-10-08-2` contain both new clauses; Delivery App backend is healthy and the new signed lookup rejects unsigned calls with 401. Live customer history requires the shop credentials and was not queried.

# Project state

## 2026-11-24 — WhatsApp booking update consent wording

- The English booking page explains that customers must send the prepared WhatsApp message to request updates and can still continue to payment. The message names AJ Game Rental, the rental code, and the update categories. Opening WhatsApp still sets a local contact preference. Confirmed opt-in storage and event routing are pending in Delivery App.

## 2026-10-24 — Wise checkout QR and visible payment link

- English Wise checkout keeps its existing manual-transfer modal, amount, Rental ID reference, Wise Tag, Copy Tag, Pay with Wise, WhatsApp and LINE receipt actions. Added the owner-supplied QR above a visible `https://wise.com/pay/me/somchaih6` link and a Copy Wise link button; Thai fallback copy is present even though Wise remains an English-only payment choice.
- The supplied QR was decoded locally and verified to point to that exact Wise link. `docs/wise-payment-example.html` is a visual example with a fake Rental ID and amount, not a live checkout. No customer payment or message was sent during QA.

## 2026-10-15 — Return driver overdue ETA updates

- Delivery App backend `94a3a49` detects a return trip still `PICKED_UP` after the ETA already shown on the collection card has passed. With fresh driver GPS, it recalculates the route to AJ and automatically pushes a bilingual LINE Flex headed “อัพเดทระยะทางคนขับ” / “Driver distance update”, showing current status, minutes, Bangkok arrival time, route distance, the traffic/weather caveat and AJ's promise to notify upon receipt. It records the next announced ETA and a five-minute cooldown; another missed ETA can produce another update. Completed trips, stale GPS and failed LINE sends are handled without silently marking a card sent.
- The live rental `AJ-20261012-R0011` remained in transit. After deployment, the LINE OA chat showed the update card delivered at 16:23 Bangkok time with about 24 minutes / 11.9 km remaining and arrival around 16:47. This is an estimate, not confirmation that AJ has received the equipment. No separate manual card was sent, avoiding a duplicate. Verification: dispatch simulation 373/373, flex-ledger 24/24, backend TypeScript; no APK/frontend change and no Booking Log/Customers/Inventory write.

## 2026-10-15 — Manual Wise verification in Delivery App Console Pending

- Wise is manual: staff must see the incoming transfer in the actual Wise account, then type the amount actually received, enter its transfer reference and explicitly attest to receipt in the Console Pending card. The amount must equal the latest full rental total. A Wise-specific action appears only for unpaid English-language requests whose customer name is Latin script; the ordinary Confirm route refuses an unpaid Wise request. Unpaid Wise requests remain in Console Pending for seven days rather than the usual twelve hours so a weekend transfer does not vanish before staff can verify it.
- The Delivery App checks its authenticated staff session, live pending row and reused transfer references. The Bot independently checks the latest saved Wise payment choice, English customer name, full amount, email and current payment status. A signed inter-service call records a full Wise payment and creates the Booking, then the normal paid-rental completion emails the customer with a signed agreement PDF when available. A renter using an accepted Master Agreement, or deliberately renting without an identity agreement, receives a clearly labelled Rental Order PDF instead. Missing PDF/email is reported as partial success and requires a manual resend from Booking Log; no email is silently called successful.
- No historical rental was marked paid and no real customer email was sent for this change. Local verification: Bot 646/646 tests and server `/healthz` + `/liff/` 200; Delivery backend/frontend TypeScript passed, web export passed, web booking parse 20/20 and auto-booking-payment tests passed. The existing console-pending reservation script still fails in unrelated card-button expectations and its local test environment lacks a URL value; investigate separately.
- Delivery App Android build `20261015` (`bef622d`) completed at https://expo.dev/artifacts/eas/XPQNypMwdMMOcFV5BWYO4aXeF-8T6jaFyaFSGtxRk9U.apk (HTTP 200). Keep `MIN_ANDROID_VERSION_CODE=20261014` until staff devices have installed the new APK; `LATEST_APK_URL` points at the new build.

## 2026-10-08 — Codex: first extension card and repeat-link verification

- **Delivery App `f8f30d7`:** The original extension request card already carried Edit request in both languages. The first customer LINE push is now awaited before the request page responds, and the staff test-card preview includes the same button.
- **Verification:** The new backend simulation checks the actual first-card push payload in Thai and English, and opens the customer extension route again in both languages before and after changing the request from one day to three. It confirms the same request ID and selected days. Backend TypeScript build passed. No live customer LINE push was made. Existing LINE messages already sent before the edit button was added cannot be changed retrospectively; customers can reopen their My Rental extension link to edit the current request.

## 2026-10-08 — Codex: one unpaid rental extension and editable request

- **Delivery App backend `8d6058b`:** One unresolved extension request per Booking. Repeated taps open the existing request for editing; while payment is being checked or multiple older requests already exist, new requests are blocked. An expired request has a cancellation action before a new request can be made.
- **LINE:** The request Flex card has an Edit request button in Thai and English. Editing days shows the recalculated total and new return date, then sends the complete card headed “แก้ไขคำขอเช่าต่อแล้ว” / “Extension request updated”. Bank transfers keep their reference; Beam card and e-wallet edits rotate the reference and checkout amount. Cancel and settlement share a lock; money on an old checkout never moves the return date automatically and alerts the shop for review.
- **Verification:** Backend TypeScript build, 60 extension pricing checks, pending/deposit checks, and the new duplicate/edit/card/slip/old-checkout simulation passed. Git `origin/main` is `8d6058b`. Production `/api/version` reported `8d6058b`; TH/EN demo extension pages returned HTTP 200. No live payment or customer LINE message was sent by the test.
- **Existing double requests:** The screenshot's already duplicated requests and the 270 THB transfer still require staff to choose the intended request and reconcile the payment; the system cannot infer which return date the customer paid for.

## 2026-10-08 — Codex: all four Lalamove trip stops editable, defaults retained

- **Bot `c3ec881`:** The signed quote accepts an optional `shopPoint` in Thailand. With none, the configured AJ pickup stays the default. The customer point still defaults to the booking. The quote uses the selected shop point as the delivery origin or return destination; the shop contact name and number stay configured.
- **Delivery App `d42a98f`:** Staff can change either end of either leg before calling a driver. Both ends start with their normal default, and an overridden end has a “ใช้ค่าเริ่มต้น” action. Every selection or reset requotes the trip, and confirmation uses the held quote's stops. The same saved-place picker serves all four positions.
- **Verification:** Bot 591/591 tests; Delivery dispatch simulation 95/95, covering default, both overrides, return destination, final order and invalid points; Delivery backend TypeScript build, frontend TypeScript check and Expo web export passed. No live Lalamove order was created. Bot `/healthz` reported `c3ec881` and Delivery backend `/api/version` reported `d42a98f` after the ordered deployment. The separate staff web deployment could not be inspected through this environment's proxy. Native phones still need a new Android/iOS build as described below.

## 2026-10-08 — Codex: editable Lalamove trip point and quote heading

- **Delivery App `f9426ea`:** Staff can change the destination before a delivery trip or the origin before a return trip. The picker reuses the website place search and pin map, supports current location, and lets staff name, save, select and remove places on the current device. Selecting a point requotes Lalamove and clears the old fare; the held quotation carries the chosen point into the confirmed order. Thailand bounds are checked by the backend.
- **Website `bccc914`:** Added `/dispatch-place/` as the bilingual picker used by the app. The quote popup and quote page headings now say `คำนวณค่าเช่า/ค่าส่ง` and `Rental & delivery calculator`. The Delivery quote request's optional `customerPoint` is documented in the handover file.
- **Verification:** Delivery backend TypeScript build, frontend TypeScript check and Expo web export passed; Lalamove dispatch simulation 90/90, including changed delivery/return points and order confirmation; website 309/309. Mobile Chromium exercised search, named save/reselect, current-location bridge, pin-map confirmation, and Thai/English layout. No production Lalamove order was created.
- **Release:** Push the website before the Delivery App so the picker URL exists when the app starts using it. The website picker returned HTTP 200 on the public domain and a live place search selected Siam Paragon; Delivery backend `/api/version` reported `f9426ea`. The web and backend deploy on push. The native location permission and WebView dependency require a new Android APK/iOS build. Build `20261008` is still prepared but not built; this environment has no `EXPO_TOKEN`, so native devices keep the old behavior until a new build is installed. Saved places currently persist per staff device in local app storage.

## 2026-10-08 — Claude Code: Google Maps on the tracking page, shop name "jj", app build 20261008 prepared

- **Tracking page map** (Delivery App `6388398`):
  - It now draws Google Maps with the Bot's browser key (`/api/config` → `googleMapsBrowserKey`), the same key the place-pin map uses, in Thai or English with region TH.
  - If there is no key, the script fails, or Google refuses the key (`gm_authFailure`), it switches to Leaflet/OpenStreetMap.
  - Both paths were checked in a browser: Google stubbed, and a missing key.
- **Shop name on Lalamove orders** (Bot `126b533`): `jj`, phone `0816244715` unchanged. Test added; Bot suite 590/590.
- **App build 20261008:** `versionCode` and `APP_VERSION_CODE` are bumped, and `CHANGELOG.md` has a `## build 20261008` section covering everything since build 20260913. **The APK was not built:** this cloud session's network policy blocks `api.expo.dev`, and there is no `EXPO_TOKEN`. `render.yaml` is unchanged; `LATEST_APK_URL` and `MIN_ANDROID_VERSION_CODE` wait for the real APK link.
- **Deploying:** pushing to `main` deploys both Render services (`autoDeploy: true`). Order and APK steps are now written in `SHARED-WORKSPACE.md`, under "Deploying and releasing".
- **Owner actions:**
  1. In Render, confirm `aj-line-oa-bot` shows Live on `126b533` before `delivery-app-backend` goes Live on `6388398`. Both started on push.
  2. In Google Cloud, add `https://delivery-app-backend-68pm.onrender.com/*` to the HTTP referrers allowed on the browser key (`GOOGLE_MAPS_BROWSER_KEY`). Without it the tracking page quietly uses OpenStreetMap.
  3. Build the APK: `cd delivery-app/frontend && npx eas-cli build -p android --profile preview`. Paste the expo.dev link into the changelog and `LATEST_APK_URL`. Raise `MIN_ANDROID_VERSION_CODE` to `20261008` only after the shop phones have it.

## 2026-10-08 — Claude Code: Lalamove customer tracking page and "it has arrived" card

- **Owner asked** for three changes:
  - our own tracking page for deliveries only;
  - an arrival card instead of silence when a delivery completes, carrying the bag code, the balance and the payment method the shop actually confirmed when it sent the delivery card;
  - a note on every customer ETA that it depends on traffic and the weather.
  Returns keep only the one pickup notice, with no updates, no page and no arrival card.
- **Delivery App `1f9684e`:**
  - **Tracking page** `/c/track/<token>`. The token is HMAC-signed with `AJ_RENTAL_WEBHOOK_SECRET`, prefix `aj-track:`.
    - Leaflet with OpenStreetMap tiles; TH/EN; refreshes every 15 seconds.
    - Shows the customer's point, the driver (name, plate) and the ETA.
    - The driver's dot is hidden until the driver is more than 2 km from the shop, so the start of the trip never gives away the shop. The shop, the fare and Lalamove's link never appear.
    - Linked from the delivery "on the way" and 30 / 15 / 5-minute cards. A return has no page. Links stop working 6 hours after the trip ends.
  - **Arrival card** on Lalamove `COMPLETED` (deliveries only). It is the existing delivery card headed "📦 เครื่องถึงที่อยู่ของคุณแล้ว", plus where it was delivered, the recipient, the phone, bag codes and the balance.
    - The payment part follows the method recorded when the shop pressed "ส่งการ์ดให้ลูกค้าใน LINE" and then "ส่งเลย", and the card really reached the customer:
      - transfer: the account and "คัดลอกเลขบัญชี";
      - card or e-wallet: the "กดชำระเงิน" button.
    - Choosing a chip or backing out of the popup records nothing. With no recorded method, the arrival card has no payment part.
    - Choices are kept on the new Sheet tab `Delivery Card Sent`. Test sends (`to`/`test`) are not recorded.
  - **ETA wording:** "เป็นเวลาโดยประมาณ ขึ้นอยู่กับสภาพการจราจรและสภาพอากาศ" on the delivery and return pickup cards and the near cards, and on the page.
  - **Refactor:** the delivery card's input (padlocks of every booking in the job, balance, rental code) is built in one place, `services/deliveryCardInput.ts`, for both the queue button and the arrival card.
- **Tests:**
  - `test:lalamove-dispatch` 86/86. New checks cover the arrival card by transfer, by credit card and with no method; one arrival card only; none for returns; the page hiding the driver near the shop; the signed token; ETA wording.
  - `test:delivery-card` 58/58; `test:booking-recipient`; `test:dispatch-hold`.
  - Backend and frontend TypeScript clean. Expo web export builds.
  - The tracking page was rendered in TH/EN at 390 px against a local server, with map tiles stubbed. A forged token returns 404.
- **Shared contract:** handover file updated (dispatch section).
- **Owner actions:** deploy the Delivery App backend (the staff app only gains the "✓ เครื่องถึงแล้ว" line in the tracking panel). The deploy order and sandbox advice in the entry below still apply. Map tiles come from OpenStreetMap's public servers, which is fine at AJ's volume; switch to a paid tile provider if traffic grows.

## 2026-10-08 — Claude Code: Lalamove trips called and followed from the Delivery App queue

- **Owner asked** for a button on each คิวจัดส่ง/รับคืน job that calls a Lalamove driver from the booking's own name, phone and location, and then follows the trip, with LINE cards to the customer.
- **Bot `39a9428`: signed Lalamove gateway.**
  - Endpoints: `POST /api/integrations/delivery-app/lalamove/{setup,quote,order,status,cancel,priority-fee,change-driver}`.
  - The Bot keeps the Lalamove credentials and the shop pickup point.
  - Every call is signed with `AJ_RENTAL_WEBHOOK_SECRET` and carries `sentAt` (refused when more than 5 minutes off).
  - `order` requires a `requestId`. The same id within 30 minutes returns the same order, so a retry never pays twice.
  - The delivery leg runs shop → customer; the return leg runs customer → shop.
  - Phones are converted to E.164. The driver note is omitted when blank.
  - Tests: new `test/lalamove-dispatch.test.js`; full suite 589/589.
- **Delivery App `495dbb3`: the button, popup, tracking panel and customer cards.**
  - **Where:** "🛵 เรียกงานขนส่ง Lalamove" on the full card, and a 🛵 icon on the compact row.
  - **The popup opens with:**
    - both ends of the trip;
    - the vehicle the website priced (G29/wheel or 3+ devices → car, otherwise motorcycle), changeable, with an instant re-price;
    - normal or Priority, with the fee editable;
    - a live fare, with a warning when it is above what the customer saw at booking;
    - the driver note.
  - **Driver note:** the renter's own instruction. On a delivery with an amount due before handover, it adds "รบกวนให้ปลายทางโอนยอด X บาท มาที่เลขบัญชีด้านล่างก่อนจัดส่งของให้ปลายทาง" and the KTB account 8690576029 สมชาย เหมศิริ. It is editable, or can be switched off with "ไม่ใส่โน้ต".
  - **Telling the customer:** "ส่งการ์ดแจ้งลูกค้า" is ticked by default when the customer has LINE. When the vehicle changed or the fare rose, a second tick tells the customer why (weather or traffic). The extra amount is optional, and blank means no amount is shown.
  - **After confirming, the same button becomes "📍 ติดตามงาน Lalamove":**
    - status, driver, plate and phone;
    - fare, and which cards were sent;
    - Lalamove's map, for the shop only;
    - add a priority fee while no driver has accepted;
    - change driver, with a reason;
    - cancel, before pickup.
  - **Customer LINE cards (TH/EN).** No fare, no shop address and no tracking link on any of them.
    - Delivery: confirmed (dropoff, recipient, phone); picked up, with an ETA ("ประมาณ 25 นาที (ถึงราว 14:35 น.)"); then 30 / 15 / 5 minutes away, each once and only if the trip started further out. No card on completion.
    - Return: confirmed (pickup point, sender, phone); then one card on pickup saying when the items reach the shop.
  - **Bookkeeping and alerts:** a completed trip's fare pre-fills the ค่าส่ง field when the job is closed with "จบงาน". When Lalamove cancels a trip or finds no driver, the shop is alerted on Telegram/Discord.
  - **Storage:** trips are kept on the new Sheet tab `Lalamove Jobs`, so a restart does not resend cards. A 60-second poller follows active trips.
  - **ETA:** Google Routes API with traffic (`TWO_WHEELER` / `DRIVE`), queried more often as a threshold nears. Without the key or the API, it falls back to a distance estimate.
  - **Tests:** new `npm run test:lalamove-dispatch` (59 checks, fakes for Bot/LINE/Google/Sheet); backend and frontend TypeScript clean; Expo web export builds. Screens were checked at 1300 px and 390 px against a mocked backend.
- **Tracking link answer.** Lalamove's share link always shows both stops; it cannot hide the origin or the destination. It is therefore staff-only. A masked page of our own (driver position plus the customer's own point only) is possible later if the owner wants one.
- **Shared contract.** `AJ-SYSTEM-HANDOVER-FOR-AJ-CHAT.md` is updated with the Bot gateway and the Delivery App `/api/dispatch` routes. For AJ Chat Management, placing, cancelling and tipping spend the Lalamove wallet, so a chat should only read trip status unless the owner agrees otherwise.
- **Owner actions:**
  1. Deploy the Bot first, then the Delivery App backend, then update the staff app.
  2. Test first with a Lalamove **sandbox** key (`pk_test_…`, sandbox base URL) in the Bot's Render env. The popup shows "🧪 Sandbox" while sandbox is on. With the production key, every confirm is a real order paid from the Lalamove wallet.
  3. Enable **Routes API** on the Google Cloud project behind the Delivery App's `GOOGLE_MAPS_API_KEY`, for traffic-aware ETAs. Without it, ETAs are estimates.
  4. The shop contact on Lalamove orders is "AJ Game Rental, 0816244715". Say if it should be another number.
- **Not done in this checkout:** live Lalamove calls (no keys here; the cloud proxy blocks onrender.com) and real LINE pushes. The first live run should be a sandbox order on a test booking whose phone is linked to the owner's LINE test account (`LINE_TEST_USER_ID`), so the cards reach only the owner.

## 2026-10-08 — Claude Code: resynced with Codex's 4–8 Oct work; all suites green

- **Resync.** Fast-forwarded all three repos to `main`, which is where Codex and the owner's account worked from 4 to 8 October:
  - `ajconsole` `99a3331` (+101 commits)
  - `aj-line-oa-bot` `5b1b0c4` (+43)
  - `delivery-app` `ff34a58` (+47)
- Nothing was lost or overwritten. No local changes were pending.
- **Current facts, as Claude Code now works from them:**
  - **Rental Terms** default `2026-10-08`. Built-in history is kept: `09-23`, `09-28`, `10-03`, `10-05`, `10-06`, `10-07`.
  - **No-identity deposits:** ฿5,000 for PS4 / Switch 1 / Xbox Series S / PS Portal; ฿10,000 for other ฿2,000 models; ฿15,000 for ฿4,000 models and PS5 bundles.
  - **Post-booking game changes** close at 20:00 Bangkok by default; the hours are configurable in Admin.
  - **Extension against the deposit:** possible only when the renter and the shop agree (Terms `10-07`), and staff confirm it in the Delivery App.
  - **Dispatch cards** carry no delivery-fee line by default (prepaid delivery).
  - **Individual-rate notice** before the payment choice; company rates are requested on LINE @ajgame.
  - **LINE connect** uses a verified LIFF handoff, and the booking draft returns to the browser.
  - **Booking Step 2** includes the refund account, identity OCR and returning-renter autofill.
  - **Analytics board** has กรอบ− / กรอบ+ and restored drag/resize. Today's AJ Chat Management repo is `aj-cm`.
- **Verification on this checkout:**
  - Bot `npm test` 582/582. The first run failed 1, only because the new `sharp` dependency was not installed here; `npm ci` fixed it.
  - Website 309/309.
  - Delivery App backend and frontend TypeScript clean, and 17 money/booking/extension/card scripts all pass, including confirm-totals 38 with the "no รวมก่อนส่วนลด" check.
- **Housekeeping only:** the "# Project state" heading had ended up mid-file below newer entries. It is moved back to the top. No entry text changed.
- **Not verified from here:** live Render and GitHub Pages deploys, because the cloud proxy blocks onrender.com. The live checks Codex recorded are the latest evidence.

## 2026-10-08 — Codex: rate-notice spacing and resumed-payment amount due

- Owner showed the new individual-rate notice nearly touching the payment summary and that the "ทำรายการชำระเงินต่อ" page lacked the yellow "ยอดที่ต้องชำระ" block. Website commit `0780455` adds 14px space above the notice and uses the Bot's saved `plan.methods[selectedMethod]` to render amount due (pay now / pay on delivery) on the resumed-payment page in Thai and English. The selected method's fee and fee-inclusive total now appear consistently in the summary; changing payment method updates all three values together. No new server-side price calculation or payment write was added.
- Website suite 309/309 passed and inline scripts parsed. GitHub Pages deployment for `527ecc1` completed and a no-cache check of the live page confirmed the spacing and resumed-plan code. A real customer's payment page was not opened or paid for testing; the saved rental plan remains the source of truth.

## 2026-10-08 — Codex: analytics board drag/resize restored

- Owner reported the orange edit outlines appeared but panels could not be moved or shrunk. The Bot board (`public/analytics/board.js`) deliberately made the one-column layout static. When a narrow window expanded, the old resize callback could run before GridStack updated its column count, leaving the two-column board static despite editing being on. Commit `5b1b0c4` observes the actual GridStack column/class transition and re-enables move/resize in the multi-column layout. It also adds `กรอบ− / กรอบ+` buttons for panel dimensions when dragging an edge is awkward; `A− / A+` remain text-size controls. The cache-buster was bumped. Mobile one-column remains a full-width natural-height list, so panel width changes require a wider window; saved desktop layout is not overwritten by mobile reflow.
- Full Bot suite: 582/582 passed, including a regression test that switches an editing board from one to 12 columns. After deployment, a no-cache check confirmed the new `board.js` and cache-buster on Render, and the live analytics app displayed `กรอบ− / กรอบ+` in edit mode. A live drag or frame-size mutation was not performed, to avoid altering the owner's saved arrangement. The app was left out of edit mode.

## 2026-10-08 — Codex: queue reliability, analytics ranges, individual-rate notice and Terms

- Owner requested diagnosis of 34 "API ตรวจคิวล้มเหลว" on 7 Oct. The live analytics dashboard showed 34 events, not unique users: 1 `availability_timeout`, 2 `AggregateError`, 31 lacked detail. On 8 Oct it showed 9 events: 6 timeouts and 3 AggregateErrors. Read-only probes returned HTTP 200 from both Bot availability and direct Apps Script in roughly 3.5–4.9 seconds. Historical root cause beyond the recorded failures cannot be proved without upstream logs.
- Codex changed production `ajconsole/index.html` in commit `2be50e6`: delayed the redundant queue hedge from 2 to 6 seconds, retries only direct Apps Script (maximum three requests instead of four), uses an 18-second deadline, and limits repeated `availability_api_failed` analytics to one report per browser per minute. Fresh availability remains required at final booking. Added an individual-rate notice after payment totals and before the payment choices in the new and resume flows, Thai/English, with `@ajgame` linked to `https://lin.ee/VLB7CBe`. Website suite: 308/308 passed. GitHub Pages deployment for `41eb88e` succeeded; a no-cache HTTP check of the live page confirmed the new source. A real customer booking was not submitted as a test.
- Codex changed `aj-line-oa-bot` in commit `19fb557`: analytics presets Yesterday, Last week (prior Mon–Sun) and Last month, all Bangkok calendar time. New Rental Terms version `2026-10-08` is effective from 11:46 Bangkok time; `2026-10-07` remains immutable for historical acceptances. Current Master Agreement and Rental Order PDFs print the same personal-rate notice near totals and include the full new Terms. Bot suite: 581/581 passed; a rendered Rental Order PDF first page was visually checked. Local server smoke returned HTTP 200 from `/api/rental-terms`, `/analytics/`, and `/liff/`, and the terms API contained the new clauses in both languages. No-cache checks of the live Bot confirmed Terms `2026-10-08` and the new analytics dropdown. A live PDF generated from a customer record was not requested or inspected; any later admin-published Terms version may supersede the built-in default.
- Delivery App application code is unchanged by this request; its `CHANGELOG.md` records the cross-system handoff in commit `a1aac22`. Owner should review wording about company documents with an accountant and monitor availability failure detail after rollout. No company Rate Card was created and no absolute ban on issuing receipts was added.

## 2026-10-08 — Codex: prepaid delivery-card default and staff popup

- Per owner's request, Codex changed `delivery-app` so ordinary dispatch messages and LINE Flex cards do not tell customers to pay delivery a second time. The backend defaults to no delivery-fee line for omitted, `paid` and legacy `default` choices; only an explicit, positive difference shows a line. The staff popup removes the "customer paid the shop" checkbox and the unnecessary fee-status line under its actual backend preview. The exceptional difference checkbox remains.
- Scope: `delivery-app` frontend/backend and `CHANGELOG.md`; no booking prices, payment amounts, Bot contract, or production website code changed. Delivery backend TypeScript build, frontend TypeScript check, Expo web export and 58 delivery-card tests passed. Commit: `e2c9f3f` pushed to `main`. Render is configured to auto-deploy both services; at the last public check on 8 October, the staff web page still served its previous JS bundle, so live rollout was not confirmed. Deploy the backend first, then distribute/reload the staff app; an older bundle may display its obsolete local fee hint although the backend card is safe.
- Updated `docs/SHARED-WORKSPACE.md` and `docs/AJ-SYSTEM-HANDOVER-FOR-AJ-CHAT.md` with the changed API default and deploy order; the 307-test website suite passed after these documentation edits. This direct change to the other agent's repository was requested by the owner; Claude Code should not revert it based on the previous pay-the-driver default.
- Separate *proposal only*: put the individual/company-rate notice immediately after the booking payment totals and before payment choice, plus a concise catalogue heads-up. Suggested Thai copy: "ราคานี้เป็นเรทเช่าในนามบุคคล หากต้องการเอกสารในนามบริษัท เช่น ใบเสร็จ ใบกำกับภาษี หรือเอกสารผู้ให้เช่า โปรดขอเรทบริษัททาง LINE @ajgame ก่อนจอง" (`@ajgame` → `https://lin.ee/VLB7CBe`). The Terms and contract PDF are not changed yet; exact wording and document eligibility need owner and accountant review before a new version is issued. Do not publish an absolute "never issue receipts" rule without that review.

## 2026-10-07 — Full booking draft returns from LINE in a new browser tab

- Returning to the exact original Safari/Chrome tab cannot be selected by LINE or website JavaScript on iOS/Android. The new-tab case now transfers the complete in-progress rental through a private ten-minute Bot handoff, with personal details and bank/Wise account fields excluded from the URL. The LINE return fragment carries a short-lived restore key; the new tab retrieves the draft only after verified LINE completion and clears the key from its address bar.
- The transferred fields cover Step 1 console/dates/bundle/accessories/games, Step 2 contact and delivery details, refund account or deferred choice, identity-skip and Rental Terms acceptance, manual returning-customer verification and both review selections. Document numbers, photos and signatures are not part of this transfer. A failed upload keeps the renter on the original booking page; a failed return fetch displays a bilingual retry without dropping the temporary restore key.
- Bot handoff storage is in memory, bounded to 40 KB per draft and the existing ten-minute session. Store/API tests, Thai/English separated-browser runtime tests, a Chromium fresh-tab return check in both languages, and the full website suite passed. The live Bot accepted a draft upload; the live website served the new code. Native LINE/Safari/Chrome app switching still needs a physical-device smoke test.

## 2026-10-07 — LINE return restores the selected rental in a new tab

- The reported first page was inside LINE, while the successful return opened a fresh Safari tab. Browser storage is isolated between those windows; the return had no selected console or dates and started at Step 1.
- The LINE launch now carries only the console id, device type and start/end dates. LIFF carries that small selection into its verified return URL. A new tab validates and restores the selection, removes it from the URL, saves it locally and resumes Step 2. No customer name, phone, address or identity data goes into this URL. The original browser handoff polling remains in place.
- Runtime tests exercise fresh Thai and English browser contexts and LIFF state decoding; the full website suite passes. The native iOS/Android tab choice is outside website control and still needs a real-device smoke test after deployment.

## 2026-10-07 — LINE first tap and booking channel copy

- Step 2 now separates the Chrome/Safari return note from the LINE fallback link with space and a neutral gray panel in Thai and English.
- LINE handoff preparation starts when the renter enters the booking flow. The button shows preparation until an id is ready; if tapped before the request finishes, that same tap continues to LINE as soon as the id arrives. The old “tap again” toast is gone.
- Removed the extra email/phone and WhatsApp selection messages from the channel card, including the English phone/email sentence. The linked LINE badge remains.
- Inline JavaScript syntax and the 302-test website suite passed. Native LINE app and browser switching still require a physical-device smoke test; website tests cannot control the OS browser choice.

## 2026-10-07 — Automatic browser return after LINE connection restored

- Per owner request, a successful LINE connection now opens the verified booking URL in the phone's external browser automatically again. The browser-to-LINE handoff remains: the original tab still polls with its private key, while the return URL carries the signed LINE proof for the browser opened by the OS. No manual return button appears on the success screen. A failed external open automatically navigates the current view; a later revisit to LINE does not trigger another redirect.
- Step 2 adds a Thai/English note under the LINE action that automatic return is supported for Chrome and Safari only. The pending message now says the booking will reopen automatically.
- Chromium simulations in both languages verified external open with a signed proof, no return button, and the visible support note. Browser choice and restoration of the exact tab are controlled by iOS/Android, so physical Chrome/Safari app switching still needs device verification.

## 2026-10-07 — Fast return from LINE to the original booking browser

- A LIFF page cannot activate the exact Oppo Browser, Chrome or Safari tab that opened LINE. Closing LIFF returns control to LINE on some devices, while opening a web URL can select the wrong default browser, so the verified handoff remains in the original tab.
- The LINE success screen now gives platform-specific, bilingual system Back guidance: the top-left ‹ Chrome/‹ Safari link on iOS and the phone's Back gesture/button on Android. It confirms that the original booking tab updates automatically and no second LINE connection is needed.
- Simulated iOS and Android LIFF completions showed the correct guidance without opening another browser; inline syntax and the website suite were checked. Exact native app switching cannot be guaranteed or tested in desktop emulation.

## 2026-10-07 — LINE connection returns to the browser that started booking

- The booking page now starts a private, ten-minute LINE handoff session before opening LINE. The LIFF URL carries its id; only the original browser retains the poll key. On successful LINE verification, LINE stores the signed proof in the handoff and tells the renter to return to the original tab. The original tab polls and updates its own LINE badge and booking draft automatically, including after app switching or a reload. It no longer relies on LINE opening an external URL in the device's default browser.
- The website prevents launching LINE without a ready session, refreshes expired sessions, and explains retry in Thai and English. The Bot keeps a completed handoff result until expiry so a lost mobile poll response can be retried with the original poll key.
- Verification: the live Bot start endpoint accepted the site origin; simulated original-browser sessions in Thai and English received the LINE result without URL navigation; simulated LIFF completion opened no external browser. The booking draft remained in the original browser. Browser tests used Chromium; actual Oppo Browser and iOS Safari/Chrome app switching need customer-device verification.

## 2026-10-07 — Compact booking problem dialogs and current announcement state

- Short booking error dialogs now use a centered, content-height card on phones and desktops. They retain the problem-specific action and add a bilingual Close button beside the header X.
- The website waits for the Bot's current announcement setting instead of showing a previously enabled notice from browser storage. A disabled Admin setting cannot flash an old announcement while the API is loading; an enabled notice still appears.
- Checked the live announcement API returned `enabled: false`, Chromium mobile Thai/desktop English compact dialog geometry and stale-disabled notice, enabled notice in both languages, inline syntax and the website suite.

## 2026-10-07 — Shorter delivery location form copy

- Removed the explanatory paragraph under the Google Maps search/pin controls and the paragraph under the optional delivery note in Step 2, in Thai and English. The location input, current-location button, map pin button and note remain.
- Updated the place-search source check for the remaining pin button. Inline script syntax, website tests and Chromium page loads were checked.

## 2026-10-07 — Shop can apply an extension against the refundable deposit

- Delivery App Booking Log → เช่าต่อ now shows an action when the remaining deposit covers the extension and the booking return date still matches the request. It previews the fee, deposit before and after, and new return date; staff must confirm the renter agreed. The backend serializes simultaneous deposit and payment settlement for the same request. A partial deposit settlement remains visible for retry without a second deduction. The Booking refund balance and return date are updated together through the existing extension service; the customer receives its Thai/English LINE confirmation when reachable.
- Bot Rental Terms 2026-10-07 say AJ may deduct extension rent from a sufficient remaining deposit when renter and shop agree. The 2026-10-05 and 2026-10-06 versions retain their previous prohibition for historical contracts.
- Verification: Delivery backend and frontend TypeScript checks, extension deposit arithmetic, pending/action retry and concurrent-tap test, queue test, and Bot Rental Terms tests. Live Booking 552 was not altered during testing; staff action remains required.

## 2026-10-07 — Delivery App My rental copy links use the AJ website

- The Booking Log's TH and EN copy buttons now receive `https://ajgamerental.com/my-rental/?t=<signed token>&lang=th|en` from the Delivery App. The open button and Customers screen use the same website entry. Bookings with only a Booking ID are supported too.
- The static `/my-rental/` page validates the token's shape, preserves the selected language, and forwards it to Delivery App's existing signed-token customer page. A missing or malformed token shows a bilingual error and a link back to AJ. No booking or LINE account data is embedded in the website page.
- Tests: Delivery App My rental token/route suite, backend build, website bridge tests in both languages; live website and Delivery App deployment check pending at the time of this entry.

## 2026-10-07 — LINE linking and My rental checks have bounded waits

- Traced the two customer entrances: Rich Menu My rental opens Delivery `/c/my`, while a shop or email bind link opens website `/line-bind/` and then Delivery `/c/my/link` (or `/c/my/bind-from-rental`). The website's separate My rental popup also says “Checking”. The customer screenshot does not identify which form stalled, and no private customer token was replayed.
- Delivery's LIFF SDK load, initialization, profile read, challenge request, binding POST, server token/booking reads, and initial rental-state reads now have deadlines. The token service skips repeat spreadsheet metadata reads after the tab is found. A slow state read retries once, then offers Try again. A slow bind re-enables the button with Thai/English guidance to check My rental before retrying, because the server may have saved the bind despite a delayed response. The admin-issued bind link automatically binds after LINE identifies the account; it no longer requires an extra button tap. Bind APIs answer after saving rather than waiting to build every rental card.
- The website bind splash checks that Delivery answers before navigating; after ten seconds it shows a bilingual retry link instead of remaining on its opening message. The website My rental lookup releases its Checking button after twelve seconds and explains the retry in both languages.
- Verification: Delivery TypeScript build, My rental route tests including stalled browser and server requests, website 298/298 tests and inline syntax checks. Chromium with stalled responses confirmed Thai/English Rich Menu retry, Thai/English binding POST recovery, and the website splash timeout. Live customer binding was not replayed.

## 2026-10-06 — Calendar queue check retries after two seconds

- The booking calendar previously waited up to about 30 seconds across two serial availability attempts while showing “กำลังเช็คคิว...”. The Bot availability endpoint took about 3.7 seconds on a cold read and 0.4–0.6 seconds on warm cached reads in a read-only production timing check, so two seconds is an appropriate trigger for a second request, not a safe deadline to decide availability.
- The website now asks the Bot and direct availability source in parallel, starts another pair after two seconds if neither has supplied a valid nonempty snapshot, and exits the loading state within ten seconds. An initial error can start the retry sooner. Both languages show a distinct “checking again” message. Empty or invalid responses cannot win the race. A failed check shows Retry and keeps calendar confirmation disabled; payment still performs its fresh availability and booking-hold check.
- Website tests passed 291/291, including fast success without extra requests, a stalled first round with recovery, all requests stalled, and an empty response from one source. Mobile Chromium checks confirmed a stalled first round recovers without page errors and an all-stalled check shows Retry with confirmation disabled after about ten seconds.

## 2026-10-06 — Verify-later photo submission no longer stalls silently

- The paid `/verify/` link for AJ-20261006-R0017 loaded, but submitting photos could remain on “กำลังส่งรูป…” and end with a generic failure. The later live status check established that the submitted photos were recorded despite that browser error; the upload itself was not replayed with the renter’s private photos.
- The Bot now converts selected photos with Safari-compatible image loading, with a bounded decode and a clear invalid-image message. Thai and English show separate preparing, sending/saving, and completion-check states. A slow POST triggers bounded status polling so a successful write is shown as received even if the POST response times out. Both languages give a specific timeout or in-progress message otherwise.
- The server uploads the two originals and two watermarked copies concurrently, with a 30-second deadline and one retry per file. Booking history and Console Pending writes run concurrently; the paid follow-up returns after one write attempt per source and counts one durable success as received. The GET response exposes an in-progress flag to the page while that rental is being uploaded. History writes and the pending-row read have deadlines so one stalled upstream cannot keep the request open forever.
- Tests cover the four concurrent uploads, Safari-style photo conversion without `createImageBitmap`, Thai/English submission and recovery when POST times out after the server has accepted the images. The Bot suite passed 570/570 and a local server served `/verify/` with the new bilingual stages. OCR was not changed. Render serves the new page; a read-only check of the original signed link returned `alreadySubmitted: true`, `identityVerificationStatus: submitted_pending_review`, and `uploadInProgress: false` for AJ-20261006-R0017. The renter must not resend; AJ still needs to review the saved photos. The exact time and path of the original successful storage cannot be established without production upload logs.

## 2026-10-06 — Identity verification links recover from stalled reads

- The paid renter's `/verify/` link for AJ-20261006-R0017 returned a valid API response when checked, but its page and the identity booking lookup had no deadline. A stalled Apps Script or Sheets read could therefore leave “กำลังโหลด…” on screen indefinitely.
- The Bot now bounds both booking-source reads at 10 seconds, returns a temporary 503 when the required status cannot be established, and preserves the already-submitted safeguard. The customer page bounds initial reads at 15 seconds, shows a bilingual error and Retry button, and bounds photo submission and its completion check.
- The same loading and retry handling covers `/verify-identity/`, payment-method changes, no-identity Rental Terms acceptance, and the published Rental Terms page. OCR code was not changed.
- Tests cover stalled requests, bilingual retry states, successful verify rendering, and bounded booking reads. A live paid-link GET was read-only; no customer photos or booking data were changed in testing.

## 2026-10-06 — Payment return and confirmation email chat actions

- The payment success button now reads “กลับไปหน้ารายการเช่า / Back to rental list” and opens that rental in the live My rental page with its private view token after payment confirmation.
- Paid confirmation email has a Thai/English LINE button; English paid email also has a WhatsApp button with the rental ID. Plain-text email includes the same links. Unpaid summaries do not show paid chat actions.
- Email LINE link starts at the branded `/line-bind/` page, uses the existing signed My rental credential, and issues the same 24-hour `line_bind` action as Delivery App Admin's ผูก LINE button when clicked. Invalid or cancelled rentals cannot issue an action token. No OCR code was changed.
- Verification: website unified-flow tests and inline JavaScript checks; Bot confirmation/token tests; Delivery backend TypeScript build and My rental route tests. Production linking still needs a real customer click after deployment.

## 2026-10-06 — Returning renter data in Step 2

- Checked and fast-forwarded the other chat's OCR and preview commits before editing. This change leaves OCR files untouched.
- A verified LINE account or manually confirmed returning renter now receives the latest confirmed booking/customer details in Step 2: name, phone, email, last delivery Maps link and place-matched note, plus the refund bank or Wise account when available. Missing fields remain editable. Contact and account summaries have bilingual Edit controls; account numbers are masked in the summary and never saved in browser storage.
- When the renter changes details and advances from Step 2, the Bot accepts a short-lived returning verification token, records the current details in a `Returning Customer Profiles` Sheet, and sends a signed update to the Delivery App Customers record. Delivery App now reads the saved delivery note and shows it on the customer detail screen only for the exact saved location. A failed update stops progression and shows a bilingual retry message.
- Verification: website 284/284 tests, Bot full suite, backend and frontend TypeScript builds, Chromium mobile Thai/English autofill and mocked save request. Live Sheets/Delivery App write needs a deployed end-to-end booking to verify.

## 2026-10-06 — Booking progression and review timing

- Website: The no-verification deposit tier and choice now appear only in Step 2. Step 2 explains that skipping verification needs no ID number or photos. Customer-facing identity labels were aligned in Thai and English; old FAQ wording remains recognized only when migrating saved FAQ entries.
- Website: Step 1 and Step 2 forward actions and Step 3 confirmation now check availability automatically, retry a failed check once, show a blocking progress screen, and show a bilingual reason dialog if the customer cannot continue. Step 3 confirmation is clickable even when details are missing so it can show the specific missing field. Agreement and identity-upload failures also open a reason dialog.
- Delivery App: The noon review-discount reminder reads the booking again immediately before sending. An extension that changed the return date suppresses the old-date card; the new date uses its own reminder ledger. The check compares ISO task dates with Thai-format booking dates correctly.
- Verification: 283/283 website tests after rebasing the separate OCR commit, Chromium mobile Thai/English checks for Step 1 success/failure and Step 3 validation popup, backend TypeScript and cancellation/review tests. OCR code was not changed.

## 2026-10-06 — Identity verification wording and current Rental Terms

- The booking guide and deposit tier heading now state clearly in Thai and English that skipping identity verification raises the security deposit by the displayed rate. FAQ, guide labels, status text and the Bot's no-identity choices use the same language.
- The guide, privacy copy, LIFF agreement and new contract PDFs now say that a verified renter needs a new Master Agreement **and renewed identity verification** after one year or when the Thai ID card or passport expires. Rental Terms `2026-10-06` carries this rule in both languages; the `2026-10-05` text remains available for older agreements and rebuilt PDFs.
- Website suite and browser checks in Thai/English at 375px and 1280px passed. Bot versioned-terms and generated Thai/English Contract and Rental Order PDFs were checked; full Bot suite passed 546/546.

## 2026-10-05 — Four device no-identity deposits reduced to ฿5,000

- PS4, Nintendo Switch 1, XBOX Series S and PS Portal now hold ฿5,000 instead of ฿10,000 when the renter chooses no identity verification. Their verified deposit remains ฿2,000. Other ฿2,000 models remain ฿10,000; ฿4,000 models and PS5 bundles remain ฿15,000.
- The main booking page and quick quote use the same device-specific rule. The Before rent explanation, Step 2 checkbox, identity step, FAQ and rental steps describe the amounts in Thai and English. Summary, payment and booking messages use the calculated amount.
- The Bot applies the same amount when a renter accepts no-contract terms after booking and includes the updated total in its Flex. Delivery App prices a pending request and saved Booking by model or its real Inventory code (PS4 `AJ2`, Switch 1 `NS1`/`NS3`/`NS4`), so Booking totals, refund amount and the Thai/English confirmation card show ฿5,000.
- Verification: 276/276 website tests; Bot no-contract and identity-upgrade tests; Delivery App 41/41 deposit/card checks, 30/30 confirmation totals and 27/27 Console Pending checks, plus backend/frontend TypeScript. Bot full suite had 539/540 passing; the unrelated asset-header source-pattern test remains outdated.

## 2026-10-05 — Book rental action in header menu

- The header menu now starts with a red **จองคิวเช่า / Book a rental** action. It enters the same booking flow and starts the same guide as the primary Before rent button.
- The primary button's badge reads **จองคิวเลย / BOOK NOW** in Thai and English.
- Verified the menu action in Chromium at desktop (1280px) and mobile (375px) widths in both languages; inline JavaScript syntax and 23 related booking tests pass.

## 2026-10-05 — Deposit cannot pay extension rent

- Rental Terms version `2026-10-05` states in Thai and English that the refundable security deposit cannot be used or deducted to pay rental extension fees under any circumstances. Extension rent must be paid separately; the deposit is refunded after equipment return and inspection under the refund terms.
- The shared terms source feeds the public terms page, booking agreement, contract PDF, and Rental Order PDF. Historical `2026-10-03` terms remain available for previously accepted agreements.
- Delivery App no longer offers deposit deduction in its Extension Pending screen. The server rejects the old deduction action, while separate extension payment remains available.
- Verification: versioned terms tests and Thai/English generated PDF text; Delivery App backend and frontend TypeScript checks. Bot full suite: 538/539 pass; the remaining pre-existing asset header source-pattern test is unrelated to this change.


## 2026-10-05 — Embedded identity map pin confirmation

- **Bot only:** The identity-upgrade form now loads its place picker, map page and Leaflet files from the Bot origin. `/assets/pin-map.html` permits embedding under AJ's website while other assets keep Helmet's normal frame policy. No calculator or `ajconsole` application code changed.
- Root cause: the former picker script created an `ajgamerental.com` map frame inside a Bot form iframe, so the Bot could display the map but could not read its pin. Copying the map page alone initially hit Helmet `X-Frame-Options: SAMEORIGIN` because the outer page was AJ's website; the scoped map response rule resolves that second block.
- Browser checks: nested website → Bot form → map frame, TH/EN at desktop and mobile; tapping “Use this spot” closes the map and fills the Google Maps pin URL. The website summary map was separately checked on desktop/mobile and already completes the same action. Bot identity/payment tests 16/16 and syntax checks pass. Browser tests used a mock rental and no customer data.

## 2026-10-05 — WhatsApp contact label

- Contact popup now shows `+66816244715` as the WhatsApp link text in both languages; the destination remains `https://wa.me/message/LEJ5QD3B2D2TN1`. No other WhatsApp link changed.

## 2026-10-05 — Compact Contact popup and in-page identity upgrade

- **Changes for Claude:** `ajconsole/index.html` and `tests/identity-choice-buttons.test.mjs`; Bot `public/verify-identity/index.html`, `src/server.js`, `src/services/payment-resume.js`, `test/identity-upgrade.test.js`. No new secrets or theme implementation.
- Contact popup auto-sizes on desktop/mobile; adds Facebook and WhatsApp links, with a WhatsApp footer icon beside LINE.
- Payment resume opens the signed identity-upgrade form inside a same-page modal. Successful submission closes it and reloads the rental, including masked document number, address/Maps link, verification state, normal deposit, new delivery quote and payment total. The Bot sends the existing `🪪 AJ Game Rental received identity images` shop notification after durable booking persistence.
- Summary-page verification now puts customer/address fields, document photos, refund account/Wise and signature in one popup. The deposit choice is restored on cancel. Its map-change button opens the same place search/current location/map-pin flow; it previews a fresh delivery quote without updating Console Pending until verification is submitted.
- Bot verification form has a bilingual map-change popup and address edits. Changed Maps links are repriced on the server before photos and contract are saved. New quote and payment plan are persisted; a write failure returns an error instead of success.
- Validation: syntax checks; site relevant tests 20/20; Bot identity/payment tests 15/15; Chromium 375px/1280px in TH/EN for Contact and payment modal, plus TH/EN summary map and Bot map smoke; mocked completion confirmed modal close, rental reload and updated total. Bot `/healthz` and `/liff/` responded locally. Browser/API smoke used mock bookings; no live customer payment or identity document was submitted. Pushed Bot `40095bf` and site `1c3fa9c` to `main`; live Bot `/healthz` reports `40095bf`, and the live site serves the new modal/WhatsApp link.
- Dark-theme request is advice only. A persisted light/dark switch across `index`, `ajgameid` and `game_index` is feasible after a shared design-token and embedded-picker audit; do not claim zero regression risk or start implementation without a separate request.

## 2026-10-05 — ปุ่มยืนยันตัวตนในลิงก์ชำระเงินต่อ และช่องทางติดต่อ

- **แจ้ง Claude — สิ่งที่แก้:** `ajconsole/index.html` และ `aj-line-oa-bot/src/server.js`; ไม่มีไฟล์ใหม่หรือลบ ไม่แตะ `aj-cm` และไม่เพิ่ม secret.
- ลิงก์ชำระเงินต่อของรายการที่ยังไม่จ่ายและเลือกไม่ยืนยันตัวตน รับ signed identity-upgrade URL กับยอดค่าประกันปกติจาก Bot แล้วแสดงปุ่ม “ยืนยันตัวตนเพื่อลดค่าประกันเป็น ฿…” ทั้งไทย/อังกฤษ. หลังกลับจากหน้าพิสูจน์ตัวตน เว็บไซต์โหลดรายการใหม่เพื่อแสดงยอดล่าสุด; endpoint พิสูจน์ตัวตนเดิมเป็นผู้แก้ประวัติและ Console Pending จริง.
- ท้ายเว็บเพิ่มโลโก้ LINE ข้าง TikTok ไป `https://lin.ee/5rDwplO`; เมนูและ footer เพิ่ม “ติดต่อเรา / Contact Us” พร้อมไอคอนและ Popup เบอร์โทร `tel:+66816244715`, LINE `https://lin.ee/w4TFyCV`, อีเมล `mailto:contact@ajgamerental.com`.
- ตรวจ syntax ทั้งสองไฟล์, bot identity-upgrade/payment-resume tests 14/14, เว็บ pay-later/info-popup tests 17/17 และ Chromium smoke ที่ 375px กับ 1280px ภาษาไทย/อังกฤษผ่าน. Browser ใช้รายการจำลอง ไม่ได้ทำรายการชำระเงินจริง.

## 2026-10-05 — ตรวจ N2-1 วันที่ 12/10 หลังยกเลิก Booking 539

- ตรวจ production `delivery-app` commit `1d10d1d`: รายการ public range 12–15/10 ยังมี **Booking 553**, N2-1, สถานะ `Booked`, เช่า 06–13/10/2026 และไม่มี `cancelledAt`; จึงทับวันที่ 12/10 จริง. Booking 539 ที่ยกเลิกไม่ใช่ตัวกันคิวนี้. ห้ามปล่อย N2-1 หรือแก้สถานะ Booking 553 โดยไม่มีการยืนยันยกเลิก/เปลี่ยนเครื่อง เพราะจะสร้าง double booking. ไม่มี application code หรือ production data ที่แก้ในรอบตรวจนี้.

## 2026-10-05 — เงินคืนโอน, ยกเลิก/Finance และ Flex รีวิวก่อนคืน (`delivery-app` `1d10d1d`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/bookingService.ts`, `financeService.ts`, `rentalChangeFlex.ts`, `reminderFlex.ts`, `reminderRunner.ts`, `reminderScheduleService.ts`, tests `testCancellationAndReview.ts`, `testSheetWriteRace.ts`, `backend/package.json` และ `frontend/src/screens/BookingLogScreen.tsx`; handover นี้ใน `ajconsole`. ไม่แก้ application code ใน `ajconsole`/`aj-line-oa-bot`, ไม่แตะ `aj-cm`, ไม่ย้าย LINE webhook และไม่มี secret ใหม่.
- **Booking/extension:** Booking ใหม่ตั้ง `คืนเงินโอน` เท่ากับค่าประกันที่คิดจริงจาก Bundle/VIP/no-contract และเติมหลังสูตร Sheet คำนวณเสร็จถ้าตอนสร้างยังไม่รู้ยอด. ทางเช่าต่อเดิมเขียนยอดคงเหลือเฉพาะ `settlementMethod=deposit`; ชำระปกติไม่เปลี่ยนยอดคืน.
- **Cancellation:** Flex แสดงวันที่และเวลาที่ยกเลิกจาก `Cancelled At` ตามเวลา Bangkok ทั้งไทย/อังกฤษ. แถว Booking Log ที่ยกเลิกลงพื้นหลังแดงตลอด A:CZ. Finance เลิกกำหนดยอดยกเลิก 200 ตายตัว; คอลัมน์ H/N เท่ากับ `ชำระแล้ว` ของ Booking และแถว Finance เป็นสีแดง. การยกเลิกใหม่ sync Finance ก่อนส่ง Flex. เปิด Booking Log หลัง deploy จะซ่อมแถวเก่าอย่าง Booking 539 พร้อมสีและยอด Finance โดยไม่ลบประวัติ.
- **Device picker:** ข้าม Booking ที่มี `Cancelled At` แม้ Status cache ค้าง และคำนวณสถานะเครื่องจากวันที่เริ่มที่เลือกได้ทันทีแม้ยังไม่ได้เลือกวันคืนใหม่ จึงไม่แสดง `Rented` จาก Inventory วันนี้กับคิวอนาคตที่ถูกยกเลิก; การตรวจช่วงวันเต็มตอน Save ยังอยู่.
- **Review Flex:** Reminder Log kind `return:review_noon` ส่งครั้งเดียวในช่วง 12:00–12:59 Bangkok ของวันก่อนคืน หลังมีสถานะส่งการ์ด `return:day_before` สำเร็จในรอบก่อนหน้าเท่านั้น. ใช้ยอด `คืนเงินโอน` ปัจจุบัน (+100), เลือกภาษาจากตัวอักษรในชื่อลูกค้า, ปุ่ม Facebook Reviews/Google Reviews มีภาพโลโก้และลิงก์ตรงตาม owner. หากการ์ดเตือนหลักเพิ่งส่งตอนเที่ยง รอบนั้นจะไม่ส่งการ์ดรีวิวพร้อมกัน.
- **Validation/deploy:** push Delivery App `main` ที่ `1d10d1d` แล้ว และ `/api/version` บน Render ตอบ commit `1d10d1d` พร้อม `/health` ปกติ. backend TypeScript build, frontend TypeScript, booking-form check, Expo web export, cancellation/review test, sheet-write-race, rental-change, extension-deposit, reminder-followup/dedupe/language และ bundle-partner ผ่าน. Cloud นี้ไม่มี Google Sheets/LINE credential ที่ app ใช้ จึงยังตรวจหรือแก้ live Booking 539 และ push LINE จริงไม่ได้; โลโก้ URL ถูก proxy ของ cloud ปฏิเสธ 403 จึงยังไม่ยืนยันการโหลดภาพจากเครือข่ายนี้. เปิด Booking Log เพื่อ backfill และตรวจแถว 539 ใน Finance/Inventory picker. ต้องให้ `REMINDERS_ENABLED=true` ตาม scheduler ที่มีอยู่เพื่อส่งรีวิวจริง.

## Request — 2026-10-05 — Codex → Claude Code: เงินคืนโอน, ยกเลิก/ปล่อยคิว และ Flex รีวิวก่อนคืน

- **Deposit refund source of truth:** Booking ใหม่ทุกช่องทางต้องตั้ง `คืนเงินโอน / Return transfer refund` จากยอดค่าประกันจริง; ถ้าเช่าต่อโดยหักค่าประกันให้ลบยอดเช่าต่อและบันทึกยอดคงเหลือใหม่ แต่การเช่าต่อที่ลูกค้าชำระปกติห้ามลดช่องนี้.
- **Cancellation:** เก็บ Booking เป็น `Cancelled`, เพิ่มเวลาในข้อมูลวันที่ยกเลิกของ Flex ทั้งไทย/อังกฤษ, ทำแถว Booking ใน Google Sheet เป็นสีแดง, ปรับ Finance Sheet คอลัมน์ H/N ให้เหลือรายรับที่ลูกค้าโอนจริง และปล่อยสถานะเครื่อง/Bundle ให้เลือกเช่าใหม่ได้ทันที (เคสยืนยัน: Booking 539, N2-1).
- **Review reminder:** เพิ่ม Flex รีวิวแยกจากการ์ด `พรุ่งนี้มีคิวคืนเครื่อง` ส่งช่วงเที่ยงของวันก่อนคืนและส่งได้ต่อเมื่อการ์ดเตือนคืนถูกส่งก่อนแล้ว; เลือกภาษาโดยตัวอักษรในชื่อลูกค้า, แสดงเงินคืนใหม่เท่ากับยอดค่าประกันคงเหลือ + 100 เทียบกับยอดเดิม และมีปุ่มโลโก้ Facebook Reviews / Google Reviews ตามลิงก์ที่ owner ระบุ.
- **Planned scope:** แก้ source of truth ใน `delivery-app` พร้อม regression tests และบันทึกผลใน handover นี้; ไม่แตะ `aj-cm`, ไม่ย้าย LINE webhook และไม่เพิ่ม secret.

## 2026-10-05 — เก็บ Booking ที่ยกเลิก, แสดง Cancelled และปล่อยคิว (`delivery-app` `85d6072`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/rentalChangeService.ts`, `bookingService.ts`, `bundlePartnerService.ts`, `repositories/pgBookingRepo.ts`, regression scripts `testRentalChange.ts`, `testMyRentalLink.ts`, `testBundlePartner.ts` และ `frontend/src/screens/BookingLogScreen.tsx`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ application code ใน `ajconsole`/`aj-line-oa-bot`, ไม่แตะ `aj-cm`, ไม่เปลี่ยน LINE webhook และไม่มี secret ใหม่.
- **Decision/data policy:** ไม่ลบ Booking ที่ลูกค้ายกเลิก เพราะต้องเก็บ audit, สัญญาและยอดชำระเดิม. การยกเลิกเขียนทั้ง `Cancelled At` และ `Status = Cancelled`; Flex ยืนยันจะยังส่งหลัง write สำเร็จเหมือนเดิม.
- **แก้รายการเก่าอย่าง Booking 539:** ถ้าแถวมี `Cancelled At` แต่สูตร Status ยังเป็น `Booked`, Delivery App อ่านเป็น `Cancelled` ทันทีและซ่อม Status ใน Sheet แบบ idempotent เมื่อเปิด Booking Log. จึงแก้ทั้งการแสดงผลและ consumer เก่าที่อ่านเฉพาะ Status โดยไม่ต้องลบแถว.
- **ปล่อยคิวครบ:** delivery/return task, availability/extras/extension ใช้ cancellation timestamp เดิม; Postgres task queries เพิ่มเงื่อนไข `cancelled_at IS NULL`; Bundle partner mirror ทั้ง timestamp และ Status จึงปล่อยเครื่องเสริมพร้อมเครื่องหลัก.
- **หน้า Booking Log:** การ์ดถูกยกเลิกแสดง `Cancelled / ยกเลิก` สีแดง, ซ่อนคำเตือนยอดไม่ตรงและปุ่มลูกค้า/ชำระเงิน/ส่ง Booking Confirm แล้วแสดงว่าเก็บไว้เป็นประวัติและไม่ใช้คิวเครื่อง. ปุ่มดูรายละเอียด/งาน admin ยังคงอยู่.
- **ทดสอบแล้ว:** backend TypeScript build; rental change; My Rental link `110/110`; Bundle partner `22/22`; extension queue `11/11`; game extras `16/16`; return check `8/8`; frontend TypeScript, booking-form check และ Expo web export ผ่าน; `git diff --check` ผ่าน. `db:test-booking-repos` ไม่ได้รัน integration จริงเพราะ cloud ไม่มี `DATABASE_URL`; TypeScript ของ repository ผ่าน build.
- **Deploy/repair:** push backend + web/OTA staff app แล้วเปิด/รีเฟรช Booking Log หนึ่งครั้งเพื่อให้ legacy repair แก้ Booking 539 และรายการเก่าที่มี `Cancelled At` แต่ Status ค้าง. หลังนั้น availability upstream ที่อ่าน Status จะเห็น `Cancelled` ด้วย.

## Request — 2026-10-05 — Codex → Claude Code: ลูกค้ายกเลิกแล้ว Delivery App ต้องเก็บประวัติและปล่อยคิว

- **Owner evidence:** Booking `539` ส่ง Flex `ยกเลิกการเช่าสำเร็จ` ให้ลูกค้าแล้ว แต่หน้า Booking Log ยังแสดง `Status: Booked` จึงดูเหมือนไม่มีการเปลี่ยนแปลงและเสี่ยงทำให้คิวเครื่อง `N2-1` ยังถูกนับว่าไม่ว่าง.
- **Decision:** ห้ามลบ Booking; เก็บแถวไว้เป็น audit/payment/contract history และแสดงสถานะ `Cancelled / ยกเลิก`. การยกเลิกต้องบันทึก timestamp เดิมและตัดทั้ง Booking หลัก/แถว Bundle ออกจาก availability, delivery/return queue, extension และ active-rental views ทันที.
- **Planned scope:** ตรวจ customer-cancel write, Booking Log status projection, Sheets/Postgres queue filters และ Bundle propagation ใน `delivery-app`; เพิ่ม regression tests สำหรับรายการเก่าและใหม่. ไม่แตะ `aj-cm`, ไม่ย้าย LINE webhook และไม่เพิ่ม secret.

## 2026-10-05 — เช่าไอดีผ่าน LIFF ส่งข้อความเข้าแชทร้านอัตโนมัติ (`d3f06e0`)

- **แจ้ง Claude — สิ่งที่แก้:** `ajconsole/ajgameid/index.html`, หน้า Switch ที่ generate คือ `ajgameid/switch/index.html`, `tests/ajgameid-liff-booking.test.mjs` และไฟล์สถานะนี้. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ application code ใน `aj-line-oa-bot`/`delivery-app`, ไม่แตะ `aj-cm`, ไม่เปลี่ยน LINE webhook และไม่เพิ่ม secret ใน repo.
- **พฤติกรรมใหม่:** เมื่อคำขอเช่า/จองไอดีมี verified LINE identity และ Bot ตอบกลับว่าส่ง Flex สำเร็จ หน้า LIFF จะเรียก `liff.sendMessages()` ส่งข้อความสั้นในนามลูกค้าเข้าแชทร้านทันที พร้อมชื่อเกมและ ID. ข้อความตามภาษาหน้า (`ติดต่อแอดมิน — ส่งคำขอเช่าไอดีเกมแล้ว…` / `Contact admin — ID rental request sent…`) ทำให้ห้องแชทปรากฏใน LINE OA Manager โดยลูกค้าไม่ต้องพิมพ์หรือส่ง sticker เอง.
- **เงื่อนไขความปลอดภัย:** ส่ง inbound message เฉพาะใน LINE client หลัง profile/token ผ่าน LIFF และ server ยืนยันทั้ง `lineLinked` + `flexSent`; browser ภายนอกยังใช้ copy/เปิด LINE fallback เดิม. Flex ถูกส่งก่อน จึงเข้ากฎ greeting suppression ของ Bot และไม่ปลุก chatbot ซ้ำ.
- **ทดสอบแล้ว:** generate หน้า Switch ใหม่; `node --test tests/*.test.mjs` ผ่าน `274/274`; inline JavaScript syntax ผ่านทั้ง PS5/Switch; static HTTP smoke test ตอบ `200`; `git diff --check` ผ่าน.
- **LINE test runtime:** cloud runtime ปัจจุบันไม่มี `LINE_CHANNEL_ACCESS_TOKEN`/`LINE_TEST_USER_ID` จึงยัง push ทดสอบจริงไม่ได้โดยไม่ขอหรือฝัง secret. บันทึก cloud environment draft ให้รับสองค่านี้อย่างปลอดภัยและเปิด egress เฉพาะ `api.line.me`; หลัง owner review/save/publish environment ให้ส่ง Messaging API test ได้. การพิสูจน์ scope `chat_message.write` จริงยังต้องให้ recipient เปิด LIFF ในแอป LINE แล้วกดเช่า เพราะ server push ไม่สามารถปลอม inbound message ของผู้ใช้ได้.

## Request — 2026-10-05 — Codex → Claude Code: เช่าไอดีเกมผ่าน LIFF ต้องทำให้แชทร้านเด้ง และส่ง LINE test

- **Owner request:** หลังเปิด LIFF scope `chat_message.write` แล้ว ให้ทดสอบส่งไปยัง LINE test recipient ที่ owner ระบุ และรายงานผลจริง.
- **ID rental flow:** เมื่อลูกค้ากด `เช่าเลย / Rent now` จากหน้าเช่าไอดีเกมโดยมี LINE Unique ID ผูกอยู่แล้ว หลังระบบส่ง Flex สำเร็จต้องใช้ LIFF ส่ง inbound confirmation อัตโนมัติเหมือน booking เครื่อง เพื่อให้ห้องแชทแสดงใน LINE OA Manager โดยลูกค้าไม่ต้องพิมพ์ `ติดต่อแอดมิน` หรือส่ง sticker เอง.
- **Language/safety:** ข้อความต้องมีไทย/อังกฤษตามภาษาหน้า, ทำงานเฉพาะใน LINE client ที่มี verified LIFF profile, ไม่เปิดเผย LINE ID, ไม่เปลี่ยน webhook ของ Bot และไม่แตะ `aj-cm`.
- **Planned scope:** ตรวจ `ajconsole/ajgameid` และ Bot ID-rental endpoint/test sender; reuse sender เดิมและเพิ่ม regression tests โดยไม่เพิ่ม secret.

## 2026-10-05 — Console Pending คำนวณยอดก่อนส่งใหม่ และ Flex แสดง Grand total/ชำระแล้วครบ (Delivery App `517b6fc`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/consolePendingQuote.ts`, `consolePendingService.ts`, `bookingConfirmFlex.ts`, `scripts/testConsolePendingReservation.ts`, `testConfirmTotals.ts` และ `frontend/src/components/ConsolePendingModal.tsx`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ `aj-line-oa-bot`/website application code, ไม่ได้แตะ `aj-cm`, ไม่เปลี่ยน LINE webhook และไม่มี secret ใหม่.
- **Root cause:** Console Pending ขอ quote ล่าสุดตอนเปิดจริง แต่เดิมตั้งใจไม่แทนช่อง `ยอดโอนก่อนส่ง` ครั้งแรก จึงค้างยอดจาก Email เก่า; backend ยังเชื่อยอด override นั้นเมื่อวันที่/Bundle ไม่เปลี่ยน. Flex จึงพบยอดไม่ reconcile และซ่อนแถว Total แม้ paid-booking flow แบบ `force` ยังส่งการ์ดออก.
- **แก้ยอดก่อนส่ง:** เมื่อรายการมีราคาจาก catalogue ได้ หน้า Console Pending จะเติมและล็อกยอดอัตโนมัติเป็น `grand total ล่าสุด − ชำระแล้ว − ค่าจอง`; กด Confirm จะ quote ซ้ำทันที และ backend คำนวณซ้ำอีกชั้นก่อนเขียน Booking ไม่เชื่อยอดเก่าจาก Email. รายการเก่าที่ระบบตีราคาไม่ได้เท่านั้นยังกรอกยอดเองได้.
- **Regression Booking 554:** ค่าเช่าโปร `999` + ค่าประกัน `2,000` + ค่าส่งสุทธิ `246` = Grand total `3,245`; ชำระแล้ว `200`; Booking เขียน `ยอดโอนก่อนส่ง 3,045` แม้ payload เดิมส่ง `3,088`. ส่วนลดค่าส่ง `100` ยังคงถูกบันทึกและแสดงแยกจากค่าส่งเต็ม `346`.
- **Flex ไทย/อังกฤษ:** แสดง `ยอดรวมทั้งหมด / Grand total` ทุกครั้งที่คำนวณยอดได้ แล้วตามด้วย `ชำระแล้ว / Already paid`, ค่าจอง (ถ้ามี) และ `ยอดชำระก่อนส่ง / Due on delivery`. กรณีจ่ายครบก็ใช้ชื่อ `ชำระแล้ว / Already paid` เหมือนกัน ไม่ใช้ข้อความคนละแบบ.
- **ทดสอบแล้ว:** backend build; Console Pending reservation/quote `73/73`; confirmation totals `30/30`; overrides `27/27`; confirmation extras `8/8`; delivery card `55/55`; bundle partner `22/22`; booking language `15/15`; paid-booking LINE ผ่าน. Frontend TypeScript, booking-form check และ Expo web export ผ่าน; `git diff --check` ผ่าน.
- **Deploy:** push `delivery-app/main` commit `517b6fc` แล้ว; ต้อง deploy backend และ web/OTA staff app ตามขั้นตอนเดิม.

## Request — 2026-10-05 — Codex → Claude Code: ยอดก่อนส่งต้องตาม quote ล่าสุด และ Flex ต้องแสดงยอดรวม/ชำระแล้ว

- **Owner evidence:** Email เดิมแสดงยอดรวม `3,288` จากค่าส่งไป-กลับ `389` และส่วนลดค่าส่ง `100`; ก่อน Confirm ใน Delivery App quote ล่าสุดลดค่าส่งเป็น `346` จึงมียอดรวม `3,245`, ลูกค้าชำระแล้ว `200` และยอดคงเหลือที่ถูกต้อง `3,045`. แต่ช่อง `ยอดโอนก่อนส่ง` ยังค้าง `3,088` จาก Email เดิม ทำให้ Booking/Flex ส่งยอดผิด.
- **Owner request:** เมื่อ staff ปรับค่าส่ง/ส่วนลดหรือ quote เปลี่ยน ต้องคำนวณ `ยอดโอนก่อนส่ง / Due on delivery` ใหม่จากยอดรวมล่าสุดลบยอดชำระแล้ว ไม่ใช้ยอดจาก Email ที่ stale; ข้อมูล Booking และ Flex ที่ส่งทันทีต้องใช้ชุดยอดเดียวกัน.
- **Flex card:** การ์ดยืนยันไทย/อังกฤษต้องแสดง `ยอดรวมทั้งหมด / Grand total`, `ชำระแล้ว / Already paid` และยอดคงเหลืออย่างชัดเจน แม้ชำระแล้วบางส่วน; ห้ามละแถว Grand total เหมือนหลักฐาน Booking 554.
- **Planned scope:** ตรวจ Console Pending quote/confirm, Booking fields และ confirmation Flex ใน `delivery-app`; แก้ source of truth พร้อม regression tests. ไม่แตะ `aj-cm`, ไม่เปลี่ยน LINE webhook และไม่เพิ่ม secret.

## 2026-10-05 — Maps กดเปิดได้ + My Rental เชื่อถือ LINE ของ Booking + เปิดแชทร้านอัตโนมัติ + Legal Name ตามภาษา

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app` commit `94d666e` แก้ `backend/src/services/lineIdentityService.ts`, `backend/src/scripts/testTestBinding.ts`, `frontend/src/components/ConsolePendingModal.tsx`; `ajconsole` แก้ `index.html`, `tests/agreement-error-recovery.test.mjs`, `tests/line-launch-guide.test.mjs` และไฟล์สถานะนี้. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ application code ใน `aj-line-oa-bot`, ไม่ได้แตะ `aj-cm`, ไม่เปลี่ยน LINE webhook และไม่มี secret ใหม่.
- **Console Pending Maps:** ลิงก์สถานที่ส่งและรับคืนเป็นลิงก์สีน้ำเงินกดเปิดได้ ตรวจเฉพาะ `http/https` และแจ้งข้อผิดพลาดไทย/อังกฤษเมื่อ URL ใช้ไม่ได้.
- **My Rental ที่ผูก LINE แล้ว:** `resolveBoundCustomer()` ใช้ LINE Unique ID ที่ LIFF ส่งมาเทียบตรงกับ `Booking.lineUserId`; ถ้าตรง เปิดคิวเช่าได้ทันทีโดยไม่ถามเบอร์/เลขท้ายเอกสารซ้ำ แม้ Customers row ยังไม่มี LINE ID. ถ้า Customers row ผูก LINE ID อื่นอยู่ ระบบปฏิเสธเพื่อไม่ให้ Booking เก่าข้ามเจ้าของบัญชีปัจจุบัน และไม่มีการเขียนทับ binding.
- **ร้านเห็นห้องแชททันที:** หลัง server ยืนยันว่า Flex ถูกส่งแล้ว LIFF เรียก `liff.sendMessages()` ส่งข้อความยืนยันสั้น ๆ ในนามลูกค้าอัตโนมัติ (ไทย/อังกฤษ). นี่สร้าง inbound LINE event ที่ LINE OA Manager ต้องใช้เพื่อแสดงห้องแชท โดยลูกค้าไม่ต้องพิมพ์หรือส่ง sticker เอง. Flow บังคับให้เปิดในแอป LINE; ถ้าส่งข้อความนี้ไม่ได้จะแจ้ง fallback สองภาษาโดยไม่อ้างว่าการ์ดล้มเหลว.
- **ข้อกำหนด deploy ของ LINE:** LIFF app ที่ใช้ `CONFIG.lineLiffId` ต้องมี scope `chat_message.write`; ถ้ายังไม่ได้เปิด ให้ owner เปิดใน LINE Developers. ไม่ต้องเปลี่ยน webhook และ webhook ยังคงเป็นของ Bot.
- **Legal Name ตามภาษาหน้า:** หน้าไทยรับเฉพาะอักษรไทยและช่องว่าง; หน้าอังกฤษรับเฉพาะ `A-Z/a-z` และช่องว่าง พร้อม hint/validation สองภาษา. กฎนี้ใช้เฉพาะชื่อจริงลูกค้า ไม่กระทบชื่อบัญชีธนาคารเดิมที่รองรับ punctuation.
- **ทดสอบแล้ว:** `delivery-app/backend` — `npm run build`, `test:test-binding` (17/17), `test:booking-recipient` (5/5), `test:paid-booking-line`, `test:my-rental-link` (110/110); `delivery-app/frontend` — `npx tsc --noEmit`, Expo web export; `ajconsole` — inline-script syntax และ `node --test tests/*.test.mjs` (273/273). `git diff --check` ผ่านทั้งสอง repo.

## Request — 2026-10-05 — Codex → Claude Code: Maps link, trusted LINE My Rental, chat visibility และ Legal Name ตามภาษา

- **Owner request — Delivery App:** ใน Console Pending ให้ Google Maps URL กดเปิดแผนที่ได้ ไม่ใช่ข้อความล้วน.
- **Owner request — LINE/My Rental:** ถ้า Booking ผูก LINE Unique ID ของลูกค้าคนนั้นในระบบแล้ว ปุ่ม `คิวเช่าของฉัน / My rental` จาก Flex/reminder ต้องเปิดรายการได้ทันทีโดยไม่ถามเบอร์โทรและเลขท้ายเอกสารซ้ำ; ต้องไม่ทำให้ผู้เปิดผิดบัญชีข้ามการยืนยันได้ และข้อความลูกค้าต้องครบไทย/อังกฤษ.
- **Owner request — chat visibility:** หลังลูกค้าส่งรายการผ่าน LINE/LIFF และได้รับ Flex แล้ว ร้านต้องเห็นบทสนทนาในรายการแชทโดยไม่ต้องโทรขอให้ลูกค้าพิมพ์หรือส่งสติกเกอร์ก่อน. ตรวจข้อจำกัด LINE OA และใช้ flow ที่รองรับอย่างเป็นทางการ; ไม่ย้าย webhook ออกจาก Bot และไม่แตะ `aj-cm`.
- **Owner request — website identity:** หน้าไทยช่อง `ชื่อ-นามสกุลจริง` รับเฉพาะตัวอักษรไทยและตัวคั่นชื่อที่ถูกต้อง; หน้าอังกฤษ `LEGAL NAME` รับเฉพาะตัวอักษรอังกฤษ พร้อม validation/คำเตือนตรงภาษา.
- **Planned scope:** ตรวจ `delivery-app`, `aj-line-oa-bot` และ `ajconsole` ตั้งแต่การสร้างลิงก์/LINE binding/Flex action/LIFF send ไปจนถึง form validation; reuse source of truth เดิม, เพิ่ม regression tests และไม่เพิ่ม secret.

## 2026-10-04 — Bundle/อุปกรณ์เสริมจากเว็บลง Booking และเลือกกลับใน Edit (Delivery App `9117f05`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/bookingExtrasCatalog.ts`, `consolePendingService.ts`, `consolePendingQuote.ts`, `scripts/testBundleFromPayment.ts`, `testConsolePendingReservation.ts` และ `frontend/src/screens/BookingLogScreen.tsx`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ Bot/website application code และไม่ได้แตะ `aj-cm`.
- Console Pending เก็บ `accessoryIds` ที่หน้าเว็บส่งมาทั้งจาก request ปกติและ request ที่สร้างจาก payment แล้วเขียนลง Booking พร้อม `accessoryNames` และ `extrasFee`; Bundle ยังคงเขียน `bundleId`/ชื่อ/ราคา/ค่าประกันและสร้างแถวเครื่องคู่ตาม flow เดิม.
- ตัวแก้ไข Booking รอให้ catalogue โหลดก่อนจึงตรวจค่า ทำให้ค่า Bundle/อุปกรณ์เสริมไม่ถูกล้างระหว่างเปิด Popup และ radio/checkbox เดิมถูกเลือกอัตโนมัติ.
- รองรับข้อมูลเก่าที่ไม่มี ID โดย map ชื่ออุปกรณ์และ Bundle กลับเข้ารายการจากทั้งชื่อไทยและอังกฤษ; รองรับ website alias `joy` ของ Nintendo Switch ให้ตรงกับ `joy2` ใน Delivery App. ถ้าพนักงานกดบันทึกรายการเก่า ID ที่กู้กลับมาจะถูกเก็บตามปกติ.
- **Tests:** backend `npm run build`; Bundle/payment 20/20; Console Pending reservation 69/69; overrides 27/27; web discounts 17/17; confirmation extras 8/8; bundle partner 22/22; payment pending 35/35; game extras 16/16. Frontend `npx tsc --noEmit`, booking-form check และ Expo web export ผ่าน (ใช้ Expo home ชั่วคราวใน `/tmp` ตามข้อจำกัด cloud; ไม่แก้ config). `ajconsole` tests ผ่าน 272/272 สำหรับการตรวจ handover log.
- **Deploy:** push Delivery App `main` แล้ว; ต้อง deploy backend commit `9117f05` และทำ web build/OTA ของ staff app ตามขั้นตอนเดิม. ไม่มี env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: ส่ง Bundle/อุปกรณ์เสริมจากเว็บลง Booking และติ๊กกลับใน Edit

- **Owner request:** ถ้าคำขอเช่าจากหน้าเว็บมี Bundle หรืออุปกรณ์เสริม ต้องบันทึกรายการนั้นลง Delivery App Booking และเมื่อเปิด Edit Booking ต้องเลือก radio/checkbox เดิมไว้แล้ว ไม่กลับเป็น `ไม่เพิ่ม Bundle` หรือ `ไม่เพิ่มอุปกรณ์เสริม`.
- **Language/data:** รองรับทั้ง request ภาษาไทยและอังกฤษ รวมทั้ง request ที่ส่ง id และ request เก่าที่มีเฉพาะชื่อ; ต้อง map กลับเข้า catalogue id เดิมเพื่อให้ราคา, รายการ และสถานะติ๊กตรงกัน.
- **Planned scope:** ตรวจและแก้ Website request → Console Pending → Confirm Booking → Edit Booking ใน Delivery App พร้อม regression tests; ไม่เปลี่ยนเจ้าของ catalogue, ไม่แตะ Bot/website application code หรือ `aj-cm` เว้นแต่ contract เดิมไม่มีข้อมูลที่จำเป็น.

## 2026-10-04 — รวม Bundle ใน My Rental และ Extension ให้ยอดตรงกัน (Delivery App `e979f20`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/routes/myRental.ts`, `routes/customerExtension.ts`, `services/rentalExtensionService.ts`, `extensionPendingService.ts`, `rentalExtensionPaymentService.ts`, `scripts/testExtensionPricing.ts` และ `testMyRentalLink.ts`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ Bot/website application code และไม่ได้แตะ `aj-cm`.
- My Rental ตรวจคู่ Bundle จาก Booking หลักและแถวถัดไปที่อ้างเลขหลักตรงกัน แล้วรวมข้อมูลเป็นหนึ่งรายการลูกค้า: เครื่อง `PS5-2 + G29`, Booking `545 + 546` และ Rental ID `AJ-... + Booking Bundle #546` (อังกฤษใช้ `Bundle Booking #546`).
- กรณี parent row เก่าอย่าง `545` ขาด `bundleId`, `extrasFee` หรือ `extrasDeposit` แต่แถว `546` ยังยืนยัน Bundle ระบบสร้างเฉพาะ customer-view fields ที่ขาดจาก catalogue เดิม; ยอดที่บันทึกไว้เดิมมีสิทธิ์ก่อนเสมอ จึงไม่ reprice ประวัติและไม่เขียนทับ Booking.
- Regression กรณีจริง 545/546: ค่าเช่า PS5 3 วัน `1,200` + Bundle `450` = ค่าเช่ารวม `1,650`; ค่าประกัน Bundle `3,000`; ค่าส่ง `321`; ชำระแล้ว `-200`; ยอดก่อนส่ง `4,771` ทั้งไทยและอังกฤษ.
- หน้า Extension แสดง `PS5 + Logitech G29`, อ้าง `Booking Bundle #546`, ใช้ Rental ID พร้อม reference และคำนวณจาก pair rate `550/วัน, 3,500/สัปดาห์`; ต่อ 1 วันหลังเช่าเดิม 3 วัน = `550 - 55 (10%) = 495` บาท. Extension Pending และ Flex Card ใช้ชื่อ/reference เดียวกัน.
- กฎนี้ไม่ผูกเลข 545/546 และใช้กับ Bundle Booking ในอนาคตทุกคู่ที่ผ่าน relation check; อุปกรณ์เสริมยังรวมตามกฎใน `ebda1a1`.
- **Tests:** backend build ผ่าน; extension-pricing 60/60, extension-queue 11/11, extension-deposit/Flex 15/15, bundle-partner 22/22, confirm-totals 24/24, master-agreement 104/104, My Rental link 110/110, booking-language 15/15 และ paid-booking LINE ผ่าน. คำเตือน Sheets ใน My Rental test มาจาก mock ที่ไม่มี `batchUpdate` และเป็น non-fatal ตามที่ test ตั้งใจ.
- **Deploy:** push Delivery App `main` แล้ว; deploy backend commit `e979f20`. ไม่มี migration, env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: My Rental และ Extension ต้องรวมข้อมูล Bundle จริง

- **Owner evidence:** My Rental ของ Booking `545` แสดงเพียง `PS5-2`, ค่าเช่า `1,200` และค่าประกัน `2,000` แต่ยอดก่อนส่ง `4,771` รวม Bundle แล้ว จึงมีรายละเอียดหาย `1,450` บาท (ค่าเช่า Bundle เพิ่ม 450 + ค่าประกันเพิ่ม 1,000). หน้า Extension จึงตามไปแสดง PS5 `400/2,500` และยอดต่อ 360 ผิด.
- **Bundle reference:** Booking `546` เป็นแถว G29 ของ Bundle ที่อ้าง Booking หลัก `545`. ต้องรวมชื่อเครื่อง, Booking reference, Rental ID display, ค่าเช่ารวม, ค่าประกันรวม และ quote เช่าต่อจากคู่ Booking เดียวกัน.
- **Future rule:** ใช้กฎเดียวกันกับ Bundle Booking ในอนาคต โดยตรวจแถว Bundle ที่สัมพันธ์กับ Booking หลัก ไม่ผูกกับเลข 545/546; หน้า My Rental, Extension, Extension Pending และ Flex Card ต้องตรงกันทั้งไทย/อังกฤษ.
- **Planned scope:** แก้ source of truth ใน Delivery App และ regression tests โดยอ่าน Booking fields/catalogue เดิม; ไม่แตะ Bot, website application code หรือ `aj-cm` เว้นแต่ contract เดิมมีข้อมูลไม่พอ.

## 2026-10-04 — เช่าต่อตรวจ Bundle แถวถัดไปและรวมอุปกรณ์เสริม (Delivery App `ebda1a1`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/rentalExtensionService.ts`, `extensionPendingService.ts`, `rentalExtensionPaymentService.ts`, `routes/customerExtension.ts` และ `scripts/testExtensionPricing.ts`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ Bot/website application code และไม่ได้แตะ `aj-cm`.
- รายการหลักจะเป็น Bundle เฉพาะเมื่อ Booking **แถวถัดไปทันที** มี `bundleParentId` ตรงกับเลข Booking หลัก ซึ่งเป็นข้อมูลเดียวกับที่หน้า Booking ใช้แสดง `📦 Bundle ของ #545 · ยอดเงินทั้งหมดอยู่ที่ #545`; ไม่ resolve จากแถวลูกย้อนกลับไปหาแถวหลักอีก. แถวไม่ติดกัน, เลขไม่ตรง, ถูกยกเลิก หรือไม่มีข้อความสัมพันธ์นี้ จะคิดเป็นเครื่องเดี่ยว.
- เมื่อยืนยันเช่าต่อ Bundle ระบบอัปเดตวันคืนทั้ง Booking หลักและแถวอุปกรณ์ Bundle; retry จะตามอัปเดตแถวอุปกรณ์ให้ครบหากการเขียนครั้งแรกสะดุด.
- ราคาเช่าต่อใช้เรตเครื่องหลัก แล้วแทนด้วย pair rate เมื่อ Bundle ผ่านการตรวจ และบวกเรตรายวัน/สัปดาห์ของอุปกรณ์เสริมที่เลือกไว้ใน `accessoryIds`/`accessoryNames`. รองรับ PS5, PS5 Pro, Nintendo Switch 1/2, Viture Beast และ Viture Pro 2 จาก catalogue เดิม. อุปกรณ์แบบเหมาจ่ายครั้งเดียว เช่น Viture Mobile Dock แสดงในรายการแต่ไม่ถูกเรียกเก็บซ้ำ.
- ส่วนลดลูกค้าเก่า 10% คิดต่อจากยอดรวมเครื่อง + Bundle + อุปกรณ์เสริม. ตัวอย่าง PS5 Bundle 550 + จอยเพิ่ม 120 = 670 บาท ก่อนลด, 603 บาทหลังลด. กฎ VIP เดิมยังคงใช้ VIP rate แทนส่วนลด 10%.
- หน้าลูกค้าและ Flex Card เลือกชื่ออุปกรณ์ไทย/อังกฤษตามภาษาคำขอ ไม่เอาชื่อไทยไปปนหน้าอังกฤษ; Extension Pending ใช้รายการและยอดจาก source เดียวกัน.
- งานนี้ **แทนที่พฤติกรรมใน `60d3395`** ตามคำแก้ของ owner; ไม่มี migration, env var หรือ secret ใหม่.
- **Tests:** backend build ผ่าน; extension-pricing 51/51, extension-queue 11/11, extension-deposit/Flex 15/15, bundle-partner 22/22, console-pending-reservation 67/67, vip-charges 38/38, booking-language 15/15 และ paid-booking LINE ผ่าน.
- **Deploy:** push Delivery App `main` แล้ว; deploy backend commit `ebda1a1`.

## Request — 2026-10-04 — Codex → Claude Code: เช่าต่อต้องตรวจแถว Bundle และรวมอุปกรณ์เสริม

- **Owner correction:** ห้ามตัดสิน Bundle จากการย้อน `bundleParentId` อย่างเดียว. ต้องตรวจ Booking ถัดไปว่ามีข้อความ `📦 Bundle ของ #<เลขหลัก> · ยอดเงินทั้งหมดอยู่ที่ #<เลขหลัก>` และเลขทั้งสองจุดตรงกับ Booking หลัก จึงรวมเป็น Bundle.
- **Pricing scope:** ยอดเช่าต่อต้องคิดจากราคาเครื่องปกติ รวมราคา Bundle และ/หรืออุปกรณ์เสริมที่บันทึกกับ Booking แล้วลดลูกค้าเก่า 10% สำหรับ PS5, PS5 Pro, Nintendo Switch 1, Nintendo Switch 2, Viture Beast และ Viture Pro 2 ทั้งกรณีมี/ไม่มี Bundle.
- **Surfaces:** หน้าเช่าต่อ, Extension Pending และ Flex Card ต้องใช้ quote เดียวกันและแสดงถูกต้องทั้งภาษาไทย/อังกฤษ.
- **Planned scope:** แก้ source of truth และ regression tests ใน Delivery App โดยอ่าน catalogue/ข้อมูล Booking เดิม ไม่สร้างราคาซ้ำ; ไม่แตะ Bot, website application code หรือ `aj-cm` เว้นแต่พบว่า contract เดิมมีข้อมูลไม่พอ.

## 2026-10-04 — เช่าต่อ PS5 Bundle ใช้ราคา Bundle (Delivery App `60d3395`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/rentalExtensionService.ts`, `extensionPendingService.ts` และ `testExtensionPricing.ts`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ Bot/website application code และไม่ได้แตะ `aj-cm`.
- Booking พวงจะ resolve กลับไปที่ Booking หลักที่ถือยอดเงินก่อนคำนวณ: กรณี `546` (G29) จึงใช้ `545` (PS5-2) เป็น source of truth และไม่เกิดคำขอ/ยอดซ้ำจากเครื่องลูก.
- การเช่าต่ออ่าน pair rate จาก Bundle catalogue เดิมของ Delivery App: PS5 Bundle `550 บาท/วัน` และ `3,500 บาท/สัปดาห์` แทนเรต PS5 เครื่องเดียว `400/2,500`; ยังคงลดลูกค้าเก่า 10%. ตัวอย่างต่ออีก 1 วันหลังเช่าเดิม 3 วัน = 550 − 55 = **495 บาท**.
- หน้าเช่าต่อไทย/อังกฤษ, Extension Pending และ Flex Card ใช้ extension request/quote ชุดเดียวกัน จึงแสดงยอดที่แก้แล้วตรงกัน; Extension Pending แสดงชื่อคู่เครื่อง เช่น `PS5 + Logitech G29`.
- **Tests:** backend build ผ่าน; extension-pricing 34/34, extension-queue 11/11, extension-deposit/Flex ไทย–อังกฤษ 15/15, bundle-partner 22/22, console-pending-reservation 67/67 และ vip-charges 38/38 ผ่าน.
- **Deploy:** push Delivery App `main` แล้ว; deploy backend commit `60d3395`. ไม่มี migration, env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: เช่าต่อ PS5 Bundle ต้องใช้เรต Bundle

- **Owner report:** Booking `545` (PS5-2) และ `546` (G29) เป็น Booking พวงของ PS5 Bundle เดียวกัน แต่หน้าเช่าต่อคิดเฉพาะเรต PS5 `400/วัน, 2,500/สัปดาห์` ทำให้ 1 วันหลังส่วนลดเหลือ 360 บาท.
- **Expected:** คำขอเช่าต่อของ PS5 Bundle ต้องใช้ราคาของ Bundle นั้น `550/วัน, 3,500/สัปดาห์` แล้วใช้ส่วนลดลูกค้าเก่า 10% ตามเดิม; วัน/สัปดาห์และยอดทุกหน้ากับ Flex Card ต้องตรงกันทั้งไทยและอังกฤษ.
- **Planned scope:** แก้ source of truth ใน Delivery App extension context/pricing ให้รู้จัก parent + partner Booking และอ่านราคา Bundle จาก catalogue/offer เดิม ไม่ hardcode ราคาใหม่; เพิ่ม regression tests และไม่แตะ Bot, website application code หรือ `aj-cm` เว้นแต่ contract เดิมส่งข้อมูลไม่พอ.

## 2026-10-04 — ป้ายค่าประกันก่อนหัก/หัก/คงเหลือ (Delivery App `16fb75f`)

- **แจ้ง Claude — สิ่งที่แก้:** `frontend/src/components/ExtensionPendingModal.tsx`, `backend/src/services/rentalExtensionFlex.ts` และ `backend/src/scripts/testExtensionDeposit.ts`. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ Bot/website application code และไม่ได้แตะ `aj-cm`.
- Extension Pending card และ Popup ยืนยันเรียงยอดเป็น **ค่าประกันก่อนหัก / Deposit before deduction**, **หัก / Deduct**, **ค่าประกันคงเหลือ / Deposit remaining**; เพิ่มยอดก่อนหักไว้เหนือแถวหักตามคำขอ.
- Customer Flex Card ใช้ป้ายสามรายการเดียวกันทั้งภาษาไทยและอังกฤษ โดยไม่เปลี่ยนยอดคำนวณหรือขั้นตอน settle.
- **Tests:** backend build และ extension-deposit 15/15 ผ่าน; frontend TypeScript, booking-form field check และ Expo web export ผ่าน.
- **Deploy:** push Delivery App `main` แล้ว; deploy backend และทำ web build/OTA ที่ commit `16fb75f`. ไม่มี migration, env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: ปรับป้ายยอดค่าประกันก่อนหัก/คงเหลือ

- **Owner request:** ใน Delivery App และ Flex Card ยืนยันการหักค่าเช่าต่อ ต้องเรียงและระบุยอดเป็น **ค่าประกันก่อนหัก / Deposit before deduction**, **หัก / Deduct**, และ **ค่าประกันคงเหลือ / Deposit remaining** อย่างชัดเจน.
- **Planned scope:** แก้ข้อความไทย/อังกฤษใน Extension Pending card, confirmation popup และ customer Flex Card พร้อม regression test; ไม่เปลี่ยนการคำนวณหรือ API และไม่แตะ Bot, website application code หรือ `aj-cm`.

## 2026-10-04 — Popup ยืนยันก่อนหักค่าประกันและส่ง Flex (Delivery App `0b455e0`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/frontend/src/components/ExtensionPendingModal.tsx` เท่านั้น. **ไม่มีไฟล์สร้างใหม่หรือลบ**, ไม่ได้แก้ backend/Bot/website application code และไม่ได้แตะ `aj-cm`.
- ปุ่ม **หักจากค่าประกัน / Deduct from deposit** ไม่ใช้ browser `window.confirm` หรือ native alert แล้ว; เปิด in-app modal แบบเดียวกันบน web/iOS/Android ก่อนเรียก API จริง.
- Popup แสดง Booking/ลูกค้า, จำนวนวันที่เช่าต่อ, วันคืนใหม่, ยอดที่จะหัก และค่าประกันคงเหลือ พร้อมแจ้งว่าจะอัปเดต Booking และส่ง Flex Card.
- มีปุ่ม **ยืนยันและส่ง / Confirm & Send** และ **ยกเลิก / Cancel** ชัดเจนทั้งไทยและอังกฤษ. กดยกเลิกไม่เปลี่ยนข้อมูล; API หักค่าประกันจะถูกเรียกเฉพาะเมื่อกดยืนยันและส่ง.
- **Tests:** frontend `npx tsc --noEmit`, `npm run check:booking-form` และ `EXPO_NO_TELEMETRY=1 npm run build:web` ผ่าน.
- **Deploy:** push Delivery App `main` แล้ว; ทำ web build/OTA ของ staff app ที่ commit `0b455e0`. ไม่มี migration, env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: Popup ยืนยันก่อนหักค่าประกันและส่ง Flex

- **Owner request:** เมื่อกด **หักจากค่าประกัน / Deduct from deposit** ใน Extension Pending ต้องเปิด Popup ยืนยันก่อนทำรายการ พร้อมสรุปว่าจะหักยอด อัปเดต Booking/วันคืน และส่ง Flex Card ให้ลูกค้า.
- **Buttons/language:** Popup ต้องมีปุ่ม **ยืนยันและส่ง / Confirm & Send** และ **ยกเลิก / Cancel** ที่เห็นชัดเจน พร้อมข้อความไทยและอังกฤษ.
- **Planned scope:** แก้เฉพาะ Delivery App staff UI ให้ใช้ in-app modal ที่เหมือนกันบน web/iOS/Android แทน browser/native confirm สำหรับ action นี้; backend, ราคา,ยอดค่าประกันและ LINE sender เดิมไม่เปลี่ยน. ไม่แตะ Bot, website application code หรือ `aj-cm`.

## 2026-10-04 — Booking: คิวเช่าต่อและหักค่าเช่าจากค่าประกัน (Delivery App `452ebb4`)

- **แจ้ง Claude — สิ่งที่สร้างใหม่:** `backend/src/routes/extensionPending.ts`, `backend/src/services/extensionPendingService.ts`, `backend/src/scripts/testExtensionDeposit.ts`, migration `010_extension_deposit_settlement.sql` และ `frontend/src/components/ExtensionPendingModal.tsx`.
- **แจ้ง Claude — สิ่งที่แก้:** `backend/package.json`, `rentalExtensionRepo.ts`, `routes/line.ts` (test card fixture), `server.ts`, `rentalExtensionService.ts`, `rentalExtensionPaymentService.ts`, `rentalExtensionFlex.ts`, `frontend/src/services/api.ts`, `BookingLogScreen.tsx` และ handover `docs/AJ-SYSTEM-HANDOVER-FOR-AJ-CHAT.md`. **ไม่มีไฟล์ที่ลบ**, ไม่ได้แก้ Bot/website application code และไม่ได้แตะ `aj-cm`.
- หน้า Booking มีปุ่ม **เช่าต่อ / Extension (N)** แถวเดียวกับ Console Pending และ ID Pending. Popup แสดง Booking/Rental ID, ลูกค้า, เครื่อง, จำนวนวัน, ยอดค่าเช่าต่อ, ส่วนลด, วันคืนเดิม/ใหม่ และค่าประกันก่อน/หลังหัก เป็นไทยและอังกฤษ.
- ปุ่ม **หักจากค่าประกัน / Deduct from deposit** ใช้ยอดค่าเช่าต่อหลังส่วนลด (`netAmount`, ไม่คิดค่าธรรมเนียมบัตร), เลื่อนวันคืนด้วย extension request/queue rule เดิม และเขียนค่าประกันคงเหลือเข้า Booking ช่อง `คืนเงินโอน` (`returnTransferRefund`). ครั้งถัดไปหักต่อจาก `คืนเงินโอน`; ยอด 0 หรือไม่พอจะกดไม่ได้.
- Extension request เก็บ `settlementMethod`, `depositBefore`, `depositRemaining` เพื่อให้ retry idempotent ไม่หักซ้ำ. Payment webhook กับปุ่มหักค่าประกันถูก serialize ต่อ request เพื่อกันลูกค้าโอนพร้อมกับพนักงานกด. Google Sheet `Rental Extensions` อัปเกรด header ถึง AC อัตโนมัติ และ Postgres มี migration รองรับ.
- หลังสำเร็จ Delivery App ส่ง Flex Card ด้วยภาษาเดิมของคำขอ แจ้งว่าหักจากค่าประกันแล้ว, ยอดที่หัก, ค่าประกันคงเหลือ, จำนวนวัน และวันคืนใหม่. LINE ล้มไม่ย้อน Booking/ยอดเงิน และ staff popup แจ้งให้ติดต่อเอง.
- **Tests:** backend build; extension-deposit 13/13; extension-pricing 26/26; extension-queue 11/11; auto-booking-payment, paid-booking-line, return-window 23/23, date-change 51/51 และ booking-language 15/15 ผ่าน. Frontend TypeScript, booking-form field check และ Expo web export ผ่าน. DB migration execution test ไม่ได้รันใน workspace เพราะไม่มี `DATABASE_URL`; production มี `DB_AUTO_MIGRATE` (default true) ใช้ migration ตอน deploy.
- **Deploy:** push Delivery App `main` แล้ว. Deploy backend `452ebb4` (migration 010 จะทำงานตอน boot เมื่อมี Postgres) และทำ web build/OTA ของ staff app. ไม่มี env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: คิวคำขอเช่าต่อและหักค่าเช่าจากค่าประกัน

- **Owner request:** เพิ่มปุ่ม **เช่าต่อ / Extension Pending** ในหน้า Booking แถวเดียวกับ Console Pending และ ID Pending; เปิด popup แสดงคำขอเช่าต่อของลูกค้า ได้แก่ Booking ID, จำนวนวัน, ค่าเช่าต่อ, วันคืนเดิม และวันคืนใหม่.
- **Staff action:** มีปุ่มยืนยันให้หักค่าเช่าต่อจากค่าประกันแทนการโอน เช่น ค่าเช่าต่อ 360 บาทจากค่าประกัน 2,000 บาท เหลือ 1,640 บาท; อัปเดตวันคืนและยอดคงเหลือใน Booking โดยใส่ยอดค่าประกันคงเหลือที่ช่อง **คืนเงินโอน**.
- **Customer result:** หลังสำเร็จให้ระบบเจ้าของ LINE Flex card ส่งการ์ดภาษาไทยหรืออังกฤษตามภาษาลูกค้า แจ้งว่าหักค่าเช่าจากค่าประกันแล้ว, ค่าประกันคงเหลือ, จำนวนวันที่เช่าต่อ และวันคืนใหม่.
- **Planned scope:** ใช้ extension request, pricing, booking update และ LINE sender ที่มีอยู่ใน `delivery-app`; เพิ่ม staff queue/API/action และ regression tests โดยไม่สร้างกฎราคา/การ์ดซ้ำในเว็บไซต์หรือ Bot. ตรวจ contract กับ Bot ก่อน และแก้ Bot เฉพาะเมื่อ endpoint เดิมส่งข้อมูลไม่พอ. ไม่แตะ `aj-cm`; ไม่มี secret ใหม่.

## 2026-10-04 — เวลาเช่าล่วงหน้าเป็น 10:00 ทั้งส่งและรับคืน (Delivery App `3d43d5f`)

- **แจ้ง Claude — สิ่งที่แก้:** `delivery-app/backend/src/services/deliveryTiming.ts`, `consolePendingService.ts`, `bookingService.ts`, `testDeliveryTiming.ts`, `testConsolePendingOverrides.ts` และ `frontend/src/components/ConsolePendingModal.tsx`. **ไม่มีไฟล์ที่สร้างใหม่หรือลบ**, ไม่ได้แก้ Bot และไม่ได้แตะ `aj-cm`.
- ถ้าวันเริ่มเช่าอยู่หลังจากวันนี้ตามเขตเวลา `Asia/Bangkok` ระบบถือเป็นการเช่าล่วงหน้าและบันทึก `Delivery Time = 10:00` กับ `Return Time = 10:00` เสมอ ไม่ว่าลูกค้าจะส่งคำขอเวลาใดหรือ caller จะส่งเวลาอื่นมา.
- บังคับกฎทั้งตอน Confirm จาก Console Pending และที่จุดสร้าง Booking กลาง จึงครอบคลุมการเพิ่ม Booking โดยตรงใน Delivery App และ agent action ด้วย; รายการวันเดียวกันยังคงกฎเวลาเตรียมเครื่องเดิม.
- การ์ดยืนยันอ่านข้อความจาก Booking อยู่แล้ว จึงแสดง `10:00` ทั้งวันส่งและวันคืนจาก source of truth เดียวกันโดยไม่สร้าง logic ซ้ำในตัวการ์ด. หน้า Console Pending แสดงและล็อกสองช่องเป็น `10:00` เมื่อเลือกวันในอนาคต เพื่อให้พนักงานเห็นค่าที่ server จะบันทึก.
- รองรับวันที่ `DD/MM/YYYY`, `YYYY-MM-DD` และปี พ.ศ.; ตรวจ “วันนี้” ตามเวลาไทย ไม่อิง timezone ของ server.
- **Tests:** backend `npm run build`; frontend `npx tsc --noEmit`; delivery timing 50/50; Console Pending overrides 27/27 และ reservation 67/67; delivery card 55/55; booking language 15/15; paid-booking LINE ผ่าน. คำเตือน Google credentials ใน overrides เป็น lookup เสริมที่ test ตั้งใจรันแบบ offline และไม่ทำให้ test ล้ม.
- **Deploy:** push Delivery App `main` แล้ว; ต้อง deploy backend commit `3d43d5f` และ web build/OTA ของ staff app ตามขั้นตอนเดิม. ไม่มี env var หรือ secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: เวลาเช่าล่วงหน้าต้องเป็น 10:00 ทั้งส่งและรับคืน

- **Owner request:** ถ้าวันเริ่มเช่าเป็นวันอื่นหลังจากวันนี้ ให้ถือเป็นรายการเช่าล่วงหน้า ไม่ว่าลูกค้าจะทำรายการเวลาใด และกำหนดเวลาจัดส่งกับเวลารับคืนเป็น `10:00` ทั้งคู่ทุกครั้ง.
- **Surfaces:** เวลาเดียวกันต้องปรากฏในการ์ดยืนยันที่ส่งให้ลูกค้า และถูกบันทึกใน Booking ของ Delivery App; รายการที่เริ่มเช่าวันนี้ยังใช้กฎเวลาเดิม.
- **Planned scope:** ตรวจและแก้ source of truth ใน `delivery-app` ที่สร้าง Booking/confirmation card จาก Console Pending และ Bot เฉพาะจุดที่มีการ์ดยืนยันอีกเส้นทางหนึ่งถ้าพบ; เพิ่ม regression tests ตามเขตเวลา `Asia/Bangkok`. ไม่แตะ `aj-cm` และไม่เปลี่ยนกฎราคาหรือเวลาจัดส่งของรายการวันเดียวกัน.

## 2026-10-04 — แก้รายการเดิมจากหน้าทำรายการชำระเงินต่อ (website `48724df`, Bot `ba85ead`, Delivery App `4707d33`)

- **แจ้ง Claude — สิ่งที่แก้:** `ajconsole/index.html`, `game_index.html`, handover และ tests; `aj-line-oa-bot/src/server.js`, `test/pay-later.test.js`; `delivery-app/backend/src/services/consolePendingService.ts` และ `testConsolePendingIdentity.ts`.
- **แจ้ง Claude — สิ่งที่สร้างใหม่:** Bot `src/services/payment-resume-edit.js` และ `test/payment-resume-edit.test.js`. **ไม่มีไฟล์ที่ลบ** และ **ไม่ได้แตะ `aj-cm`**.
- หน้า “ทำรายการชำระเงินต่อ / Continue to payment” ที่มาจากอีเมลมีปุ่มแก้ไข 3 ส่วน: เครื่อง/อุปกรณ์/เกมใช้ Step 1 เดิมใน Popup, ลูกค้า/ที่อยู่/Google Maps ใช้ Step 2 เดิมใน Popup และช่วงเวลาเช่าเปิดปฏิทินเดิม. ทุกข้อความใหม่มีไทยและอังกฤษ.
- ทุกการบันทึกใช้ Rental ID เดิม, เช็ค availability และ booking hold ใหม่, ขอราคาค่าส่งใหม่ แล้วเรียก private-token endpoint `POST /api/rentals/payment-page/update`; ไม่สร้างรายการเช่าใหม่. ถ้าบันทึกไม่สำเร็จ หน้าเว็บคืนค่ารายการล่าสุดแทนการค้างค่าที่ยังไม่ลง server.
- Bot allowlist เฉพาะข้อมูลรายการที่ลูกค้าแก้ได้, เก็บ identity/agreement/PDF/payment status เดิม, ล้าง unpaid Beam link ที่ใช้ยอดเก่า และเขียนทั้งแถว Console Pending เดิมกับ rental-history mirror. รายการที่ชำระแล้วแก้ไม่ได้.
- Delivery App Console Pending อ่านเครื่อง วัน ยอด ที่อยู่ Maps เกม และข้อมูลลูกค้าจาก JSON/แถวเดิมอยู่แล้ว; ปรับลำดับข้อมูลให้ contact และ Maps ที่ลูกค้าเพิ่งแก้มีสิทธิ์เหนือ snapshot เก่าในสัญญา โดยสัญญาเป็น fallback. กด refresh แล้วเห็นค่าล่าสุดและ Confirm จะใช้ค่าล่าสุด.
- **Tests:** website inline JS syntax ผ่าน; `node --test tests/*.test.mjs` ผ่าน 274/274; Chromium ผ่าน desktop 1280px ภาษาไทยและ mobile 375px ภาษาอังกฤษ (popup ทั้ง 3 ส่วน). Bot `npm test` ผ่าน 537/537. Delivery backend `npm run build`, identity, delivery-pending 11/11, overrides 25/25 และ reservation 67/67 ผ่าน.
- **Deploy:** push `main` ครบทั้ง 3 repo แล้ว. GitHub Pages รับ website; Render ต้อง deploy Bot `ba85ead` และ Delivery backend `4707d33` ตาม auto-deploy. ไม่มี env var/secret ใหม่.

## Request — 2026-10-04 — Codex → Claude Code: แก้รายการเดิมจากหน้าทำรายการชำระเงินต่อ

- **Owner request:** ลูกค้าที่เปิดลิงก์ “ทำรายการชำระเงินต่อ / Continue to payment” จากอีเมลต้องแก้เครื่องและเกม ข้อมูลลูกค้า ที่อยู่/Google Maps และช่วงเวลาเช่าได้ โดยใช้ Popup และกฎจาก Step เดิมของ `index.html`; เปลี่ยนวันที่ต้องเปิดปฏิทินเดิมและเช็คคิวใหม่ เปลี่ยนสถานที่ต้องขอค่าส่งใหม่.
- **Identity:** ใช้ Rental ID เดิมเสมอและอัปเดตแถว Console Pending เดิม เพื่อให้ Delivery App เห็นรายละเอียดล่าสุด; ห้ามเริ่มรายการใหม่หรือสร้าง Rental ID ใหม่.
- **Security/integrity:** Bot ต้องตรวจ private payment token ก่อนรับการแก้ไข และเก็บสถานะยืนยันตัวตน สัญญา เอกสาร และสถานะชำระเงินที่ server ถือไว้ ไม่ให้ browser เขียนทับ.
- **Planned scope:** `ajconsole` สำหรับ Popup เดิม/hydration/reprice/queue/delivery UX, `aj-line-oa-bot` สำหรับ payment-resume update API ที่เขียนทั้ง booking history กับ Console Pending และ `delivery-app` ให้ Console Pending เลือกข้อมูลลูกค้า/แผนที่ล่าสุดจากแถวที่แก้แทนค่าก่อนแก้ในสัญญา; ไม่แตะ `aj-cm`.
- **Language:** ข้อความและ validation ที่ลูกค้าเห็นต้องครบทั้งไทยและอังกฤษ.

## 2026-10-04 — หน้าสรุปการเช่าแยกอุปกรณ์ซ้ายและเกมขวาเสมอ (website `08c5578`)

- **แจ้ง Claude:** Codex แก้เฉพาะ `ajconsole`; ไม่ได้แตะ `aj-cm`, Bot หรือ Delivery App.
- การ์ด “สินค้าที่เช่า / Rental item” ในหน้าสรุป Rental ID และหน้า “ทำรายการชำระเงินต่อ / Continue to payment” ใช้ renderer เดียวกันและแยกข้อมูลเป็นสองลิสต์จริง: **รายละเอียดอุปกรณ์ / Equipment details** อยู่ซ้าย และ **เกมที่เลือก / Selected games** อยู่ขวา.
- เอา CSS `columns: 2` เดิมออก เพราะเคยแบ่งรายการตามความสูงจนเกมแรกไหลไปฝั่งอุปกรณ์; layout ใหม่คงสองฝั่งทั้ง desktop และมือถือ และตัดบรรทัดข้อความยาวภายในฝั่งของตัวเอง.
- เพิ่มข้อความกรณีไม่มีเกมทั้งไทยและอังกฤษ และย้ายบอร์ดเกมที่เลือกไปอยู่ฝั่งรายการเกมในหน้าสรุปด้วย โดยยังใช้ข้อมูล `games` / `later` และ catalogue เดิม.
- **Tests:** inline JavaScript syntax ผ่าน; `node --test tests/*.test.mjs` ผ่าน 271/271; Chromium visual check ผ่านที่ 585px ภาษาไทยและ 375px ภาษาอังกฤษ โดยเกมอยู่ขวาทั้งหมดและไม่มี horizontal overflow.
- **Deploy:** GitHub Pages จะรับการเปลี่ยนแปลงหลัง push `main`; ไม่ต้องตั้งค่า environment variable หรือ deploy ระบบอื่น.

## Request — 2026-10-04 — Codex → Claude Code: แยกอุปกรณ์ซ้ายและรายชื่อเกมขวาในหน้าสรุปการเช่า

- **Owner request:** ในการ์ด “สินค้าที่เช่า / Rental item” ของหน้าสรุปและหน้าทำรายการชำระเงินต่อ ให้แสดงรายละเอียดเครื่องและอุปกรณ์ทางซ้าย และรายชื่อเกมที่ลูกค้าเลือกทางขวาเสมอ ทั้งภาษาไทยและอังกฤษ.
- **สาเหตุ:** ลิสต์เดิมใช้ CSS `columns: 2` กับอุปกรณ์และเกมรวมกัน เบราว์เซอร์จึงแบ่งตามความสูงและอาจย้ายเกมรายการแรกไปอยู่ฝั่งอุปกรณ์.
- **Planned scope:** แก้เฉพาะ `ajconsole/index.html` และการทดสอบของเว็บไซต์ โดยแยกข้อมูลเป็นสองลิสต์อย่างชัดเจนและใช้ renderer เดียวกันทั้งสองหน้า; ไม่แตะ `aj-cm`, Bot หรือ Delivery App.
- **Source of truth:** ใช้รายละเอียดอุปกรณ์และ `games` / `later` ที่ flow การจองมีอยู่แล้ว ไม่สร้างหรือคัดลอก catalogue ใหม่.

## 2026-10-04 — Console Pending: ปุ่มดูรายชื่อเกมที่ลูกค้าเลือก (Delivery App `ac6d8ea`)

- **แจ้ง Claude:** Codex แก้ Delivery App ตามคำขอของเจ้าของ โดยไม่ได้แตะ `aj-cm`, เว็บไซต์ หรือ Bot application code.
- **กฎถาวรจากเจ้าของ:** บันทึกไว้ใน `docs/SHARED-WORKSPACE.md` แล้วว่า ทุกครั้งที่ Codex สร้าง แก้ไข หรือลบสิ่งใดในสาม repo ต้องแจ้ง Claude Code ที่บนสุดของไฟล์นี้ พร้อมเหตุผล commit tests และสิ่งที่ต้อง deploy/ทำต่อ.
- ใน Booking Log → Console Pending แต่ละรายการที่มีเกม จะมีปุ่ม **“ดูรายชื่อเกมที่เลือก (N)”** กดแล้วเปิดรายชื่อแบบลำดับเลข พร้อม Rental ID และชื่อเครื่องของรายการนั้น.
- ถ้าลูกค้าเลือก **“แจ้งรายชื่อเกมภายหลัง”** ปุ่มจะแสดงสถานะนี้ และหน้าต่างจะบอกว่ายังไม่มีเกมที่เลือก.
- Backend ส่ง `games` และ `gamesLater` มากับ Console Pending item โดยอ่านจากข้อมูลเดิมที่เว็บไซต์และ Bot เก็บอยู่แล้ว:
  - `ข้อมูลจอง.games` เป็นรายการแรกจากหน้าเว็บ;
  - `รายการเสริม / เกม` ชนะเมื่อมีรายการใหม่จาก game picker ภายหลัง;
  - ใช้ตัวแยกเดิมของ Delivery App กรองอุปกรณ์เสริม และตัดบอร์ดเกมออก จึงไม่เอา “เพิ่มจอย” หรือ Catan มานับเป็นเกมเครื่อง.
- **Tests:** backend build, frontend TypeScript, Expo web export; delivery-pending 11, game-list-parsing 14, console-pending-reservation 67, resubmissions 20, game-extras 16, console-pending identity, console-pending-overrides 25, game-selection-card 45 และ request-check 8 ผ่านทั้งหมด.
- **Deploy:** backend ต้อง deploy commit นี้เพื่อให้ API ส่งสอง field ใหม่ และ staff app ต้อง web build/OTA ตามขั้นตอนเดิมเพื่อเห็นปุ่ม.

## Request — 2026-10-04 — Codex → Claude Code: show selected games on each Console Pending item

- **Owner request:** In Delivery App → Booking Log → Console Pending, add a button on each request that opens the exact game list the customer selected for that rental.
- **Source of truth:** use the existing `games` / `later` values already carried by the website inside the Console Pending row's structured `ข้อมูลจอง`; do not create another game list or copy catalogue rules.
- **Planned scope:** Delivery App only for the API field, button, popup and tests. The website and Bot already carry and persist the required data, so they should remain unchanged unless testing finds a missing handoff.
- **Why:** staff need to see the requested games before confirming the pending request and preparing the console, without searching inside the raw booking message or JSON.

## 2026-10-04 — "รวมก่อนส่วนลด" line removed (Delivery App `854c93a`)

- **Why:** after a promotion this line showed a figure that was already discounted, under a "before discount" name, and it repeated the rental total just below. Booking 536: 1,200 + 210 − 201 printed "รวมก่อนส่วนลด 1,209".
- **Removed from:**
  - the booking confirmation card (`bookingConfirmFlex.ts`, TH "รวมก่อนส่วนลด" / EN "Subtotal");
  - the booking edit summary in the app (`BookingLogScreen.tsx`);
  - the text summary (`lineService.ts`).
- **Kept:** "ค่าเช่าก่อนส่วนลด" on the extension card. It is the rental itself before the single 10% discount, not a sum of lines.
- The Bot, the website and email have no such line.
- **Tests:** confirm-totals 24 (3 new), vip-charges, confirm-extras, bundle-from-payment, console-pending-reservation and master-agreement all pass. `test:flex-ledger` has 1 failure ("blacklist-check is past the version gate") that already failed before this change.
- **To see it:** the staff app needs its usual web build or OTA update. The cards change once the backend deploys on Render.

## 2026-10-03 — The chosen place follows a language switch (website + Bot)

- **The problem:** a place chosen in Thai kept its Thai green line ("📍 ส่งไปที่: …") and its Thai address after the page switched to English.
- **The fix:**
  - The green line's own words switch at once.
  - The place's name and address are asked for again in the new language, through the widget's `relabel()`.
  - The Bot's `/api/places/search` answers a link carrying `query_place_id` with Google Place Details in that language (`placeDetails`); other links get the address at the pin in that language.
  - The box text follows when it was the place's name.
- **Where:** the calculator (its own TH/EN button, and the pop-up's) and step 2. `mapsPlace` now keeps `lang` and `link`.
- `place-search.js` and `QUOTE_PAGE_VERSION` are now `20261003-6`.
- Place Details needs Places API (New) on `GOOGLE_MAPS_API_KEY`'s project, the same as the suggestion list. Without it, a link's address at the pin is used.
- **Tests:** website 270, Bot 534. A headless run of TH → EN → TH on the calculator.

## 2026-10-03 — Analytics page in a narrow PC window (Bot)

- **The problem:** in a narrow window the four tabs were squeezed into tall ovals of wrapped text, and the buttons were oversized.
- **Tabs and buttons:** they now stay compact and on one line at any width; the tab row scrolls sideways if it must. They use 14 px text, or 13 px under 600 px.
- **One-column board** (under 760 px): the boxes become a plain list in the board's own order (top to bottom, then left to right), each as tall as its content, so nothing scrolls inside a box. Moving and resizing wait for the 12-column board; adding, removing and text size still work.
- The default headline-numbers box is now 4 rows tall, so it does not scroll at full width.
- **Tests:** Bot 533. Headless checks at 490 px and 1366 px.

## 2026-10-03 — Analytics "🧩 หน้ารวม": a board the admin arranges (Bot `b059fca`)

- **New first tab** on the analytics page (`/analytics/`). Press "✏️ จัดหน้ารวม", then:
  - "➕ เพิ่ม / เอากรอบออก" picks any panel from the three tabs. There are 33 today, grouped by tab, and a panel added to a tab later appears in the list by itself.
  - Drag a box's header to move it anywhere; the grid floats, so gaps are allowed.
  - Drag a side or corner to resize; on a touch screen the handles are always shown.
  - A− / A+ sets the text size inside a box, 60–160%. ✕ removes a box.
  - "↺ คืนค่าเริ่มต้น" brings back the default board.
  - "✓ เสร็จ" locks the board again.
- **What is in a box:** live copies of the tabs' own panels (`public/analytics/board.js`). The numbers are the same, they refresh with the minute's reload and with the date filter, and their buttons and lists ("ดูทั้งหมด", the game device list) act on the originals. Ids are stripped from the copies, so no id is duplicated. A box whose content is too long scrolls inside itself.
- **Saving:** automatic, through `GET/PUT /api/admin/analytics-layout` (admin only). It is stored as site content `admin-analytics-layout`, so it is the same on every device, with this browser as a fallback.
  - `normalizeAnalyticsLayout` cleans the layout: at most 80 boxes, keys checked, boxes kept within the 12 columns, scale 0.6–1.6.
  - The public `/api/site-content/:key` now refuses `admin-` keys.
  - Nothing is written when nothing moved.
- **On a phone** the board is one column. That re-flow is never saved over the desktop arrangement; adding, removing and text size still save.
- **Library:** gridstack 14.0.0 (MIT), kept in `public/analytics/vendor/gridstack-14.0.0`.
- **Tests:** Bot 532. Headless run with mock data:
  - the default board;
  - no duplicate ids;
  - resize (6×6 → 4×8);
  - a drag moves a box;
  - A− (0.8);
  - adding and removing from the picker;
  - a copied button working;
  - one save, and the same board after a reload;
  - one column at 390 px with no extra save.

## 2026-10-03 — Order page: switch identity choice with the deposit shown; the details dialog checks required fields (website)

- **"ไม่ยืนยันตัวตน — ใช้ค่าประกันสูงขึ้น":** a green button reads "ยืนยันตัวตนเพื่อลดค่าประกันเป็น ฿X" ("Verify your identity to lower the deposit to ฿X"), where X is the device's normal deposit (VIP included).
  - It opens the "ข้อมูลลูกค้าและที่อยู่จัดส่ง" dialog with the ID-type field at its top, ready to fill.
  - Cancel restores the no-verification choice.
- **"ยังไม่สำเร็จ — ยืนยันภายหลัง":** a red-outlined button "ไม่ต้องการยืนยันตัวตน · ค่าประกันปรับเป็น ฿Y" ("No verification · deposit becomes ฿Y") sits next to "ยืนยันตอนนี้", which is now green.
  - Y is `noContractDeposit` (฿10,000 / ฿15,000; any PS5 bundle ฿15,000).
  - The change is immediate, with a toast, and the green button above brings the normal deposit back.
  - The colours mean the same thing everywhere: green verifies (lower deposit), red outline skips (higher deposit).
- `setDemoNoContract()` is now the one switch for the step 2 checkbox and both buttons. It drops any payment link made for the old deposit.
- **Details dialog:** "ยืนยันการแก้ไข" no longer saves an incomplete step 2.
  - While anything is missing the button is grey, and the footer says "⚠️ ยังกรอกไม่ครบ: <first problem> (อีก N รายการ)".
  - Tapping it marks the fields and scrolls to the first one.
  - The note updates as the customer types.
- **Tests:** website 269. Headless checks in TH and EN:
  - the button amounts and colours;
  - the dialog opens at the ID type;
  - an empty save is blocked with field errors, and save unlocks once complete;
  - Cancel restores the choice;
  - skip then verify round-trips.

## 2026-10-03 — One language button while the pin map is open (website)

- With the map sheet open, the page's language buttons are hidden; the sheet's own TH / EN button is the only one. Cancel, Escape or "ใช้ตำแหน่งนี้" brings them back. This works in Thai and English.
  - **Calculator pop-up on the booking page:** the calculator posts `AJ_PIN_MAP {open}` to the booking page, which toggles `#quoteModal.pin-map-open` to hide `#quoteLangBtn`. A pop-up closed with the sheet still open reopens with the button still hidden, matching the sheet.
  - **Calculator page on its own:** `html.ajps-map-open #lang`.
  - **Step 2:** `html.ajps-map-open #langBtn`.
- `place-search.js` and `QUOTE_PAGE_VERSION` are now `20261003-5`.
- **Tests:** website 266. A headless run of the pop-up (TH and EN) and the standalone page: the button is hidden while the map is open, and shown again after Cancel, "use this spot" and Escape.

## 2026-10-03 — Pin map: its own TH / EN button, which switches Google Maps' labels too (website)

- The map sheet has a red "🇬🇧 EN" / "🇹🇭 TH" button by its title. It switches the sheet's words and the map's labels together, and the map reopens where the customer had moved it, at the same zoom.
- Google Maps takes its language once, when its script loads, and cannot load twice on one page. So the map now lives in its own page, `assets/pin-map.html`, which the sheet shows in a frame.
  - The button reloads that page with `?lang=en|th&lat=&lng=&zoom=`.
  - The sheet reads the spot under its pin through `window.ajPinMap.center()`. It is the same site, so no messaging is needed.
  - Google, or OpenStreetMap when there is no key or Google refuses it, is now decided inside that page.
  - The referrer Google checks is still ajgamerental.com.
- The sheet opens in the page's language. Once the customer switches it, the next map on that page opens in the language they chose. The rest of the page keeps its own language button.
- `place-search.js` and `QUOTE_PAGE_VERSION` are now `20261003-4`; `pin-map.html` is `?v=20261003-4`.
- **Tests:** website 265. Headless checks:
  - a fake Google script loaded `language=th`, then `language=en` after the button, at the moved spot and zoom 16;
  - a refused key gives OpenStreetMap, and the button still works;
  - the Facebook "location refused" flow works on the calculator and in step 2.

## 2026-10-03 — No game changes during the rental (Rental Terms 2026-10-03); Google Maps on the pin map (Bot `4afaa66`, Delivery App `24f9544`, website)

- **Rental Terms 2026-10-03** (effective 13:30 Bangkok time) adds Rental Operation item 9, in TH and EN:
  - TH: "ไม่สามารถเพิ่มหรือเปลี่ยนเกมได้ระหว่างระยะเวลาเช่า เกมในเครื่องเป็นไปตามรายชื่อเกมล่าสุดที่ผู้เช่ายืนยันก่อนร้านเตรียมเครื่อง และจำนวนเกมที่ติดตั้งได้ขึ้นอยู่กับพื้นที่ของเครื่อง บางเกมอาจติดตั้งได้ไม่ครบ".
  - The contract PDF and the Rental Order PDF print the terms from the version stamped on each rental, so new rentals carry item 9 and older ones keep their own wording. The /rental-terms/ page and the LIFF form read the same source.
  - Shipped versions: 2026-09-23, then 2026-09-28 (lock-code charges), then 2026-10-03. `rentalTermsVersionAt` walks them by date.
  - **Owner:** if the terms were edited and published from Admin after 2026-09-28, the shipped 2026-10-03 replaces that text. Re-publish from Admin with item 9 added if so.
- **The same sentence, "⚠️ ไม่สามารถเพิ่มหรือเปลี่ยนเกมได้ระหว่างระยะเวลาเช่า" / "⚠️ Games cannot be added or changed during the rental period.", appears in:**
  - **Game picker header:** on the booking page (`.game-picker-attention`) and in `game_index.html` (`.pick-title-attention`). It takes turns with the storage notice in one badge, 4 s each.
    - The second notice lies over the first and shrinks its text to fit (`fitAttentionNotice`). On one-line headers the badge widens instead.
    - Header heights were measured at 15 widths (320–1366 px) in TH and EN, before and after: identical, so the game grid is no smaller. The notice is never clipped.
  - **"สินค้าที่เช่า" card,** under the game lines, on the order page and on the my-rental page (`gameChangeNoticeHtml`).
  - **LINE game card** ("บันทึก/อัปเดตรายการเกมเรียบร้อยแล้ว"), above the edit button, in both the Bot's (`gameChangeNotice`) and the Delivery App's.
  - `gamePickerVersion` is now `20261003-1`.
- **Pin map: Google Maps.** The widget fetches `googleMapsBrowserKey` from the Bot's `/api/config` (env `GOOGLE_MAPS_BROWSER_KEY`) and draws Google Maps with a road / satellite switch.
  - Without a key, or if Google refuses it (`gm_authFailure`) or does not load, it draws OpenStreetMap as before.
  - No key is in the site's files (a test checks).
  - `place-search.js` and `QUOTE_PAGE_VERSION` are now `20261003-3`.
- **Owner, to switch the map to Google:** create a **second** API key in Google Cloud for the browser.
  - Under Application restrictions, choose Websites and add `https://ajgamerental.com/*` and `https://www.ajgamerental.com/*`.
  - Under API restrictions, allow only Maps JavaScript API. Enable that API in the project.
  - Put the key on Render (aj-line-oa-bot) as `GOOGLE_MAPS_BROWSER_KEY`.
  - Do not reuse `GOOGLE_MAPS_API_KEY`: the browser key is visible to anyone, which is why it is restricted.
- **Tests:** Bot 529, website 264, Delivery App game card 45. Headless checks:
  - a fake Google Maps script draws, and the pin is used;
  - a refused key falls back to OSM;
  - the order-page note shows in TH and EN.

## 2026-10-03 — "Pin it on a map" for browsers that refuse location (website)

- **Problem.** "📍 ใช้ตำแหน่งปัจจุบัน" failed in the Facebook app's browser; it worked in LINE. The Facebook and Instagram in-app browsers never give a web page the phone's location, so no setting on our side can make that button work there.
- **Fix.** The place box (`assets/place-search.js`) gains a map the customer moves under a fixed red pin, then taps "ใช้ตำแหน่งนี้". It needs no permission from the browser, so it works in Facebook, Instagram, LINE and every other browser.
  - There is a new "🗺️ ปักหมุดบนแผนที่" / "🗺️ Pin it on a map" button next to the location button on the calculator, in step 2, and in the order page's "needs a pin" panel.
  - When the location is refused, the map opens by itself with a note: "แอป Facebook / Instagram ไม่ให้เว็บใช้ตำแหน่งปัจจุบัน ปักหมุดบนแผนที่นี้แทนได้เลย". Other browsers get a general version of the note.
  - The map starts at the place chosen last, else Bangkok. A pin outside Thailand is refused.
  - The pin becomes a `maps.google.com/?q=lat,lng` link in the box. The box looks up the address there (Bot `/api/places/search`), shows the place name and the green line, and the price follows. If no address is found, the pin is still used, labelled "ตำแหน่งที่ปักหมุด lat, lng".
- **Map.** Leaflet 1.9.4 is kept on the site (`assets/vendor/leaflet-1.9.4`, BSD-2 licence included) and loaded only when the map opens. Tiles are OpenStreetMap's, credited on the map. No API key is needed.
- **Stale pop-up.** The owner's screenshot showed the calculator's old text inside Facebook: in-app browsers keep old copies. The pop-up's iframe now carries `&v=${QUOTE_PAGE_VERSION}` (`20261003-2`), and `place-search.js` is `?v=20261003-2`. Bump both together when the calculator changes.
- **Tests:** website 262. Headless run with a Facebook iOS user agent and location refused: on the calculator (TH/EN) and step 2, the map opens with the note; dragging and using the spot fills the box, the green line and the price. Escape closes the map.

## 2026-10-03 — Place suggestions in both place boxes; one accessory for PS5 / PS5 Pro (Bot `94ea86a`, website)

- **One place box, two pages.** `assets/place-search.js` (`AJPlaceSearch.create`) drives the calculator's `#maps` and booking step 2's `#demoMaps`, so they behave the same.
  - It looks the text up after 1.5 s idle, at least 4 characters, not mid-composition. Paste, Enter or leaving the box looks up at once.
  - One match is taken at once. Several open a list under the box, each with 📍, the name and the full address. Picking one closes the list; arrow keys and Enter work too.
  - A pasted link is taken as it is, and the address at its pin is looked up for the green line.
  - Nothing found: the box says how to type it better (TH/EN).
  - The green line "📍 ส่งไปที่: name · address" opens the place in Google Maps.
- **Bot.** New `POST /api/places/search {q, lang}` returns `{kind, places:[{name, address, lat, lng, link, pin}]}`. It is capped at 60 per 15 min per IP, with CORS open.
  - Lookup order: Google Places Text Search (New), then Geocoding API results, then Nominatim. Thailand only, cached 24 h.
  - `link` opens the place (`search/?api=1&query=lat,lng&query_place_id=…`); `pin` carries the coordinates and is what gets priced.
  - `/api/delivery/quote` now fills `location.label` for a pinned link from the address at the pin (`reverseGeocode`).
- **Calculator.** Prices only once a place is chosen (`chosenPlace`), using `pin`.
  - The button with a list open takes the highlighted place; with none, it looks the text up now.
  - `AJ_QUOTE_BOOK` also carries `place {name, address, lat, lng}`, so step 2 shows the same green line without asking again.
- **Step 2.** `demoProfile` gains `mapsText` (what is in the box) and `mapsPlace` (the chosen place). Both are saved for 24 h like the rest.
  - `maps` (the link the booking carries) is set when a place is chosen or a link is pasted. Typed text alone leaves it empty.
  - Validation asks the customer to "เลือกสถานที่ส่งจากรายการใต้ช่อง หรือวางลิงก์ Google Maps".
  - A saved link, the calculator's link and "📍 ใช้ตำแหน่งปัจจุบัน" are looked up once, quietly, for the green line.
  - The order page's Google Maps row shows the place name.
- **Calculator accessories, PS5 / PS5 Pro (ids 11, 18).** A radio list, as on the booking page: "ไม่เพิ่มอุปกรณ์เสริม" plus the badge "รวม 2 จอยในราคาเช่าปกติแล้ว" ("No accessory" / "2 controllers included") is chosen by default, and only one accessory can be picked. Other devices keep checkboxes.
- **Owner, optional:** for real place names in the list (e.g. "เซ็นทรัลเวิลด์" rather than a street address), enable **Places API (New)** in the same Google Cloud project as the Geocoding key. If the key has API restrictions, add Places API (New) to them. Without it, the list uses Geocoding results, then OpenStreetMap.
- **Tests:** Bot 528, website 261. Headless checks of the list, a pick, a single match, not found, a pasted link, the keyboard, a re-render, a reload, adopting from the calculator, and the PS5 radios, in TH and EN. The live Google answers were not checked from here: outbound access to Google and OpenStreetMap is blocked in this environment.

## 2026-10-03 — Calculator prices by itself; found place opens in Maps and fills step 2

- **When it prices:**
  - a pasted link: at once;
  - typed text: after 1.5 s idle, at least 4 characters, not mid-composition;
  - leaving the box or pressing Enter: at once;
  - a change of device, bundle, extras or days: re-prices.
- Repeat keys are skipped and stale answers dropped (`quoteSeq`, `lastQuoteKey`).
- The green found-place line links to a Google Maps pin (`search/?api=1&query=lat,lng`).
- `quotedMapsLink` travels to the booking page: `AJ_QUOTE_BOOK.mapsUrl` from the pop-up, or `?maps=` (with `utm_source=quick_quote`) from the standalone page. `adoptQuoteMapsLink` fills step 2 only when its box is empty.
- The owner turned on Google Geocoding (`GOOGLE_MAPS_API_KEY` on Render) on 2026-10-03.

## 2026-10-03 — Delivery fee from a place name (Bot `2fab756`, website)

- **Bot.** `resolveDeliveryLocation` tries, in order:
  1. the link's own pin;
  2. the place the link names (`q=` / `query=` / `/maps/place/`), looked up;
  3. typed text, looked up;
  4. the booking form's address, looked up.
- The lookup is in `services/geocode.js`: Google Geocoding when `GOOGLE_MAPS_API_KEY` is set, otherwise Nominatim. Answers are limited to Thailand and cached for 24 h. The quote response carries `location.label`.
- **Calculator (`/quote/`).** The box takes a link or typed text and shows the place it priced to in green. The location-refused and place-not-found messages are rewritten in TH and EN. The pop-up iframe has `allow="geolocation"`.
- **Owner, optional:** set `GOOGLE_MAPS_API_KEY` on Render (aj-line-oa-bot) for better Thai place matching. It works without it, using OpenStreetMap.

## 2026-10-02 — Cancel button on Console Pending and ID Pending (Delivery App `73c5b04`, Bot `a3979ee`)

- Each request has a red "ยกเลิกรายการ" button next to Confirm. It asks first and makes no booking.
- **Console Pending:** writes "ยกเลิก" into the request log's สถานะ column (`POST /api/console-pending/cancel`, checked against the Rental ID). A paid request is warned that cancelling refunds nothing.
- **ID Pending:** the bot's new `{action:'cancel'}` sets status `cancelled`. The list skips it; the Gist is not touched.
- Nothing is deleted. To undo, clear the status cell in the sheet.
- **Fixed with it:** DA's ID Pending had only seen PS5 requests since the platform split. It now asks for both lists and groups by console and ID number. Confirming a Switch request writes `aj-switch-game-id-data.json`.

## 2026-10-02 — Late-order delivery times (Delivery App `f972103`)

- Booking 548 got 22:00 for delivery and return. `deliveryTimeFor` in `deliveryTiming.ts` now applies the shop's rules:
  - after 22:00, and through the night until 06:00: 13:00;
  - from the cutoff up to 22:00: 10:00;
  - 19:00–19:59, before the cutoff: +1 h;
  - otherwise: +3 h for a console with games, +1 h for a headset or wheel, rounded up to the half hour, not before 10:00.
- The return keeps the same time of day.
- The cutoff is read from the bot's `booking-settings` (set in the index Admin) and cached for 5 minutes. It is capped at 20:00 and falls back to 20:00 when it cannot be read.
- Assumed and needs the owner's OK: orders between 00:00 and 05:59 count as "after 22:00", so 13:00.

## 2026-10-02 — Game picker opens once (website `1225367`)

- **Cause.** Opening the picker still flashed. The booking page sends AJ_PICKER_OPEN on frame load, again at +500 ms, and on AJ_GAME_READY. The picker's safety net (`forceRenderPicker`) repeats each request at 30 and 180 ms. Every request ran `openPickModal`, which wiped the grid to the "choose a console" prompt, and then redrew it: 15 renders and 2,671 covers created per opening.
- **Fix in game_index.html:**
  - `isRepeatPickerOpen` dedupes identical requests (same console, games, language, mode and dates) while games are showing, within 4 s.
  - `openPickModal({platformPending})` skips the prompt.
  - `closePickModal` resets the dedupe.
  - `refreshPickerAfterCatalog` redraws in place when the Gist catalogue lands, and ticks the booking's games that were unknown at open.
- **Fix in index.html:** `closeGamePicker` posts AJ_PICKER_CLOSE.
- **Result:** 2 renders and 383 covers per opening, none thrown away. A game picked while the requests were still arriving used to be wiped by the next request and is now kept.
- `gamePickerVersion` is now `20261002-2`.

## 2026-10-02 — Pictures no longer flash (website `b1ab684`, `9360e11`)

- **Cause.** Every render set `innerHTML`, which recreated every `<img>`. The page renders several times as data arrives (Gist, availability, reviews, board games), and the picker re-rendered its grid on each pick.
- **Fix.** `patchHTML(host, html)` morphs in place, in both `index.html` and `game_index.html`:
  - children are keyed by `data-key` / `data-id`;
  - an image whose src is unchanged is never touched.
- **Applied to:** the landing rails, home cards, console grid, all-devices pop-up, booking option rows (payment logos), order page, and the picker grid and list.
- **Rule for future work:** a host updated with patchHTML must not bind listeners to its children on each render; use one delegated listener on the host. The landing rails now do this (`bindBeforeRentDiscoveryClicks`).
- The device rail resets its scroll only when the type filter changes.
- `pickBrokenImages` stops a patch from bringing back a broken cover.
- `gamePickerVersion` is now `20261002-1`.
- **Measured:** landing page, 3 re-renders: 75 images recreated before, 0 after. Picker, 3 taps: 813 before, 0 after.

## 2026-10-02 — ID rental message: ครับ/ค่ะ and no-refund note (website `4c414ad`)

- The message copied from `/ajgameid/` and `/ajgameid/switch/` greets "สวัสดีครับ/ค่ะ" and closes "...ให้หน่อยครับ/ค่ะ".
- It ends with the shop's terms: "⚠️ หลังชำระเงินแล้ว ทางร้านขอสงวนสิทธิ์ไม่คืนเงินครับ แต่สามารถเปลี่ยนไอดีเกมอื่นแทนได้ ...". The English message carries the same note.
- Removed the dead builders `buildMessage` and `handleLine`. `handleLineShare` is the only place the message is built.

## 2026-10-02 — A failed delivery price no longer stops a payment; gold calculator button (website `d6b87fc`, `386b1b9`; Bot `7bad28c`; Delivery App `ee1614e`)

- **Incident.** A customer could not pay: the order-page button stayed on "รอราคาค่าส่ง". Payment was hard-locked until Lalamove returned a live price. Any failure locked the button with no way forward: a Lalamove error, a map link with no pin, or a slow server. The retry text sat far up the page. The exact cause for this customer is unknown: no logs are reachable from here (Render logs and `.env` are not in this environment).
- **Website.**
  - The page retries once quietly.
  - After that, the button reads "ชำระเงิน · ค่าส่งจ่ายตอนรับเครื่อง" / "Pay now · delivery fee later" and works. A note right above it gives the reason and offers retry and "ใช้ตำแหน่งปัจจุบัน".
  - The booking carries `deliveryPending: true` and a cost line "ร้านแจ้งยอด ชำระตอนรับเครื่อง".
  - The quote request now sends `rentalCode` and `attempt`.
- **Bot.**
  - `/api/delivery/quote` alerts the admin on LINE when an order-page quote fails: no pin, Lalamove error, or not configured. It waits for the page's retry and fires once per rental per 30 minutes. The quick-quote page never triggers it.
  - The payment notice gets a line "⚠️ ยังไม่ได้คิดค่าส่ง".
  - `deliveryPending` is in PAGE_PRICING_FIELDS.
- **Delivery App.** Console Pending shows a red "ยังไม่ได้คิดค่าส่ง" tag, a note, and a red empty delivery-fee field (`orderDetails().deliveryPending`).
- **Calculator button.** Gold on the cards and in the all-devices header, with a hint under the label ("รู้ยอดรวมก่อนจอง" / "See the total before booking"). A shine plays three times and is off under reduced motion. On phones the pop-up title gets its own row.
- **Stack inventory** (Thai): https://claude.ai/artifact/V5mQhRXthaaUGkUHTL9DtW
- **Owner decision pending:** the Delivery App backend is on Render **Free** and sleeps after about 15 minutes. The website's rental-code request then times out at 12 s and falls back to a local code, and the app's timed jobs pause. Recommend Starter, like the Bot.

## 2026-10-02 — Nintendo Switch game ID list at /ajgameid/switch/ (website `5caa8eb`, Bot `f817e57`)

- New page https://ajgamerental.com/ajgameid/switch/ works like the PS5 list. It starts with one sample ID, Mario Kart 8 Deluxe, with a placeholder cover. **Owner:** add the real games in its admin (`?admin=1`). The first save from that admin creates `aj-switch-game-id-data.json` in the same Gist. The page reuses the GitHub token already saved for the PS5 list in that browser.
- The Switch page is **generated** from `ajgameid/index.html` by `node scripts/build-switch-id-page.mjs`, so never edit it by hand. After any change to the PS5 page, run the script; `tests/ajgameid-switch.test.mjs` fails until you do.
- Both lists number their IDs from 1, so requests are now kept apart:
  - The ID Pending sheet has a `platform` column (R). Blank means PS5.
  - `GET /api/id-pending?platform=switch` returns only Switch requests; without the parameter it returns PS5 only.
  - The customer's LINE card has a new "เครื่อง" row.
- A Gist pull now reads only the named file. Before, it fell back to any JSON file.
- Each page has a PS5 | Nintendo Switch switcher at the top.
- **Owner to check:**
  - Switch help text for ไอดีร้าน / ไอดีลูกค้า (Nintendo Account, own user, saves; one console at a time).
  - Step 6 of "วิธีการแจ้งเช่าไอดี", which now says the shop will guide the sign-in in the chat. It replaces the PS5 QR video; send a Switch video if you want one.
  - The rent-step screenshots are shared with the PS5 page.
- Not verified on a real LINE device: LIFF on `/ajgameid/switch/`. It works if the ID-rental LIFF endpoint is `https://ajgamerental.com/ajgameid` (a path prefix). Without it, the page falls back to copying the message.

## 2026-10-02 — Quotation: "x 3 วัน", green notes first, notes in the message (Delivery App `451e08e`)

- Item lines now read "จำนวน N เครื่อง x D วัน", and accessories read "x D วัน".
- Green customer-note rows go first, above the delivery note. Red rows stay after the standing notes.
- `customerNoteMessageLines` adds `✅line✅` (green) and then `❌line❌` (red) to the copy text right under the delivery line, in TH and EN.
- The form labels are prefixed with 🔴 / 🟢.

## 2026-10-02 — Quotation green note; notes one row per line (Delivery App `0738518`)

- QuotationFormModal has a new field `customerGoodNote` ("ขึ้นเป็นตัวเขียว"). It passes through the route, the service and BuiltQuotation.
- `rentalItemRows` writes every line of each note as its own `** line **` row and returns `customerNoteRows[]` (red) and `customerGoodNoteRows[]` (green). The green rows are formatted on both the quotation and the invoice sheets. Test: test:quotation-notes.

## 2026-10-02 — LIFF quote send fixed; step-1 calculator button removed

- The LIFF app now reads `?qq=` first, before `bootstrapLiff`, and stores it in sessionStorage as `ajQuickQuote` so it survives login. It shows a full-screen `#quickQuoteScreen` (sending / sent / failed) over the contract form and sends right after LIFF init. Texts come from `quickQuoteTexts()`, a function, because the screen draws before later constants exist. Script version is `20261002-quick-quote-2`.
- The step-1 "คำนวณค่าเช่า" button is removed. The calculator stays in the menu, on device cards, in the all-devices pop-up and at ?quote=1.

## 2026-10-02 — Switched-off announcement no longer reappears

- Cause: `DEFAULT_ANNOUNCEMENT` had `enabled: true`, and `loadSiteAnnouncement` fell back to it whenever the Bot did not answer (cold start or network). The flood notice came back even though Admin had turned it off.
- Fix: the default is now `enabled:false` and is used only to pre-fill the admin form. `loadSiteAnnouncement` returns null when the Bot's answer is unknown, and `applySiteAnnouncement(null)` closes the notice. Test: tests/announcement-off.test.mjs.

## 2026-10-02 — Device card buttons aligned; card "เช็คคิวและจอง" opens the calendar

- `renderConsoleGrid` wraps the games, calculator and book buttons in `.con-actions` (`margin-top:auto`). Before, only the book button had it, which left gaps on short cards.
- `startBookingWithCalendar(consoleItem, bundleId)` is shared by the card's book button and the calculator's `AJ_QUOTE_BOOK`. It selects the device, sets step 1, leaves the before-rent page and calls `openCalendar("start")`.

## 2026-10-02 — Greeting-button statistics on /analytics (Bot `9e454fd`)

- `greeting_button_clicked` is posted by aj-detached-omnichannel-bot when a customer taps a button on the daily greeting (LINE/Messenger). It is accepted and excluded from the website figures (`isGreeting`).
- `aggregateAnalytics().greeting = greetingSummary()` returns:
  - totals: clicks, customers, line, messenger;
  - buttons: one row per id, label = the newest `content`, sorted by clicks;
  - days: one row per Bangkok date.
  No button ids are hard-coded.
- /analytics has a new tab "💬 ข้อความทักทาย" with the metrics, a table of buttons (labels escaped with esc()) and a per-day chart. Test: test/greeting-analytics.test.js.

## 2026-10-02 — Calculator on every device card; quote sent to the shop via LIFF

- Device cards (`renderConsoleGrid`, so both the main page and the all-devices pop-up) show `data-card-quote` when the device is bookable, which calls `openQuotePopup("card", id)`. The quote page accepts `?device=` or the postMessage `AJ_SET_DEVICE` and selects that device unless it is closed.
- The LINE button now points to `https://liff.line.me/<LINE_LIFF_ID>/?qq=QQ-XXXXXX&lang=…` (`target=_top`, liffId read from the Bot's `/api/config`). If the id is unavailable it falls back to the old oaMessage text.
- The LIFF app (`public/liff/app.js`): `quickQuoteHandoffCode` / `sendQuickQuoteViaLine` log in if needed, then POST `{code, lineAccessToken}` to `/api/quick-quote/line-send` and close the window.
- Bot: `getVerifiedLineProfile`, then push `quickQuoteFlex` to that userId (deduped per user+code), then `markQuickQuoteSent`, then `notifyAdmin` with the display name and masked id. The LIFF script version is now `20261002-quick-quote`.
- Assumes the LIFF endpoint is the existing `/liff/` app (same as the contract LINE hand-off).

## 2026-10-02 — Calculator button in the all-devices pop-up

- `#allConsolesQuote` sits in the `#allConsolesModal` header (before "คัดลอก URL") and calls `openQuotePopup("all_consoles")`. The calculator opens on top of the list, and closing it returns to the list. Booking from the calculator closes both pop-ups and opens the queue calendar.

## 2026-10-02 — Calculator: one name; booking opens the queue calendar

- The menu, the step-1 button, the pop-up title and the quote page title all say "คำนวณค่าเช่า" / "Rental calculator". "คำนวณค่าเช่าคร่าวๆ" is gone from index.html.
- `AJ_QUOTE_BOOK` handler: `selectCalcConsole` + bundle, `state.calc.step = 1`, then `setBeforeRent(false, {startGuide:true, scrollTo:false})`, scroll to `#calculator`, then `openCalendar("start")`. This works from the before-rent page as well.

## 2026-10-02 — Rental calculator: same-page booking, ?quote=1, menu "คำนวณค่าเช่า"

- In the pop-up, "เช็คคิวและจองเครื่องนี้" postMessages `AJ_QUOTE_BOOK` (consoleId, bundleId) to the parent. The parent accepts it only from `#quoteFrame`, closes the pop-up, runs `selectCalcConsole` and sets the bundle, then scrolls to step 1. On the standalone /quote/ page the link opens in the same tab (no `target=_blank`).
- `https://ajgamerental.com/?quote=1` (or `#quote`) opens the pop-up on load. The pop-up has `#quoteCopyUrl`, which runs `copySectionUrl("quote")` and gives `?quote=1&lang=…`.
- The menu item is now "คำนวณค่าเช่า" / "Rental calculator". The step-1 button and the pop-up title still say "คำนวณค่าเช่าคร่าวๆ".
- New event `quick_quote_popup_booked` (allowed on the Bot).

## 2026-10-02 — Balance payment no longer creates a booking; quick price pop-up on the booking page (Delivery App `1783a35`, website, Bot)

- Booking 547 cause: the balance for 545 confirmed the same customer's old, never-booked request (16–19/09) as a new booking, and a card was sent.
  - `confirmConsolePendingByRentalCode` now returns `stale` for a request whose return date has passed, and the payment is parked as `stale_request`. `resolveRentalCodeForPayment` skips such requests.
  - `resolveRentalForPayment` first checks `openBookingForBalance`: the one open booking whose transferBeforeDelivery or cashReceive equals the amount.
  - A rental code on the payment that has no booking gives way to that balance (audit `redirected_to_balance`).
  - Test: `npm run test:payment-not-new-booking`.
  - **Booking 547/548 must be cancelled by hand.**
- Booking page: "🧮 คำนวณค่าเช่าคร่าวๆ / Quick price check" sits first in the menu and in the step-1 header beside the rental-steps button.
  - It opens `#quoteModal` with an iframe of `/quote/?embed=1&src=web&lang=…`. The TH/EN switch uses postMessage `AJ_SET_LANG`, so filled-in values are kept. It closes with ×, Esc or a click outside.
  - The `quick_quote_popup_opened` event (value menu/step1) is shown on /analytics.

## 2026-10-02 — Quick quote moved to ajgamerental.com/quote/ (website `fc6da56`, Bot `4f99de1`)

- The page now lives in this repo at `quote/index.html`, so the URL is **https://ajgamerental.com/quote/** (add `?src=line|messenger|whatsapp|web`). It calls the Bot (`API = https://aj-line-oa-bot.onrender.com`) for `/api/delivery/quote`, `/api/queue-closures`, `/api/quick-quote` and `/api/analytics/event`; `/api/quick-quote` was added to the Bot's CORS list.
- The old Bot link `/quick-quote/:key` 301-redirects to the new URL, keeping `src` and `lang`. Bot `public/quick-quote/` is removed, and the page tests moved to `tests/quick-quote-page.test.mjs`.
- Devices are listed in the booking page's order: `BRAND_ORDER`, then `RANK` (a test checks that it equals index.html's `consoleRank` list), then the higher rate.
- A device whose Ready Date is in the future, or whose queue is shut in Admin → ปิดคิว (a closure with no reopen date), is shown disabled as "⛔ … - พร้อมวันที่ DD/MM/YYYY" or "ปิดคิวในช่วงเวลานี้", and opens by itself. Bundles that are not ready yet are disabled the same way.

## 2026-10-02 — Delivery card balance bigger; quick quote answered on LINE with a Flex card; readable copy text (Delivery App `9575897`, Bot `fa8758b`)

- Delivery card (`deliveryMessage.ts` `balanceBlock`): the amount to pay on delivery sits in a tinted box with a bold label, the amount in 3xl red, and a one-line instruction. Applies to bank, cash and card/e-wallet.
- Quick quote → LINE:
  - The page puts a code `QQ-XXXXXX` on the last line of the oaMessage text. Pressing the button POSTs `/api/quick-quote`, which saves the quote in memory and in the "Quick Quotes" sheet (columns: Quote ID, Created At, Language, Source, Device, Days, Total, Quote JSON, LINE User ID, LINE Sent At).
  - The LINE webhook finds the code (`quoteCodeIn`) and replies with `quickQuoteFlex` (quick-quote-card.js), built from the saved copy. It writes the sender's userId to the row, notifies the admin, and keeps the message from Dialogflow.
  - An unknown code is retried once after 2.5 s, then the message is forwarded as usual.
- Copy / LINE text has sections (💵 rental + deposit, 🚚 delivery), one emoji per line, the total between rules, then 🎁 the discount line and 📅 the booking link. Copy adds ℹ️ and the note.

## 2026-10-02 — Booking card cost labels wrap (Delivery App `3262474`)

- `costBox` in bookingConfirmFlex.ts: every label has `wrap: true` (before, only the bold ones did), so long labels such as "ค่าประกัน (Bundle PS5)" and "📦 เช่าพร้อม Logitech G29" no longer end in "...". The amount stays on the first line (`gravity: 'top'`).

## 2026-10-02 — PS5 bundle: second device as its own booking; quick-quote discount note (Delivery App `6d20c8d`, Bot `323cf75`)

- A PS5 booking with a bundle gets a second booking on the partner device (G29 / PSVR2 / PS Portal). It is a clone with the same customer, phone, dates, times, places and address, plus a new Booking Log column **"Bundle Parent ID"** set to the PS5 Booking ID (header auto-created). Code is in `bundlePartnerService.ts`. `BookingService.syncBundlePartnerOf` runs from `addBooking` (when a bundle is set) and from `writeBookingRow` (when either side has a bundle):
  - it creates the second booking, mirrors changes, cancels and un-cancels it, switches the device when the bundle changes, and releases it when the bundle is removed;
  - it works one parent at a time, so the second booking is never created twice;
  - `deleteBooking` removes it too (bottom-up), and `setDone` marks it done with the PS5 booking.
- No money on the second booking: `bookingCharges` returns zero for it, and `FinanceService.upsertEntryFromBooking` skips it. Its sheet **Rental Fee cell still shows the formula's partner-device price**; ignore it.
- The customer never sees it. `sendBookingConfirm` refuses it (`bundle_partner`). `withoutBundlePartners` filters it out of My rental, customerActions, customerRentalChange, paymentRentalResolver, game selection, LINE identity, contract lookup/signed, profileToBookings, fraud, analytics, agentTools, paidBookingLine, rentalChangeService and consolePending.
- The driver's queue already groups same customer, date and type into one job ("PS5-2, G29").
- Queue checks:
  - `conflictFor` ignores the edited booking's own second booking.
  - `findUnitForDates` and `startDayOptions` require the partner device to be free.
  - Extension `maxDays` takes the tighter of the PS5 and partner-device queues.
- App: the second booking shows "📦 Bundle ของ #545 · ยอดเงินทั้งหมดอยู่ที่ #545" with no customer buttons.
- Existing booking 545 gets its second booking on its next edit with the bundle selected.
- Quick quote: a green line under the total, "🎁 ลูกค้าเก่าลด 10% · รีวิวลดเพิ่ม — ยืนยันสิทธิได้ตอนกดจอง" (EN too), also included in the copied and LINE text. No tick boxes.

## 2026-10-02 — Confirmation email: grand total, vehicle, highlighted payment rows (Bot `7c4ae88`)

- `rentalChargeLines` (rental-lookup.js): "ค่าจัดส่งไป-กลับ (รถยนต์/มอเตอร์ไซค์)" from `deliveryQuote.serviceType`, then "ยอดรวมทั้งหมด / Grand total" = rental after discounts + deposit + delivery paid + payment fee.
- rental-confirmation.js `ROW_STYLES`: grand total grey and bold; payment status green (orange when unpaid); balance red and the largest. `paymentStatusRows` rows carry a third element, the style.

## 2026-10-02 — Bundle on the confirmation card; no-ID deposit ฿10,000 / ฿15,000 everywhere (Delivery App `939e748`, Bot `406f685`, website `25178a8`)

- Booking 545 (PS5 + Logitech G29) was confirmed as a bare PS5: ฿1,200 rent and a ฿2,000 deposit, while the balance (฿4,771) already carried the pair's ฿450 and ฿3,000 deposit. Cause: a request filed from the payment webhook (`createPendingFromPayment`) kept only the name and phone. It now keeps the website's rental (`orderFromPayment`: costs, bundleId(s), extras, discounts, …; no identity fields). Paid ledger items read it too. `findBundleByWebsiteId` maps `ps5_g29`→g29, `ps5_vr2`→psvr2 when no cost line names the partner. Card deposit label: "ค่าประกัน (Bundle PS5)" / "Deposit (PS5 bundle)". Test: `npm run test:bundle-from-payment`.
- Booking 545 itself is not fixed by this: the shop has to edit it (tick the bundle) or resend after editing.
- No-ID rule, now one rule in all three repos: under ฿4,000 → ฿10,000, ฿4,000 and up → ฿15,000, any PS5 bundle → ฿15,000; ≥฿10,000 is left alone (already stepped up). Bot `noContractDepositAmount(base,{bundle})` + `isBundleRental`; DA `noContractDeposit(base, bundle)` in backend and BookingLogScreen; website old flow uses the same rule. Active no-ID bookings in the Delivery App now show the new figure.
- Pre-existing DA test failures, not from this change: test:header-guard, bind-rental-code, sheet-write-race (need live Sheets), flex-ledger (blacklist-check version gate).

## 2026-10-02 — PS5 + Logitech G29 delivered by car; padlock warning line break (website `79aadaa`, Delivery App `ba58566`, Bot `8672087`)

- Website step 3 delivery quote: `deliveryNeedsCar()` counts the chosen PS5 bundle (PS5 + Logitech G29 → `hasLargeItem` → Lalamove CAR). The quote key includes `bundleId`, so changing the bundle quotes again. The quick-quote page already sent the bundle name; now covered by a test.
- Return-day card (`reminderFlex.ts`): "⚠️ หากรหัสแม่กุญแจถูกเปลี่ยน / จากการใช้งานหรือระหว่างขนส่ง" (EN: "…is changed / during use or during transport"). Before, LINE wrapped "งาน" onto a line of its own.

## 2026-10-02 — Quick quote: book/LINE buttons, stats on /analytics, rate limit; PS5 bundle no-ID ฿15,000 (Bot `31dc2fb`, website `c8d3430`)

- Quote page buttons: "เช็คคิวและจองเครื่องนี้" opens `https://ajgamerental.com/?consoleId=<id>&lang=..&utm_source=quick_quote`; "ส่งราคานี้ให้ร้านทาง LINE" opens @ajgame (`line.me/R/oaMessage/%40ajgame/`) with the quote typed in.
- Channel tag: add `?src=line|messenger|whatsapp|web` to the link given out on each channel.
- Events: `quick_quote_opened/calculated/delivery_failed/book_clicked/line_clicked/copied` go to the analytics sheet. `/analytics/` has tabs "🌐 เว็บไซต์" and "🧮 หน้าคำนวณราคา" (devices, days, channels, add-ons, delivery fees, vehicles, failures, actions by device). Website stats leave these events out.
- `/api/delivery/quote`: 30 per 15 minutes per IP → 429.
- No identity verification + any PS5 bundle → deposit ฿15,000 (quote page and website `calcSummary`/badge).
- Open: Bot `no-contract.js`/`line.js` and the Delivery App `noContractDeposit` still use 5,000/8,000, while the website charges 10,000/15,000. Waiting on the owner. Also waiting: whether to add returning-10%/review tick boxes to the quote page.

## 2026-10-01 — Quick quote: no identity verification (Bot `8779cde`)

- Tick box "ไม่ยืนยันตัวตน / No identity verification" (shown once a device is chosen): the deposit becomes ฿15,000 when the normal deposit is ฿4,000 or more (bundles included), else ฿10,000 — the website's unified-flow `noContractDeposit`. The hint shows "ค่าประกันเพิ่มเป็น ฿X (ปกติ ฿Y)"; the summary line reads "ค่าประกัน ไม่ยืนยันตัวตน". The old greyed no-ID row is gone.
- Bot tests green; headless TH/EN: PS5 ฿2,000 → ฿10,000, PS5+G29 ฿4,000 → ฿15,000, untick restores.

## 2026-10-01 — Quick quote: After Work, accessories, PS5 bundles, current location (Bot `d3f4773`, `0b8228a`, `992df84`)

- After Work 3 Nights: for 3 days on a device whose rate has a promo price (300→777, 350→888, 400→999, 500→1,299), a tick box "เริ่มเช่าวันจันทร์หรืออังคาร / Starts on a Monday or Tuesday" applies it as its own discount line. Not on a bundle rate.
- Accessories as on the booking site (`extrasForConsole`): Switch extras built in (side extras after "extra controllers" on Switch 2), catalogue `rentalAccessories` by device, the dock as a flat charge per rental. PS5 `rentalBundles` replace rate/weekly/deposit; a G29 bundle asks Lalamove for a car; add-ons count as a second item for delivery.
- "📍 ใช้ตำแหน่งปัจจุบัน / Use my current location" fills the map link from the phone and prices the delivery at once.
- Returning 10% / review discounts: not added — recommended as plain tick boxes without verification, awaiting the owner.
- Bot 491/491; headless TH/EN: PS5+G29 7 days ฿4,000 + deposit ฿4,000 + car; Switch 2 extras; Viture dock ฿200 flat; location → quote.

## 2026-10-01 — Quick quote: private rough-price page (Bot `65485a5`)

- `https://aj-line-oa-bot.onrender.com/quick-quote/q7Hk2mVx9Rt4Wp` (unlisted; `QUICK_QUOTE_KEY` on Render replaces the key; wrong key → 404; noindex). Not linked from the website or the Delivery App.
- Choose a device (website catalogue from the gist, same defaults as `normalizeConsole`), days (3/7/14/30 chips, 3-day minimum) and a Google Maps link → rental (monthly/weekly/daily, as `rentalCost`), deposit, no-ID deposit (฿10,000/15,000, shown greyed), Lalamove round trip via `/api/delivery/quote` (fare, AJ discount, pay; car for G29), total. No queue check, promotions, discounts or accessories. TH/EN switch, "copy the quote" text for chat.
- Bot 489/489; headless TH/EN: PS5 7 days ฿2,500 weekly, 30 days ฿6,500 monthly, <3 days blocked, delivery rows.

## 2026-10-01 — Same-day cutoff editable in Admin (website `387bdd5`)

- Admin → ปิดคิว now starts with "เวลาตัดรอบเช่าวันเดียวกัน / Same-day cutoff": a time field + save. Stored on the Bot as site content `booking-settings` = `{"rentalCutoffTime":"HH:MM"}` (generic `/api/admin/site-content/:key`, no Bot change), read on every visit (`loadBookingSettings`) and cached in localStorage (`aj_rental_cutoff_v1`) for the next visit. Default 18:00 when never set. The calendar, the queue gate and the notice "หลัง HH:MM น. เริ่มเช่าได้วันถัดไป / After HH:MM, choose tomorrow or later." follow it.
- Website 197/197; headless: a saved 10:30 is loaded and applied.

## 2026-10-01 — Payment page faster and fuller; floating button gone; cutoff 18:00; clickable contacts in emails (website `897397c`, Bot `98a58e4`, Bot `1d438af`)

- Slow "กำลังโหลดรายการเช่า…": `/api/rentals/payment-page` and `/payment-page/link` read Console Pending directly and wait at most 1.5 s for the Apps Script history mirror (`rentalForPayment(code, { forPage: true })` → `fetchBookingForPage`). A cold Render start can still add time.
- Payment page "สินค้าที่เช่า" lists the device's own detail lines (2 controllers, cables, game count…) from the catalogue, then accessories/games, as the order page does.
- The floating "เช็คคิว & คำนวณค่าเช่า" button (bottom right on scroll) is removed (`updateFloatButton` is a no-op).
- Same-day cutoff: one setting `rentalCutoffTime` (website) = "18:00" (was 20:00), used by `rentalCutoffPassed` and the notice "หลัง 18:00 น. เริ่มเช่าได้วันถัดไป / After 18:00, choose tomorrow or later." Not yet editable from Admin — the next step is a site-content key read into that variable.
- Emails (Bot `1d438af`): 081-624-4715 → tel:+66816244715, LINE @ajgame → https://lin.ee/5GGXU1T, contact@ → mailto:, in the confirmation / pay-later / identity-update emails and the My rental change email.
- Bot 487/487, website 197/197; headless: payment page item lines TH/EN, no float button.

## 2026-10-01 — Pay-later email waits 15 minutes, sheet-backed (Bot `eb184f9`, website `cc9ed38`)

- `/api/rentals/pay-later` (called by the order page after step 3 + live delivery price) now queues instead of sending: a row in the new sheet tab **Pay Later Emails** (Rental ID, Email, Language, Created At, Due At, Status, Sent At, Attempts, Note), due 15 minutes later. The Bot works the queue every minute (`pay-later-queue.js`) and reads pending rows back at start-up, so restarts/deploys lose nothing.
- At the due time it sends only if still unpaid: skipped when paid (server memory or the stored record — Beam, LINE slip), when the request is cancelled, or with no email. Statuses: sent / skipped_paid / skipped_cancelled / skipped_no_email / failed (3 tries, 5 min apart; the shop can still send from Console Pending). "Confirmed" in the request sheet is not a skip — it only means the contract was finished.
- Note under the pay button: before sending "หากยังไม่สะดวกชำระตอนนี้ ร้านจะส่งอีเมลพร้อมรายละเอียดและลิงก์ชำระเงินให้ภายใน 15 นาที (email)" / "Not ready to pay now? AJ will email you the details and a payment link within 15 minutes"; if it was already sent, the "ส่งให้แล้ว / has emailed" wording.
- The Delivery App's preview → send stays immediate (and the queued one then counts as already sent).
- Bot 484/484 (`pay-later-queue.test.js`: not before 15 min, once, paid → skipped, restart reload, retries), website 194/194.

## 2026-10-01 — Pay later without a button; queue pop-up on the link; shop preview (website `91e849f`, Bot `5975ea7`, Delivery App `54fd13b`)

- The "ชำระภายหลัง / Pay later" button is removed. After "ยืนยันและไปหน้าชำระเงิน", once the live delivery price is in and the Console Pending row with it is written, the page asks the Bot to send the pay-later email (`maybeSendPayLaterEmail`, once per Rental ID — the Bot refuses a second automatic send even after a reload). The Bot's held copy of the rental now follows the page's re-upserts (`pricingFieldsOf`), so the email and the payment page carry the delivery fee. No email if the delivery price never loads (the customer cannot pay then either).
- Under the pay button, once sent: "สามารถชำระเงินภายหลังได้ ทางร้านส่งอีเมลพร้อมรายละเอียดและลิงก์ชำระเงินให้แล้ว (email)" / "You can also pay later. AJ has emailed the details and a payment link to …".
- Email, under the payment link: "เมื่อกดลิงก์ ระบบจะเช็คคิวว่างอีกครั้ง หากคิวเต็มแล้วจะมีข้อความแจ้งเตือน" / "When you open the link, the queue is checked again. If the dates are no longer available, you will see a notice."
- Payment page (`?pay=`): the queue is checked as soon as it loads; taken dates → pop-up "คิวช่วงนี้ไม่ว่างแล้ว / These dates are no longer available" with "ติดต่อร้านทาง LINE", and the pay button is disabled. The same pop-up if the queue fills at the moment of paying (hold conflict).
- Delivery App Console Pending: the 📧 button opens a preview (recipient, subject, total, pay-now per method, payment link, full email text, "sent before" warning) with ยกเลิก / Cancel and ยืนยันส่ง / Send (sends even if sent before). Bot signed `/api/integrations/delivery-app/pay-later-preview`.
- Verification: Bot 478/478, website 194/194, Delivery App tsc; headless Chromium: queue full TH/EN → pop-up + disabled button; queue free → hold → link call → redirect. The Delivery App preview panel was not rendered in a browser.

## 2026-10-01 — Pay later: summary email + private payment page; payment status on the paid confirmation (website `b3e67ba`, Bot `3ce4131`, Delivery App `3835a02`)

- Order page: "ชำระภายหลัง — ส่งลิงก์ชำระเงินทางอีเมล / Pay later — email me a payment link". It saves the rental exactly as the pay button does (agreement filed under the Rental ID, Console Pending upsert) but holds no queue and charges nothing, then `POST /api/rentals/pay-later {contextToken}`. The note "หลังยืนยันยอดชำระ Delivery App จะย้าย… / After payment is confirmed, Delivery App creates…" is removed.
- Pay-later email (Bot, TH/EN): same layout as the confirmation — summary + itemised charges, "สถานะการชำระเงิน: ยังไม่ได้ชำระ / Payment status: Not paid yet", button "ทำรายการชำระเงินต่อ / Continue to payment" → `https://ajgamerental.com/?pay=<Rental ID>&t=<token>` (HMAC `pay:` purpose, 400 days, does not open My rental). No PDF, no My rental, no identity link. Resend guard 10 min. Recorded as `paymentPendingEmailSentAt`.
- Payment page (website `?pay=`): rental as quoted, read from `POST /api/rentals/payment-page` (cache or Console Pending), same picker (reservation ฿200/EN ฿1,000, or full by bank / card +3.50% / e-wallet +2.95%; no Wise). Pay → queue check (`ensureBookingHold` with the rental's console/dates; `consoleId`/`startIso`/`endIso`/`bundleId` now in `bookingStructured`, older rows matched by name) → `POST /api/rentals/payment-page/link {token, method}`: the Bot computes the amount (`paymentPlan`, `expectedBeamAmount`), saves paymentOption/upfront/onDelivery/total on the rental, returns the Beam link (normal payment-success flow).
- Paid confirmation email (with the agreement PDF) adds "สถานะการชำระเงิน: ชำระเงินแล้ว (ยอดเต็ม|ยอดจอง) ยอด X บาท" and "ยอดคงเหลือ: Y บาท" when a balance is left / "Paid (full amount|reservation) THB X", "Balance due". Reservation vs full from the Beam method (`cash` = reservation).
- Console Pending sheet: columns ชื่อลูกค้า / เบอร์โทร / อีเมล / Line Unique ID added if missing and filled on every upsert (blanks never overwrite).
- Delivery App Console Pending card: shows อีเมล, and while unpaid a button "📧 ส่งอีเมลสรุปรายการ + ลิงก์ชำระเงิน" → Bot signed `/api/integrations/delivery-app/pay-later-email`. Use it for AJ-20261001-R0004 (could not be sent from the sandbox — production is unreachable from here). If the card shows no อีเมล, the request has no email in its data.
- Verification: Bot 476/476 (`pay-later.test.js`), website 192/192 (`pay-later.test.mjs`), Delivery App tsc + console-pending suites; headless Chromium 400px TH/EN of `?pay=` with the API mocked (layout, picker, credit → link call with `{token, method}` only, redirect).

## 2026-10-01 — VIP rate on extensions; Blacklistseller screening built but off (Delivery App `7493b03`/`7871994`, Bot `91f075c`)

- "เช่าต่อ": a VIP member (looked up on the Bot) extends on their VIP daily/weekly rate for the device, with no returning 10% on top (website rule); never for a bundle. Page, server quote, request and the extension card ("ค่าเช่าราคา VIP") follow. Everyone else unchanged. Preview `/c/extension?demo=1&vip=1`. `test:extension-pricing` 26/26.
- Blacklistseller (paid credit) — OFF until `BLACKLISTSELLER_ENABLED=true` + `BLACKLISTSELLER_API_KEY` on the Bot's Render. When on, every identity submission (booking flow photos, and verify-later) runs: idcard-summary (Thai 13-digit ID; passports by name only) and fullname-summary (`fullname` + `firstname`/`lastname`), plus earlier rentals with AJ from the contracts sheet (same ID, phone or full name). Result → email/Telegram/Discord ("🚨 พบรายงานใน Blacklistseller" / "🛡️ ผลเช็คตัวตนผู้เช่า", ID masked), logged in tab "Blacklistseller Checks", forwarded to Delivery App `/api/integrations/aj-rental/blacklist-check` → push to shop devices + Fraud Report finding when reports found (ID strong, name weak).
- Past customers on demand only: `POST /api/admin/blacklistseller/check-past` (admin token) `{limit, dryRun}` — dry run by default (lists who, no credit); skips people already in the checks tab.
- Not verified against the real API: the docs site and API are blocked from the sandbox. Field names come from the docs screenshot (`idcard`); the fullname body and the response shape are assumed — the count is read from any total/count field and the raw answer is shown when unknown. Confirm with the docs' Request Parameters / sample response before switching on.
- Bot 469/469 (`blacklistseller.test.js`), Delivery App `test:blacklist-intake` 5/5, `tsc` clean.

## 2026-10-01 — VIP prices on every booking, not only website ones (Delivery App `4463b33`, Bot `82e7329`)

- Booking 543 still showed ค่าประกัน ฿2,000: it was created before `a40a548`, and the booking form had no way to set a VIP deposit. The Edit/Add Booking form now has a "👑 สิทธิ์ VIP" section: ค่าประกัน VIP (blank = normal) and ส่วนลดราคาเช่า VIP, saved to the `VIP Deposit` / `VIP Rental Discount` columns, so the confirmation card and "คิวเช่าของฉัน" (TH/EN) follow. Summary shows ส่วนลดราคาเช่า VIP, ค่าประกัน (VIP), and the delivery discount (new field ส่วนลดค่าจัดส่ง).
- Members are looked up automatically: Bot `GET /api/vip-entitlement?phone=&lineUserId=` (HMAC of `vip-entitlement|phone|line` with `AJ_RENTAL_WEBHOOK_SECRET`); Delivery App `vipService` prices it like the website (VIP rate per catalogue id / ps5 / *, never on a bundle; deposit by normal deposit for all or ticked devices; catalogue matched by model name from the gist). The extras offer carries `vip`; a new booking or a clone is filled automatically (re-priced as dates/device change, until the shop types); a saved booking gets a "ใช้ราคา VIP ของลูกค้า" button.
- Console Pending: website requests keep the website's figures (what the customer paid); a request the website did not price (LINE chat, payment-only) looks the member up.
- A VIP rate replaces the returning 10% (backend `bookingCharges` and form), as on the website; a VIP deposit alone keeps the 10%.
- Not changed: extensions (เช่าต่อ) still use catalogue rates.
- Verification: `test:vip-charges` 36/36, Delivery App backend/frontend `tsc` clean, console-pending/confirm/my-rental suites pass; Bot 460/460. Booking form not rendered in a browser here.

## 2026-09-30 — VIP deposit and rate on the card, My rental and email; every discount itemised; wireframe (website `25d0cb6`, Delivery App `a40a548`, Bot `fe65d0b`)

- Root cause (booking 543, AJ-20260930-R0021): the Delivery App's Rental Fee and Deposit are sheet formulas from the catalogue, and nothing carried the VIP rate or VIP deposit (฿1,000) from the website, so the card and My rental showed catalogue prices. The website's costs also showed the VIP price as "ค่าเช่า" and then subtracted the VIP discount again (double-counted in the rows, total was right).
- Website: the rental row is now the list price (`regularRental`) with a "ส่วนลดราคาเช่า VIP / VIP rental rate discount" row; `bookingStructured` carries `vip.deposit` and `deliveryQuote {subtotal, discount, total, serviceType}`.
- Delivery App: new Booking Log columns `VIP Rental Discount`, `VIP Deposit`, `Delivery Discount` (created on the next schema read). `bookingCharges` takes the VIP discount off before the returning 10%, and uses the VIP deposit instead of the catalogue deposit (no-contract step-up from it). Console Pending confirm passes them on (VIP rate dropped if the dates were moved; delivery discount only if the fee is unchanged; the quote warns). Confirmation card and My rental (`costLines`) list: rental, VIP rate discount, returning 10%, each review discount, add-ons/bundles, deposit "(VIP)", Lalamove round trip, ส่วนลดค่าจัดส่ง, ค่าจัดส่งที่ชำระ — Thai and English. `test:vip-charges` 23/23.
- Bot: confirmation email money rows come from `rentalChargeLines` (website cost rows by name + rental total + deposit + delivery fare/discount/paid + payment fee), TH/EN. Bot 459/459.
- Booking 543 already exists: enter `1000` in its `VIP Deposit` cell (and any VIP rate discount) by hand; older VIP-rate requests in the log still carry the double-counted rows.
- Wireframe of the whole system in Thai (website 7 pages, Bot contract/verify/LINE cards/email, customer LINE pages, Delivery App shop pages, system map and journey, boards linked to each other): https://claude.ai/artifact/MAhsAv7eorH1A9DV5AHzp7 (private until shared from its Share menu).

## 2026-09-30 — Verify-now full step 3, return check, per-device quote prices, picker at large text (website `5386223`/`b967401`, Delivery App `c59d8fa`/`d732b10`, Bot `e619aa1`)

- Confirmation email CC: now ajgamerental2021@gmail.com only (contact@ajgamerental.com dropped — same mailbox, so every email arrived twice). Render's `RENTAL_CONFIRMATION_CC`, if set, overrides the default.
- Delivery details page: the delivery date is shown as text (hidden field keeps the value) — Safari on iPhone opened the calendar for a readonly date field. Confirm pages too.
- Website "ยืนยันตอนนี้ / Verify now" (Rental ID page, verify-later renters): the pop-up now holds the photos plus the step-3 agreement card itself (refund terms, Thai bank, English "I do not have a Thai bank account…" with full Wise details and payout choice, consent, signature). The card is moved into the pop-up and back on close (`lendAgreementCard` / `returnAgreementCard`, also in `showModal`/`closeModal`). Missing fields use step 3's messages; submit re-sends the agreement with the current refund + signature, then the photos. Headless check TH (bank, submit → agreement + identity POSTs, card back in step 3) and EN (Wise panel, 7 fields).
- Delivery App return job: closing a return first calls `GET /api/bookings/:row/return-check` (`returnCheckService`): refund (transfer + cash) ≠ booked deposit (`bookingCharges().deposit`), and return date ≠ confirmed return date. Warnings → modal "เช็คแล้ว / ยกเลิก" → the close dialog shows "ยืนยันอีกครั้ง…" before "ยืนยันจบงาน". Confirmed date: new column D `returnDate` on `Booking Confirm Sent` (written from now on), else first applied extension's `oldReturnDate`, else the request log's "วันที่คืน". Admin (canEdit) only; a failed check never blocks. `test:return-check` 8/8; frontend `tsc` clean (deps installed locally for the check).
- Quotation: "ตั้งราคาเอง" with 2+ devices → one price per device line (all units, whole rental, pre-VAT) sent as `agreedPrice`; add-ons stay inside agreed prices. Single device keeps the one total. `test:quotation-pricing` 40/40.
- Game picker at large text: LINE/Safari larger text zooms the page (iPhone 15 ≈ 260–330px CSS). `@media (max-width:360px)` stacks the picker head (title + X, buttons row, wrapping warning) and wraps consoles (no sticky "more" over names); game_index `@media (max-width:340px)` puts the footer's last button full width. Headless 393/314/262px TH/EN. The blank head in the customer's screenshot could not be reproduced exactly (no WebKit here); the overlapping rail and cut buttons were.

## 2026-09-29 — One confirmation card per booking; delivery fee on My rental; date changes follow queue and closures (Delivery App `0efcfc1`, Bot `70deb52`)

- Duplicate card (booking 542, 19:05): a paid web rental made two automatic sends — `booking_created` when the payment created the booking, and `contract_signed` when the contract made from the same payment arrived (its own marker, no check of the card marker). All automatic senders (`booking_created`, `contract_signed`, `line_link_catchup`, `paid_web_line_link`, `payment_match`) now use `onceOnly`, and `withConfirmTurn` serialises them per booking so the second reads the first's marker. The shop's manual send is unchanged (in-process lock; one Render instance).
- Duplicate email (19:06): the card and email are separate systems (card: Delivery App; email: Bot), so the card was not caused by the email. The Bot sends once per rental (`completePaidRental` guard). Two possible causes, not confirmed without logs: (a) the Bot retried from the account address after any error, including a timeout after the email had gone — now only when the Apps Script says nothing was sent; (b) the shop gets two copies: CC to contact@ajgamerental.com (an alias of the Gmail account, likely forwarding there) and CC to ajgamerental2021@gmail.com. If the two emails show the same From, it is (b): remove one CC (`RENTAL_CONFIRMATION_CC` / `BOOKING_EMAIL_CC` on Render) — owner's decision.
- My rental: "ค่าจัดส่งไป-กลับ / Round-trip delivery" between rental fee and deposit when the booking has a fee.
- Date changes: "เปลี่ยนวันเช่า / Change dates" and the proposal card's "แก้ไขวันเช่า" page show a calendar of start days (±15-day window, from tomorrow) marked ว่าง/ไม่ว่าง/ปิดคิว (Free/Full/Closed) for the current number of days (`startDayOptions`: a unit of the model free for the whole span + closure on the delivery or return day). Grey days cannot be picked; changing the number of days redraws it. Preview/commit (`quoteModification`) and proposals (`proposeStartDateChange`, reason `queue_closed`) refuse closed days server-side too. Closure rules: Bot `/api/queue-closures`, matched to the website catalogue (public gist `aj_rental_data.json`, by model name → id/type), website semantics (`queueClosureService`). If either cannot be read, nothing is blocked (logged). Not checked live from here (sandbox proxy blocks both URLs).
- "แก้เวลา/สถานที่ส่ง": date read-only, server refuses a changed date (`date_locked`) — date moves go through "เปลี่ยนวันเช่า". "แก้เวลา/สถานที่รับคืน": any day from max(today, start) to the return date; later → extension (as before); before start refused (`before_start`).
- Verification: Delivery App `tsc` clean; `test:queue-closures` 19/19 (new), `test:contract-signed` (new one-card test incl. concurrent turn), `test:my-rental-link` 110/110, `test:date-change` 51/51, `test:return-window` 23/23, `test:rental-change`, `test:paid-booking-line`; Bot 456/456 incl. new `customer-email-once.test.js`. Headless Chromium 400px TH/EN: modify calendar (demo) disables Full/Closed days and reloads on a new day count; delivery date read-only with the note; return date min/max set.

## 2026-09-29 — Rental extension priced on the whole rental (Delivery App `48f9fd0`)

- "เช่าต่อ / Extend" (Rich menu, My rental and the reminder card all open `/c/extension`) used to charge daily rate × extra days. It now prices the whole rental — days already covered (Booking Log start → current return date) + the extra days — on the booking site's rate card (`rentalTariff`: 30 days at the monthly price for ฿300/350/400/500 daily rates, then weeks at the unit's Inventory weekly rate, then days), and charges only the difference. PS4 3 days + 4 = 7 days: ฿1,500 − ฿900 = ฿600, not 4 × ฿300. The returning 10% and the payment fee still apply to that difference, so the page shows ฿540 for that example — say if the 10% should not apply to extensions.
- The day list marks choices that make the rental whole weeks or a month: "4 วัน · รวม 7 วัน เรทรายสัปดาห์" / "4 days · 7 in total, weekly rate". The rate row shows day and week prices; the summary shows "ค่าเช่ารวม 7 วัน (เรทรายสัปดาห์)", "หักค่าเช่า 3 วันเดิม", then the discount, fee and total. The shop/customer card's first money row is now "ค่าเช่าก่อนส่วนลด / Rental before discount".
- "Already covered" uses the list price, not what was actually paid (VIP or promotions are not re-read), and a unit with no weekly rate uses seven daily rates. Like the booking site, 13 days can cost more than 14.
- Verification: new `test:extension-pricing` 20/20, `test:extension-queue` 11/11, `tsc` clean; the demo page (`/c/extension?demo=1`) checked in headless Chromium at 400px in Thai and English, including switching language on the page.

## 2026-09-29 — Console Pending shows the delivery fee; names with digits caught on the page (website `35ee401`, Delivery App `b12281c`)

- Case: AJ-20260929-R0027 (PS4, 18:32) appeared in Console Pending while the renter could not get past "ยืนยันและไปหน้าชำระเงิน". Console Pending is written by design the moment step 3 is confirmed (status Pending / รอโอนเงิน), before the agreement and payment, so the shop can follow up on renters who do not finish. The renter's tries (18:32–18:44) were all before the step-3 fixes above went live (~18:45); their phone was first +66635399435 (refused then). Their name ended in "0" (ปริวัฒน์ ภิรมย์บูรณ์0): the contract takes that, but the refund account name must be letters only, so the same name there would also be refused. The signature running outside the box does not matter.
- Delivery fee: the website only fetched the live price after the order page opened, so a renter stuck at step 3 left ค่าจัดส่ง 0; and the Delivery App card always started ค่าจัดส่ง empty (and wrote it back empty on Confirm) even when the request had a fee. Now the quote starts with the agreement, the Console Pending row is written again when it arrives (`queueConsolePendingUpsert`, sequential writes, prices re-read from `bookingStructured`), and the card starts with the quoted fee.
- Step 2 refuses digits in the name ("ชื่อ-นามสกุลต้องไม่มีตัวเลข / The name must not contain numbers."); step 3 checks the refund account name with the Bot's letters-only rule ("ชื่อบัญชีต้องเป็นตัวอักษรเท่านั้น ตามที่ธนาคารแสดง"). Phones typed +66 / 0066 / 66… are sent as 0… (`thaiPhoneText`).
- Verification: website 185/185; headless Chromium with the APIs mocked: the name and account-name errors show, then with fixed names the confirm writes Console Pending twice — first total 2,900 / fee 0, then 3,028 / fee 128 after the quote — phone sent as 0635399435. Delivery App frontend has no installed toolchain here (tsc not run); the change is two lines.

## 2026-09-29 — Step 3 "บันทึกสัญญาไม่สำเร็จ" fixed at the causes (Bot `d7fb5aa`, website `c74d96d`)

- The toast "บันทึกสัญญาไม่สำเร็จ กรุณาตรวจบัญชีรับเงินคืนและลายเซ็น แล้วลองใหม่" was shown for every refusal of `POST /api/booking-context/:token/agreement`, whatever the real field. Three real causes, none about the refund account or signature:
  1. The full ID number lives only in the Bot's memory (`identityDrafts`, 24 h); today's restarts/deploys emptied it while open pages still showed "บันทึกไว้แล้ว (ลงท้าย …)", so the contract had no `idNumber`. The page now checks the saved number before sending (`ensureIdentityDraftAlive`: re-saves a number typed on the page, or `GET /api/identity-drafts/:id`); if the Bot no longer has it, the renter is taken to step 2 to type it again. No agreement request is made in that case.
  2. "ไม่ต้องการระบุที่อยู่ ตำแหน่งจากลิงก์ Google Maps ถูกต้องแล้ว" sent an empty address and the contract requires one — every such booking failed. The contract now reads "ตามหมุด Google Maps / As pinned on Google Maps" with the pin's link beside it.
  3. A phone written as +66… (11 digits), or a number from abroad on a Thai-language booking, failed the contract's phone rule. `thaiPhoneDigits` turns +66 / 0066 / 66… into 0…; a foreign number is kept as the contact (`noThaiPhoneNumber`) in either language — the schema no longer ties that flag to English (the LINE form still only offers it in English). This also fixes the verify-identity page for renters like +33….
- The toast now names the field and moves to it, in Thai and English (ID number/expiry, name, phone, email, address/Maps → step 2; console/dates → step 1; refund, signature, consent, timed-out session → step 3). The same handling applies when the agreement is re-sent at payment for a changed rental. Toasts can stay longer (`toast(msg, ms)`; these stay 5 s).
- The Bot logs `Agreement incomplete for <Rental ID>: <fields>` (field names only) so the next refusal is visible in the logs.
- Not changed: drafts are still memory-only by design (no ID numbers on disk). Which of the three hit the customer in the owner's screenshot is not known.
- Verification: Bot 453/453 (new: +66/0066/66/foreign numbers in TH and EN, pin-only address TH/EN, log line); website 182/182 incl. new `agreement-error-recovery.test.mjs`; headless Chromium 400px TH/EN: a dead draft id at step 3 → one `GET /api/identity-drafts/…` 404, no agreement POST, back to step 2 with the ID field marked and the bilingual toast; a refused `phone` → step 2 with the phone field marked.

## 2026-09-29 — Verify-identity page: faster, step-2 address, step-3 refund (Bot `d71dad7`)

- Slow "กำลังโหลด…": the page waited for the history mirror through Apps Script, then the device sheet, one after the other. It now reads Console Pending directly, waits at most 1.5 s for the history mirror, and reads devices in parallel (`fetchBookingForPage`). Submit still reads the full record.
- Rental ID / Device / Rental period (รหัสการเช่า / เครื่อง / ช่วงเช่า) on separate lines.
- Address (only when the booking has none): same as booking step 2 — postal code → subdistrict list → district and province filled in (free entry outside the list), house/building line, and the booking's Google Maps link prefilled. "ไม่ต้องการระบุที่อยู่ ตำแหน่งจากลิงก์ Google Maps ถูกต้องแล้ว / I don't need to enter an address — the Google Maps link is exact" hides the address fields; the pin becomes the contract address. The postal data is a copy of the website's `assets/data/service-area-addresses.json` at `public/assets/data/` in the Bot — update both together.
- Refund: same as booking step 3 — the refund-terms box, Thai bank (6–13 digits), and on English bookings "I do not have a Thai bank account and would like to receive the security deposit refund through Wise" with the Wise Refund Details (Full Name, Country, Currency, Bank Name, Account Number / IBAN, SWIFT, Email) and bank / email / link payout.
- Verification: Bot 449/449; headless Chromium at 390px, Thai with address, English with the pin only and Wise, English with address and Wise — all submit the expected payload.

## 2026-09-29 — My rental: missing Rental ID recovered, verify button shows (Delivery App `e805957`)

- Root cause of "no ยืนยันตัวตนเพื่อลดค่าประกัน button" on booking 541: its Booking Log row had no Rental ID (it is R0057). The verify link, like the game list and contract lookup, is keyed on the Rental ID, so none was built — and the page had no code to show either. Why that row was saved blank is not known (every creation path in the code writes it); worth checking how 541 was made.
- A running rental with no Rental ID now recovers it from the Bot's request log (`Line / WhatsApp LOGs`): same phone (from ข้อมูลจอง) and same start date, not cancelled, not already on another booking, exactly one answer (`rentalIdForUncodedBooking`). The code is written back to the booking row, so this happens once. The verify button, games and contract lookup then work.
- The Rental ID row now always leads the rental's details, above เลขที่การจอง / Booking no. ("-" when there truly is none), on the customer's page (LINE and link) and the shop preview.
- Verification: `test:my-rental-link` 108/108 (recovery from a fake log with a cancelled row, another customer's row and an already-booked code; write-back; verify URL; row order), `tsc` clean, all other Delivery App test scripts unchanged.

## 2026-09-29 — My rental: "Pick games again"; a no-identity renter can verify later and lower the deposit (Bot `5c48ec7`, Delivery App `93dabff`)

- Delivery App My rental (LINE rich menu and the no-sign-in link alike): the games button reads "🎮 เลือกเกมใหม่ / Pick games again" once the rental has games (`selectedGamesFor`, shared with `getSelectionState`).
- A rental taken without identity verification shows, under the deposit: "คุณเลือกไม่ยืนยันตัวตน จึงใช้ค่าประกันที่สูงขึ้น ยืนยันตัวตนตอนนี้ ค่าประกันจะลดเหลือ {standard}" / "You chose not to verify your identity, so a higher deposit applies. Verify now and it comes down to {standard}." plus "🪪 ยืนยันตัวตนเพื่อลดค่าประกัน / Verify identity to lower the deposit" (active rentals with a Rental ID). History keeps the note without the button.
- The button opens the Bot's `/verify-identity/<token>?lang=` — signed with `AJ_RENTAL_WEBHOOK_SECRET` under purpose `aj-identity-upgrade:` (never usable as a My rental link, Rental IDs only; test vector shared by both repos). It is separate from the verify-later photo link. The page asks for document type/number/expiry (must expire after the return date), ID photo + selfie, any contract details the booking lacks (name/email/address), a deposit refund account (Thai bank, or Wise email on English bookings — the contract requires one), consent and a signature.
- On submit (`POST /api/identity-upgrade/:token`): validate → file the photos (no background save, no separate alert) → create the signed contract → save the rental once with the deposit, total and balance on delivery reduced (`identity-upgrade.js`; overpayment kept as `depositRefundDue`) → email the renter "ยืนยันตัวตนเรียบร้อย ค่าประกันปรับเป็น … / Identity verified, deposit now …" with the agreement PDF (CC as usual) → one Telegram + Discord alert with the deposit and balance change and any refund owed. The contract reaches the Delivery App through the existing contract-signed forward, which now clears "ไม่ทำสัญญาเช่า"; the Booking Log, delivery queue and My rental then show the normal deposit and the "ดูสัญญาการเช่า" button. The shop also gets the usual new-contract alert, and the photos wait for review as with any identity upload.
- The standard deposit: `depositBeforeNoContract` (recorded from now on when no identity is chosen) → the device's catalogue deposit when stepping it up matches → the step-up read backwards (฿8,000 → ฿4,000, ฿5,000 → ฿2,000).
- Verification: Bot 447/447 (new identity-upgrade tests: token vector and purpose separation, deposit/total/balance maths, refund due, email TH/EN, shop message, route order); Delivery App `tsc` clean, `test:my-rental-link` 103/103 (games label, note, verify URL) and `test:contract-signed` (no-contract cleared, deposit 8,000 → 4,000); every other Delivery App test script unchanged (header-guard and bind-rental-code need Google credentials and fail on main too). Headless Chromium at 390px: the verify page submits correctly in Thai (bank) and English (Wise) with the Bot running locally and the API mocked; the Delivery App page renders the note, button and "เลือกเกมใหม่" in both languages. Not yet run against real sheets/Drive — first real use should be watched.

## 2026-09-29 — Game picker: every picked game visible on phones, one-line buttons, numbered covers

- Root cause (iPhone/Android): the picked-games chips sat in a box capped at `max-height: 52px` (44px inside the booking site's embedded picker) with its own scroll, and "สร้างข้อความเพื่อแจ้งทางร้าน" wrapped the button row to two lines. Only the first row of picks showed.
- Rebuilt rather than overridden: one `<ol class="pick-selected-list">` component; phones use two even columns (number · name cut with … · ✕ button), wide screens keep full names wrapping as before. No height cap or inner scroll in the base, phone or embed CSS — the embed layer's own footer sizing was removed so the phone block is the single source. 10 picks = 5 rows ≈ 176px at 390px.
- Button labels live once in `TRANSLATIONS` (th/en) and are rendered by `renderPickActions()` for every mode: "ล้างทั้งหมด / Clear all", "📋 แจ้งร้าน / 📋 Notify AJ", "✅ ใช้รายการนี้ / ✅ Use this list", and for the Delivery App token / booking-card picker "ส่งรายการเกม / Send games", "กำลังส่ง... / Sending…", "✓ บันทึกแล้ว / ✓ Saved", "ส่งรายการใหม่ / Send update" (state `pickSubmitState`). The embed script no longer keeps its own copies of these labels or swaps the button's onclick; `pickPrimaryAction()` decides. How-to text updated to the new label.
- Selected covers (grid and list view) show the pick number instead of ✓, matching the list.
- `gamePickerVersion` → `20260929-3` on the production and demo booking pages.
- Verification: 180/180 website tests; every inline script in game_index.html passes `node --check`; headless Chromium at 390×844, 412×915, 360×740 (TH and EN, and a token link): 10/10 names visible, buttons one line (38px), no horizontal scroll; tapping numbers covers in order and removing one renumbers; PC 1030px keeps full names.

## 2026-09-29 — Returning LINE renters see their saved details; identity step greyed when not needed

- Root cause of "LINE connected and discount verified, but the whole form is still open": the saved address arrives as one line; the postal code filled in, but a postal code with several subdistricts (10510 has seven, in two districts) left แขวง/ตำบล blank, so the details counted as incomplete and the summary card never showed. After a reload the subdistrict list was also never reloaded ("กรอกรหัสไปรษณีย์ก่อน" beside 10510).
- Now: the area names in the address text pick the subdistrict and district (`demoAddressGuess`; longest name wins, e.g. ทรายกองดินใต้ over ทรายกองดิน); if it still cannot be split, the saved one-line address is accepted on its own (`addressFromProfile`, persisted; cleared once the customer edits any address field) and sent once, not doubled with the area fields (`demoAddressText`). The postal lookup re-runs on load, and a verified returning renter keeps the summary card after a reload. The no-address option now also counts as complete.
- Step 3 "ยืนยันตัวตน / Identity verification" is grey, disabled and labelled "ไม่ต้องยืนยัน / Not needed" whenever `demoIdentityStepSkippable()` (valid agreement on file, which already excludes an agreement over a year old or an expired document, or the no-identity choice). The page never stays on step 3 in that case.
- Verification: website 179/179; inline JS `node --check`; walked in headless Chromium at 420px with a mocked returning LINE profile (address "Djcj ทรายกองดิน เขตคลองสามวา กรุงเทพมหานคร 10510" → ทรายกองดิน / เขตคลองสามวา, summary card shown, only the Rental Terms tick left; step 3 disabled for valid agreement and for no-identity, enabled otherwise).

## 2026-09-29 — "คัดลอกลิงก์" shows that it is working

- Making the link is a call to the Bot and can take several seconds (longer when Render has put it to sleep). The popup now opens the moment the button is pressed, in a busy state: grey backdrop, spinner, "กำลังสร้างลิงก์และคัดลอก…" / "Creating and copying the link…" and "รอสักครู่ อาจใช้เวลาหลายวินาที" / "One moment, this can take a few seconds." There is no button, and backdrop, Escape and the picker behind cannot be used. When the link is on the clipboard it becomes "คัดลอกลิงก์แล้ว" with "รับทราบ" / "Got it". If the Bot fails or takes over 45 s, the popup closes with "สร้างลิงก์ไม่สำเร็จ ลองใหม่อีกครั้ง". A second press while busy is ignored.
- Verification: 177/177 tests. Headless Chromium at iPhone size, TH and EN, with a Bot delayed 3 s: busy at 0.4 s, still busy after a backdrop tap and Escape, the picker's close button covered, then done with the button. With a failing Bot: closes with the error toast.

## 2026-09-29 — Shared game list: "คัดลอกลิงก์ / Copy link" saves every tap

- In the booking site's game picker, the copy button now reads "คัดลอกลิงก์" / "Copy link" (with text on a phone too). Pressing it saves the games picked so far (every console) into a **new private list** on the Bot and copies `?games=1&console=…&pick=<id>`. Every press makes another, separate list.
- From then on, and for anyone who opens the link (another phone, a friend), each tap on a cover adds or removes that one game straight away. There is no save button. "ล้างทั้งหมด" clears that console. After a copy, a popup explains this and is closed with "รับทราบ" / "Got it". There is no status bar over the games; a failed save shows a toast asking to tap again. Open windows pick up each other's changes every 5 seconds. Console chips show how many games each console has, and a console with games stays visible when the row is folded.
- The folded console row is one line: PS5, Nintendo Switch 2 and "เครื่องอื่น +N ▾" / "More +N ▾". If a narrow screen still runs short, the chips scroll under "More", which stays pinned at the end.
- A list is kept **7 days after its last change** (`GAME_PICK_SESSION_TTL_MS` in the Bot). "ใช้รายการเกมนี้" continues into the booking with that console's games, as before. An expired or unknown link shows "ลิงก์เลือกเกมนี้หมดอายุแล้ว…" and opens the picker empty.
- Bot: `src/services/game-pick-sessions.js` (single-game toggle operations, so two people tapping at once both land; 10 games per console; an 11th is refused, not dropped). Stored in the Google Sheet tab `Game Pick Sessions`. `POST /api/game-selection/sessions` (40 per IP per hour), `GET`/`PATCH /api/game-selection/sessions/:id`.
- The "วิธีเลือก" / "How to" button is smaller in both languages.
- Verification: website 176/176 and Bot 438/438 tests. End to end in headless Chromium at iPhone size, TH and EN, with two separate visitors against the Bot's real store module: copy saves 2 PS5 games; a Switch 2 tap saves with no button; the second visitor sees them, adds one and removes one; the first sees the same list within the poll; a second copy is a separate list; "ใช้รายการเกมนี้" enters the booking.

## 2026-09-29 — Game picker fits a phone: grid gets the height, nothing overlaps

- A customer's screenshot (LINE in-app browser, booking site → เลือกเกม, all consoles) showed one cut-off row of games that could not be scrolled, the "คัดลอก URL เลือกเกม" button on top of "ล้างทั้งหมด", three-line footer buttons and oversized text.
- `index.html`: the copy-URL button moved into the picker header (icon only on a phone). On a phone the storage warning is one line under the title, and the console chips are smaller. All consoles are still listed at once (the earlier decision not to hide them in a scrolling row stands). `html{text-size-adjust:100%}` stops iOS from enlarging text on its own.
- `game_index.html`: covers default to small (`aj_pick_size`, when the renter never chose). Inside the booking-site window on a phone, the sort chips are one scrollable row and the footer buttons are one row of small text. `gamePickerVersion` → `20260929-1`.
- Console row (booking site, browse mode): starts folded to PS5 and Nintendo Switch 2 (`GAME_PICKER_FEATURED_PLATFORMS`, by game platform) plus the console being viewed, followed by "เครื่องอื่น +N ▾" / "More consoles +N ▾". Expanded, it lists them all, with "ย่อ ▴" / "Show fewer ▴". It resets to folded each time the picker opens.
- The "กดเพื่อดูเกมได้เต็มจอ" / "แสดงวิธีเลือกเกมอีกครั้ง" toggle is gone: its markup, state (`aj_pick_details_collapsed_v1`), CSS and the TH/EN `tut_focus_tip_html` note that pointed at it. The how-to box is hidden unless the booking site's "วิธีเลือก" / "How to" button asks for it (`AJ_PICKER_HOWTO` → `showPickTutorial`). The embedded picker's header has no padding of its own, so it is as tall as what it shows (0 in browse mode).
- Measured at iPhone 13 size: grid height 179px → 345px in the booking-site window, and 43px → 453px for the Delivery App's `?t=` picker link. Touch-drag scrolling of the grid is verified. Desktop is unchanged apart from the copy button now sitting in the header.
- Verification: 170/170 tests (two version pins updated to `20260929-1`), inline JS `node --check`, headless Chromium at 390×664, 390×560 and 1366×820.

## 2026-09-28 — "คิวเช่าของฉัน / My rental" as a no-sign-in link (email, Admin, Delivery App)

- One link per rental: `https://aj-line-oa-bot.onrender.com/my-rental/<token>?lang=th|en`. The token is deterministic, signed with the secret the Bot and Delivery App already share (`AJ_RENTAL_WEBHOOK_SECRET`, HMAC-SHA256 over `"aj-my-rental:" + payload`, payload `{"v":1,"r":"<Rental ID>"}` or `{"v":1,"b":"<Booking ID>"}`), carries no phone or LINE id, and binds nothing. Bot module `src/services/my-rental-link.js`.
- The confirmation email now has a red "คิวเช่าของฉัน" / "My rental" button (text version too) instead of the old "เช็ครายการเช่า" link. Admin → Rentals shows the link with Open (ไทย / English) and Copy buttons. The website's own Menu item and pop-up are renamed "คิวเช่าของฉัน" / "My rental".
- Where the link lands is `MY_RENTAL_PAGE` on the Bot: `website` (default now) redirects to the booking site's rental page (`?myRental=…&t=…`); `delivery-app` redirects to the Delivery App's `/c/my/r/<token>`. Booking-ID tokens always go to the Delivery App. A bad token gets a bilingual notice (410). The LINE rich-menu page is untouched and still asks the binding questions.
- **Waiting on the Delivery App:** prompt at `docs/DELIVERY-APP-MY-RENTAL-LINK-PROMPT.md` in the Bot repo (token spec with test vector, `/c/my/r/:token` page with the same data/design as `/c/my`, token-scoped actions, open/copy buttons on the booking and customer screens). After it ships, set `MY_RENTAL_PAGE=delivery-app` on the Bot in Render.
- Verification: Bot 422/422 (token round-trip, forgery, fixed vector, email button TH/EN, route and Admin fields); website 170/170; inline JS `node --check`; local Bot run: Rental-ID link → 302 to the booking site rental page, Booking-ID link → 302 to the Delivery App, bad token → 410 notice.

## 2026-09-28 — VIP members get their LINE Unique ID automatically

- Opening Admin → VIP: for every member whose LINE Unique ID is blank, the Bot searches the contracts, the booking log (`Line / WhatsApp LOGs`, including the booking JSON) and the Delivery App customer sheet. A phone match wins (newest row in that priority order; `+66` and dashes are normalised). A name match (titles such as คุณ/นาย and spacing ignored) is used only when every row with that name points at the same LINE account. An account already held by another member is never offered, and an existing value is never overwritten. Found IDs are saved to the `VIP Customers` sheet straight away, so LINE sign-ins are recognised as VIP without pressing Save; the form shows a green "ใส่อัตโนมัติจาก… (เบอร์โทรตรงกัน / ชื่อตรงกัน)" note.
- Typing a new member's name or phone (on leaving the field) asks `POST /api/admin/vip-customers/line-lookup` and fills the blank LINE field; that one is kept only after Save VIP members.
- Verification: Bot 417/417 (matcher unit test covers phone, +66, name with title, ambiguous name, taken account, existing value); website 169/169; inline JS `node --check`; Admin VIP tab walked in headless Chromium with the Bot mocked.

## 2026-09-28 — LINE connect returns to the booking, email format enforced, no-contract reminder removed

- Connect LINE / เชื่อมต่อ LINE on step 2 called `liff.login()` with no return address, so outside the LIFF browser LINE sent the customer to the LIFF's home (the Before rent screen) and the booking looked lost. It now saves the draft and the current step (`aj_line_connect_return_v1`, 15 minutes), logs in with `redirectUri` = the booking URL (`?booking=1&lang=…`), and on return finishes the login inside the normal eligibility check, reopens the same step, shows "LINE: <name>" on the customer card, toasts "เชื่อมต่อ LINE แล้ว" / "LINE connected", and removes LINE's login parameters from the address bar. The shop announcement is not reopened on that return (it was seen before leaving).
- Email must look like name@domain.tld (letters-only ending). A wrong address shows "รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบ เช่น name@gmail.com" / "This email address is not valid…" as soon as the customer leaves the field, and continuing stays blocked as before.
- Removed the "ลูกค้ายังคงต้องยอมรับเงื่อนไขการเช่าของทางร้าน" / "You must still accept AJ's Rental Terms." box under the no-identity choice.
- Verification: 168/168 website tests; inline JavaScript passes `node --check`; walked in headless Chromium at 400px with APIs mocked (bad email flagged on blur and cleared when fixed; simulated LINE return lands on step 2 with typed details kept, LINE name shown and the toast). Real LINE sign-in still needs a check on a phone: the LIFF app's endpoint URL must be a prefix of `https://ajgamerental.com/?booking=1…` for LINE to accept the return address.

## 2026-09-28 — Rental period edits open the calendar only; owner copied on confirmation emails

- On the Rental ID page, Edit / แก้ไข beside Rental period / ช่วงเวลา now opens the queue calendar by itself instead of the whole step-1 pane. OK updates the duration and dates on the page (fee and delivery quote follow through the normal render). Inside this calendar, Clear selected dates / ล้างวันที่ที่เลือก only clears the draft, and closing without OK leaves the booking's dates and Rental ID untouched. Edit beside Rental item / สินค้าที่เช่า still opens the full equipment pane.
- Bot: every rental confirmation email (paid rental and Admin resend) now CCs `ajgamerental2021@gmail.com` in addition to `BOOKING_EMAIL_CC` (contact@ajgamerental.com), deduplicated. Overridable with `RENTAL_CONFIRMATION_CC`; an empty value falls back to the owner inbox.
- Verification: 167/167 website tests and 415/415 Bot tests pass; website inline JavaScript passes `node --check`. Walked in headless Chromium with the APIs mocked: 28–31/10 (3 days) changed to 03–08/11 (5 days) through the calendar and the Rental period card updated; clear + close kept 28–31/10 and the Rental ID.
- Note: the header above still says the unified flow is behind `?flowDemo=1`; it is now the default (`legacyFlow=1` for the old flow) and `UNIFIED_FLOW_TEST_CHARGE` is `false`.

## 2026-09-28 — Returning-customer autofill, retained identity photos, and live delivery quotes

- The unified flow now restores the latest known name, phone, email, delivery address and map pin after a verified LINE sign-in or successful returning-customer lookup. Existing customer edits win: autofill only fills blank fields. The browser keeps those contact/delivery fields for 24 hours, while full identity numbers and images remain out of localStorage; the server returns only the document's last four characters.
- Choosing “Verify later” / “ยืนยันตัวตนภายหลัง” no longer clears identity photos already selected in the current page. A bilingual notice explains that the files are still held and can be submitted by unticking the option.
- Root cause of the stuck “Awaiting confirmed quote” / “รอยืนยันราคาจริง” state: the production service was configured to call Lalamove's sandbox base URL. The Render blueprint now uses the live endpoint, and the Bot also chooses the live/sandbox host from the production/test key prefix so the two cannot silently drift again.
- A failed live quote now gives a clear bilingual explanation and Calculate again / ตรวจสอบข้อมูลจัดส่ง actions. Checkout stays disabled until a confirmed delivery quote is present, and the payment launcher rechecks the quote before it creates a Beam link.
- Verification: 161/161 website tests and 409/409 Bot tests pass; website inline JavaScript and changed server modules pass syntax checks; both repositories pass `git diff --check`.
- Production verification: Bot commit `7430828` is live. A real quote request for one ordinary device returned HTTP 200, `MOTORCYCLE`, round-trip subtotal ฿212, AJ discount ฿100, customer delivery total ฿112 and valid quotation IDs. Both `ajgamerental.com` and `ajgamerental.onrender.com` serve the updated bilingual retry/retained-photo UI.

## 2026-09-28 — Catalogue Admin username no longer disclosed

- Removed the real Admin username from the public `game_index.html` login placeholder. The username field now opens empty and disables autocapitalization and spellcheck while retaining the browser's standard username autocomplete behavior.
- Bumped the embedded game-picker cache version on the production and demo booking pages, and added a regression assertion preventing the real username from returning as a public placeholder.

## 2026-09-28 — Passkey Admin access and monochrome contract logo

- Admin sign-in on the booking page, game catalogue, and AJ Game ID catalogue now offers Passkey in Thai and English. Existing password sign-in remains as the bootstrap/recovery path, and an authenticated Admin can add a passkey from each surface.
- WebAuthn ceremonies are verified by the Bot, require user verification, expire after five minutes, are origin/RP-bound, and share the existing Admin login rate limit. Credential public keys and counters are kept in the private `Admin Passkeys` Google Sheet; the public site-content API cannot read them. The old catalogue credentials embedded in public HTML were removed.
- A passkey registered on `ajgamerental.onrender.com` covers all three production pages there. The standalone GitHub Pages AJ Game ID origin has a different RP ID and needs its own registration if that deployment remains in use.
- The contract logo is now a deterministic grayscale asset and sits 18 pt from the top-right edge on physical pages 1 and 2 only. All six pages of representative Thai and English contracts were rendered and visually checked; page 3 remains unbranded.
- Updated Nodemailer to 10.0.11 after the production dependency audit found a high-severity issue in the previous release. `npm audit --omit=dev` now reports zero vulnerabilities.
- Verification: 407/407 Bot tests and 160/160 website tests pass; all changed browser scripts and server modules pass syntax checks; both sites pass `git diff --check`.

## 2026-09-28 — AJ logo on the first two contract pages

- The bilingual Master Agreement PDF now places the existing AJ logo in the upper-right corner of physical pages 1 and 2 only. Later terms pages remain unbranded, and the Rental Order PDF is unchanged.
- Verified by rendering and visually inspecting all three pages of representative Thai and English signed contracts. The logo does not overlap headings, party details, terms, signatures, or page numbers.
- Bot verification: 403/403 tests pass, including a regression that limits the logo draw to the first two pages; `src/services/pdf.js` passes `node --check` and `git diff --check` passes.
- Owner decisions recorded: keep the flood announcement on; Gmail permission has been granted; keep the unified flow at the ฿1 test charge and retain the Demo banner until the final production test is complete.
- Test-row cleanup remains an explicit production operation. The target Rental IDs are the handover list from 24–26 September plus the duplicate ฿1 payment for R0064; cloud deletion must be confirmed at the final action and verified across every affected sheet.

## 2026-09-27 — Open items after the Claude Code sessions of 24–27 September (read first)

State at website `5a2189a`, Bot `869d766`; website 157/157 and Bot 402/402 tests pass. Everything below is deployed. The unified flow is still behind `?flowDemo=1` and still charges ฿1.

Waiting on the shop owner:
- Apps Script: paste the current `google-apps-script/DriveUploadWebApp.gs` (Bot repo), run `authorizeGmail` once and allow Gmail, then Deploy → Manage deployments → New version. Until then the Render log shows "The script does not have permission…" for sends from contact@; the Bot retries from the Gmail account itself, so customers do get the email, just not from contact@ajgamerental.com.
- Top up Lalamove and set the pickup point (delivery quotes).
- Delete test rentals: AJ-20260924-R0056, R0057, R0085; AJ-20260925-R0011, R0026; the duplicate ฿1 delivery-app payment for R0064; AJ-20260926-R0039, R0049, R0054 and other test rows from 26/09.
- Turn off the flood announcement (Admin → ประกาศ) when deliveries resume.
- Delivery-app side of identity holds: `docs/DELIVERY-APP-ID-EXPIRY-PROMPT.md` in the Bot repo.

Not yet verified on production (needs a real ฿1 payment, owner's device):
- Upload identity photos on step 3, change the payment method on the Rental ID page, pay: the Rental ID must stay the same and the email must carry the AJ logo and the agreement PDF. Then Menu → Check my rental with email + phone must find it.
- Admin → Rentals resend against real sheet data; confirm-step speed with real Drive uploads.

To switch the unified flow live (only when the owner says so): set `UNIFIED_FLOW_TEST_CHARGE = false`, remove the "Demo … ทดสอบ 1 บาท" banner, make the unified flow the default instead of `?flowDemo=1`, and re-check the non-demo path.

Known: R0054 has no contract. Its signature was filed under R0049 (the old Rental ID bug below), so Admin resend reports no signed agreement waiting. A new test booking is needed for a contract.

## 2026-09-27 — A paid web rental always gets its contract; Check my rental; pop-up language buttons

- Root cause of "paid but no contract / no PDF" (R0039, R0054): `rentalSignature()` included the payment method and total, so choosing a payment method or receiving the delivery quote on the Rental ID page allocated a new Rental ID. The signed agreement and identity photos stayed with the old ID. Fixed:
  - payment and total no longer change the Rental ID;
  - the Console Pending row is rewritten whenever its content changes (content key in `aj_rental_sheet_submitted_<code>`);
  - before payment the page files the agreement under the current ID (`state.calc.demoAgreementFor`), or sends the renter back to sign if the signature is no longer in memory;
  - identity photos move to a new ID through `previousContextToken` (same document only);
  - identity upload and agreement, sent in parallel, no longer overwrite each other on the Bot.
- A paid rental without a contract alerts the shop on LINE with the reason (`agreementProblems`).
- Passport numbers limited to 6–10 characters, matching the contract schema.
- Check my rental (Menu, and `?myRental=CODE&t=TOKEN` from the email): `POST /api/rentals/lookup` accepts a private view token (issued with the booking context and in the email link), Rental ID + phone, or email + phone (lists that renter's rentals). 20 tries per 15 minutes per IP. Rentals made on the device open with one tap. Language button and copy-link button.
- Pop-ups share one language button: `showModal(title, body, {relocalize})` (FAQ, Check my rental, paid notice, Verify now). The returning-customer dialog has its own button and now says "ไม่เคยทำสัญญาการเช่า" / "I have never signed a rental agreement".
- "ยืนยันตอนนี้" / "Verify now" on the Rental ID page opens the two-photo upload in a pop-up (`demoIdentityUploadGridHtml(prefix)`, shared with step 3) instead of reopening step 3.
- Paid pop-up shows the full rental (equipment, dates, days, fee, deposit, name, phone, identity status, verify button) and can switch language.
- Confirmation email: AJ logo on the right of the heading (`public/assets/aj-email-logo.png`, shown only for an https base URL). English bookings get an English email.
- Menu has line icons (not emoji); more space above the Rental Terms; identity-sent state survives a reload.
- Verification: local end-to-end runs with mock Beam and mock Apps Script (Thai verify-later with payment change, English with photos on step 3, dates edited after signing) all produced the contract PDF attached to the email.

## 2026-10-26 — Recover signed contracts after non-Beam payments

- The Delivery App My Rentals page shows the signed-contract action for fully paid eligible rentals in Thai and English, including history. The ownership-checked document route asks the Bot to complete an agreement already signed by the renter when the payment was recorded through a slip or manual reconciliation. The existing Contract ID is written back through `bookingRepo`, so Sheets and Postgres stay aligned.
- Payment reconciliation also starts the repair after recording the full amount. Unpaid rentals and rentals deliberately made without an agreement do not create a signed contract. Existing Rental Terms remain separately available.
- Follow-up: `AJ-20261023-R0003` was fully paid, but its pending signature was missing because the original asynchronous Drive backup failed while the booking page had already advanced. The Bot now waits for a durable backup before accepting the agreement, falls back to direct Drive storage, and reads stored signature bytes correctly. For an older paid rental whose signature really was lost, My Rentals opens a bilingual re-sign page with a 24-hour customer-owned link; signing creates the PDF without another payment. The page shows this as "View or confirm rental contract" rather than a dead PDF link.

## 2026-09-26 — Identity expiry rule, confirmation email reliability, Admin → Rentals

- ID card or passport must expire after the return date (expired, before start, during the rental or on the return date all block). The website shows a red warning and disables continuing and paying. The LINE contract form shows a warning pop-up. The Bot checks it on new signings only (`idExpiresTooEarly`), so the shop can still edit and rebuild older contracts. Also fixed: renters without a Thai address had skipped the expiry and email checks.
- Faster confirm step: both identity images go to Drive in parallel, and the signature's Drive backup happens after the renter is answered (`backUpPendingSignature`).
- Confirmation email:
  - fee, deposit and a Check-my-rental link added;
  - if sending as contact@ fails, the Bot retries from the account;
  - a failed send alerts the shop on Discord and LINE;
  - the outcome is stored as `rentalConfirmationEmailStatus`.
  - Apps Script falls back to MailApp when GmailApp is not authorised, and gained `authorizeGmail()`.
- Admin → Rentals (รายการเช่า): find a rental and "Send confirmation email again". A signed agreement still waiting is made into the contract first and its PDF attached; an existing contract's PDF is rebuilt and attached. Endpoints: `GET /api/admin/rentals/:code`, `POST /api/admin/rentals/:code/resend-confirmation`.
- Identity photos sent show green "ยืนยันตัวตนเรียบร้อยแล้ว" to the renter (the shop still sees "awaiting review"). Example photos fit the screen.

## 2026-09-26 — Site announcement pop-up and day-range queue closures

- Announcement pop-up on every page load, above any linked pop-up. Thai on the left, English on the right, with ⚠️. It is edited and switched on/off in Admin → ประกาศ (site-content key `announcement`) and currently shows the flood notice.
- It opens while the page loads from the browser's last copy (localStorage), and the current copy is fetched before the main script runs. The Bot keeps site content in memory for 60 s; a save updates it at once.
- Queue closures in Admin take dates (Bangkok days). A closure with an end date blocks deliveries and returns on those days only; rentals spanning them are allowed. No end date keeps the old "no bookings" behaviour. Calendar cells show "ปิดคิว" / "Closed".

## 2026-09-25 — Agreement at payment, Beam return confirmation, menu and payment layout

- The web agreement (Master Agreement, same as the LINE form) is signed on step 3 and made into the contract only when the rental is paid.
- Paid rentals confirm themselves from the Beam webhook (`charge.succeeded` and `payment_link.paid`) or from the return page (`/api/payments/confirm-return`), without running twice after a restart.
- The confirmation is an HTML email with the agreement PDF attached, CC contact@ajgamerental.com.
- `UNIFIED_FLOW_TEST_CHARGE` switches between the ฿1 trial charge and real amounts.
- Header menu: Rental prices / Game list / How to rent (same pop-ups as `?allConsoles=1`, `?games=1`, `?steps=1`).
- Payment groups have prominent headings.
- LINE-verified details show as a summary card with Edit; returning LINE renters are filled from their last booking too.
- The Wise deposit refund is offered on English bookings only.
- Deleted built-in games stay deleted.

## 2026-09-26 — Payment group titles no longer split badly on phones

- Thai reservation group title shortened to “ชำระปลายทาง (โอนจองคิว ฿200)”. The bracketed part never breaks, so “฿200)” can no longer drop onto a line of its own; on a phone it sits as one clean second line.
- English title keeps “E-Wallet” whole, so a phone no longer leaves “E-” at the end of a line. Wording unchanged.
- Verification: all test files pass (148); checked with the Sarabun font at 390px and 360px.

## 2026-09-26 — Green pay button on the demo order page

- The demo order page's pay button (`#demoBeamPay`, `?flowDemo=1`) was the same red as the open payment group above it. It is now green, full width, 60px tall with 20px bold text, a shadow and a lock icon. The payment groups keep their red style; the owner asked for them unchanged.
- Verification: website inline JavaScript syntax check and all test files pass (`unified-rental-flow-demo` 63/63); checked visually at 390px.

## 2026-09-13 — Rental-window game picker links and no-contract acceptance

- The post-contract game-picker button now opens the same token-backed picker path as booking Flex cards. Fresh tokens restore the saved list and expose both rental dates, so games becoming playable on the start date or during the rental are selectable and retain their bilingual playable-date suffix.
- Legacy/fallback picker redirects now also carry both rental dates and the saved game names, while the resolve response reports whether the list is pending or already submitted.
- Unsigned booking Flex cards now offer a bilingual “ไม่ทำสัญญาเช่า” / “Rent without a contract” action. Its opaque, restart-safe link shows the original and increased deposit, the revised total, and the current Rental Terms with Cancel and Accept controls.
- Acceptance raises deposits from ฿2,000 to ฿5,000 or ฿4,000 to ฿8,000, recalculates payment totals/fees, persists the updated booking to Rental History and Console Pending with retries, and sends a refreshed bilingual booking Flex confirming that the customer acknowledged the terms.

## 2026-09-13 — Simplified booking helper copy

- Removed the helper sentence above the game picker, the Google Maps input hint, the returning-customer discount explanation, and the first-time-renter recommendation under the rental-contract heading.
- Kept the related game picker, Google Maps field/buttons, returning-customer option, and rental-contract controls unchanged in both Thai and English.
- Added regression coverage to ensure the removed helper blocks stay hidden while their controls remain available.

## 2026-09-13 — Krungthai logo and returning-customer identity binding

- Booking confirmation Flex cards now show a circular Krungthai logo only beside transfer instructions that use account `8690576029`; other bank accounts do not receive the logo.
- Manual returning-customer verification now returns an opaque, short-lived proof instead of customer details. The Bot resolves that proof server-side, adds the verified customer name to the Flex greeting, and persists name and phone against the Rental ID.
- When LINE links the booking, the Bot persists LINE Unique ID, customer name, and phone both in the Console Pending columns (where available) and its structured booking data. Only the customer name is rendered on the Flex card; phone and LINE Unique ID remain private.
- Delivery App Console Pending now reads name, phone, and LINE Unique ID from that structured booking data whenever there is no newly signed contract, while still giving signed-contract values first priority. This lets verified returning customers proceed without manual re-entry.
- Verification: Bot syntax and 295 tests pass; website inline JavaScript syntax and 59 tests pass. Production serves the exact logo asset and updated website code, and the representative Thai booking Flex was delivered successfully to the owner's specified LINE test account.

## 2026-09-10 — Legacy game-picker links now restore saved selections

- If an older booking row has no persisted picker URL, its Flex button now opens a bot endpoint that mints a fresh short-lived token from the booking record. The picker can therefore preselect the saved games and submit replacements through the same backend flow as newer bookings.
- Legacy rows without a verified LINE identity still fall back to the existing copy-and-send picker. Bot tests remain green at 291/291 before deployment.

## 2026-09-10 — Keep game-picker actions on refreshed booking cards

- Booking Flex cards now retain a “เลือกเกม” / “Choose games” action when the customer selected “แจ้งรายชื่อเกมภายหลัง”. If games are already saved, the action is labelled “เลือกเกมใหม่” / “Choose different games” and the saved list remains the baseline.
- The opaque picker URL is now persisted when LINE links to a booking and when a game list is submitted, so payment-method changes and admin re-sends no longer drop the button. Older rows without that field receive the fresh-token fallback documented above.
- Added regressions for Thai/English labels, legacy-row fallback links and handoff persistence.

## 2026-09-10 — Payment Flex readability and exact fee amounts

- Shortened the Thai/English full-payment labels in booking Flex cards so LINE does not render an ellipsis; the label now reads “ชำระเต็มจำนวน” / “Full payment”. Advance-payment labels were shortened as well.
- Credit-card and E-Wallet bookings now show the calculated fee as a separate, fully readable row with the exact amount (for example, `฿112`) in both languages. The same fee is included in rebuilt booking messages and persisted as `paymentFee` when a payment method is changed.
- Payment-method page amounts now include the `฿` currency symbol beside the fee. Added regression coverage for both languages and confirmed all 289 Bot tests pass.

## 2026-09-10 — Localized payment switching, full transfer, Wise and faster save feedback

- Fixed the payment-change page so its API options, document title, loading state and language toggle all use the selected language. English no longer reuses Thai payment labels, and changing the language reloads the matching option set.
- Added fee-free full Thai bank transfer in Thai and English. English additionally offers Wise with the next-business-day weekend/Thai-holiday warning, refund timing guidance and the three requested Wise reference links. Thai shows the card/E-Wallet deposit-refund-by-bank-transfer notice.
- Confirming a payment method now persists the selected language alongside the rewritten payment data/message. Wise is rejected outside English, carries the shop transfer details, and is protected from stale browser resubmission like the other payment fields.
- Booking confirmation Flex cards now explicitly show the current payment method in Thai and English; full bank transfer and English Wise cards include their relevant transfer details.
- Reduced long saving waits: Beam link creation has a 15-second upper bound, relevant Google Sheet reads/writes have a 12-second upper bound and reuse the known-sheet lookup, the redundant rental-history mirror runs after the canonical Sheet write without blocking the customer, and LINE card delivery is waited on for at most 4 seconds with accurate sent/pending/failed confirmation copy.
- Verification: all 288 Bot tests pass, inline payment-page JavaScript and server/service syntax pass, and local browser QA confirms four Thai choices (without Wise) and five fully localized English choices with the requested notices and links. No payment method was submitted during UI QA.

## 2026-09-10 — Payment-method changes stay authoritative across the website and contract flow

- Website booking submissions now use the Bot's acknowledged Console Pending upsert instead of writing directly to Apps Script with `no-cors`. Every send path awaits the response before marking the rental submitted.
- Repeated submissions for an existing rental preserve the current payment method, payment link, expiry, upfront/on-delivery amounts and bank fields already stored in the Sheet. They also preserve the payment-aware stored message, preventing another browser or stale local state from restoring an old method or cancelled Beam URL.
- The booking viewer reads the latest rental-history row first and uses in-memory context only while a brand-new row is unavailable. Website-side message reconstruction and old-Beam-link regex recovery were removed; the payment block stored by the Bot is displayed as the source of truth.
- Website fee calculations are covered against the Bot formula: `base + ceil(base * bps / 10000)` with 350 bps for credit, 295 bps for E-Wallet, and the existing language-specific cash reservation cap.
- Chose handoff option (a) for Rental Order PDFs: the mutable payment-method line is removed while the agreed total remains. Rendered Thai QA confirms the two-page PDF is legible and has no payment-method line.
- Verification: website regressions pass 54/54 with inline JavaScript syntax validation; Bot regressions pass 280/280 with server syntax and PDF rendering checks. Local browser initialization passed in Thai and English without submitting a booking or creating a payment.

## 2026-09-05 — Fast contract response and automatic LINE completion

- Contract submission now responds as soon as the signed local PDF and metadata are safely written. Slow Google Drive uploads, recovery retries and the Contract Sheet append continue in the background, so those external services no longer leave the mobile form stuck on “กำลังสร้างสัญญา...” / “Generating contract...”.
- When the submitted contract already has a verified LINE Unique ID (including a contract opened inside LIFF), the server automatically sends the booking-confirmation Flex when needed and the contract-ready Flex. The completion popup no longer offers LINE/Messenger/WhatsApp choices in this case; it shows the automatic LINE-delivery status and PDF action in Thai or English.
- Contracts without a LINE identity retain the existing channel choices and fallback flow.
- Bot regressions pass 265/265.

## 2026-09-05 — Contract LIFF state restoration and equal channel buttons

- Corrected a bad LIFF diagnosis from the immediately preceding release: `ID_RENTAL_LIFF_ID` belongs to the ID-game catalogue, while the contract uses `LINE_LIFF_ID`. Contract links and `/api/config` use the contract LIFF again, and every LIFF deep link now includes the required path separator before its query.
- The contract page now waits for `liff.init()` to restore the endpoint state before rereading `ctx`, language and Rental ID, then loads the booking context. Query-only `liff.state` payloads are supported, and OAuth fragments such as `access_token=...` can no longer be accepted as a Rental ID.
- The completed-contract launch label is shortened to “เปิด LINE” / “Open LINE”.
- LINE, Messenger, and English WhatsApp booking buttons now receive equal widths and fixed equal button heights even when the LINE recommendation label is present. The contract completion actions use the same fixed-height treatment in both languages.
- Bot regressions pass 263/263 and website regressions pass 45/45.

## 2026-09-05 — LINE marked as the recommended booking channel

- The final booking actions now label LINE as “ช่องทางแนะนำ” / “Recommended” while retaining Messenger in both languages and WhatsApp for English customers.
- The completed-contract actions use the same recommendation label. The LINE action opens a bilingual four-step launch guide with compact Open-prompt and sending-screen examples before handing off to LIFF.
- Contract completion now saves the server-generated booking message together with the contract ID/PDF result. Reopening booking confirmation after closing its popup can restore every channel without depending solely on another context fetch; the context fetch still runs first for fresh data.
- Manual copy/open remains a last-resort fallback only after an actual LINE delivery failure.

## 2026-09-05 — Collapsed booking extras and contextual game lists

- Promotions & News and the full Available Consoles catalogue are collapsed by default in booking mode behind one bilingual “ดูโปรโมชั่นและเครื่องอื่น ๆ” / “View promotions & other consoles” control immediately after the calculator. Step changes do not open it automatically.
- Compact pre-rental console cards now show a bilingual “ดูเกมของเครื่องนี้” / “View games for this console” action only when that console has a game catalogue. It opens the picker in browse-only mode on the matching console without changing the current booking selection.
- The global browse-all-games action remains for customers who have not chosen a console.

## 2026-09-05 — Clear dates and explicit Step 3 navigation

- Added “ล้างวันที่ที่เลือก” / “Clear selected dates” beside the calendar status/navigation area. It is disabled when empty; when used it clears both draft and committed start/return dates, invalidates the rental code, payment link, contract signature and saved LINE launch, releases the existing hold, and returns date guidance to start-date selection.
- Payment selection now updates calculations and advances only the inline guide marker; `syncStep:false` keeps the customer on Step 2. Step 3 still requires the explicit Next button.
- Regression tests pass 41/41 and inline JavaScript syntax validation passes. Browser QA confirmed the Thai clear control appears in the live calendar and is disabled while no dates are selected.

## 2026-09-04 — Remove avoidable LINE preparation delays

- Identified code paths, not a proven diagnosis of a specific customer request: every new code awaited a historical Sheet read before the authoritative allocator; optional context-message PATCH failures discarded a valid context token; payment-link fetches had no timeout; preview and checkout could race allocations.
- Historical Sheet reads now occur only on allocator fallback (bounded to 5s), allocator waits are bounded to 12s, optional payment-link requests to 10s, and hold acquisition to 30s. Availability checks remain mandatory and fail closed.
- A successful context POST returns its usable token without waiting for the optional PATCH. Failed refinements are logged without forcing manual-copy fallback. Code allocation is shared between preview/checkout; overlapping share execution is blocked while pending.
- Regression tests 39/39 include stalled PATCH, concurrent allocation and bypassing historical Sheet on successful allocation. Inline syntax passes. Network/LINE outages can still require fallback; no claim of guaranteed delivery or exact customer root cause without request logs.

- 2026-09-04 follow-up: reduced step 3 screenshot to 120px in both languages (step 2 remains 160px), and shortened only the English guide copy. Kept the visible launch footer, wait-for-card instructions, agreement/payment sequence, and retry/contact advice.

- 2026-09-04 follow-up: LINE guide examples are now 160px wide. Guide instructions scroll independently above a non-shrinking action footer so the launch link stays within the popup viewport. Checked TH/EN footer bounds at 375×568 (bottom 556px) and internal scrolling; no booking submitted during QA.

- 2026-09-04 follow-up: reduced both LINE guide example images to 220px wide (responsive below that), in Thai and English, with tighter spacing.

- 2026-09-04 follow-up: English LINE guide step 3 now uses the owner's English sending-screen screenshot; Thai keeps its original screenshot. Images remain responsive.

## 2026-09-04 — LINE guide screenshots

- Added the owner's Open-prompt screenshot below step 2 and sending-screen screenshot below step 3 in both guide languages, with localized alt text and responsive image sizing. Original screenshots are preserved, including the Thai text in the sending-screen example.
- Verified image loading and placement on mobile (375px) and desktop; website regression tests pass 36/36. No booking or notification behavior changed.

## 2026-09-04 — Explicit LINE launch and guarded card delivery

- External-browser booking now opens a bilingual in-page guide with a real, user-tapped LIFF link instead of relying on navigation after asynchronous preparation. Yellow/green status links reopen the guide; the existing booking URL is reused only for the same draft and language.
- Guide explains iOS Open, waiting for the sending screen, checking the receipt in AJ chat, completing the agreement where required, and waiting for delivery/payment confirmation. Public guide links: `/?lineGuide=1&lang=th` and `/?lineGuide=1&lang=en`.
- LIFF handoff waits are bounded and success requires the server's linked + flexSent acknowledgement. Failure retains retry/help and existing text fallback. Opening LINE alone is not described as delivery success.
- Contract completion sends Flex instead of booking Text when a verified LINE identity is available. Receipt sends are guarded per rental/customer, and contract-card sends per rental/customer/PDF. Successful receipt markers are persisted best-effort; this is not durable exactly-once delivery across all restarts/network ambiguity.
- Contract-card heading is now “สร้างสัญญาเช่าเรียบร้อยแล้ว” / “Rental agreement created successfully”. Booking-details receipt is distinct from the Delivery App's paid/confirmed booking card; that application is unchanged.
- QA: website 36/36 tests; bot 261/261 after rebasing Claude's payment-latency change. TH/EN guide checked at 375px and 1280px without horizontal overflow; real Express contract form initializes. Local LIFF endpoint mismatch warnings are expected. Actual iOS app-switch and customer LINE delivery require a real-device acceptance test; no test bookings/messages sent to production customers.

## 2026-09-03 — Booking-detail clarity and guarded send actions

- Removed the duplicate green LINE returning-customer banner while retaining the verified Master Agreement/status block inside the returning-customer card.
- Revised only the Thai cash-on-delivery option: the group is now “ชำระปลายทาง (มีโอนจองคิวก่อน ฿200)” and the choice/message is “โอนจองคิว ฿200 และชำระยอดที่เหลือปลายทาง”; English remains unchanged.
- Board-game bundles are hidden by default. Admin Feature Settings now includes a persisted “Show board-game bundle” switch; hiding the feature also clears stale board-game selections from the active draft.
- Disabled LINE, Messenger, and English WhatsApp actions now show bilingual guidance to recheck dates/details and contact AJ in chat. This guidance is intentionally suppressed during the separate post-click cooldown lock.
- The detailed preparation-time notice is collapsed by default and expands on demand in both languages.
- Next-step buttons now scroll the three-step tracker to the top of the viewport (accounting for the navigation height), so the active Step 2 or Step 3 is visible before the customer continues.
- Website tests pass 32/32 and inline JavaScript syntax validation passes.

## 2026-09-02 — Preparation-time disclosure across booking and contracts

- Added the bilingual 30–60 minute / 2–3 hour preparation estimate to the calculator introduction, Booking Details after game selection, and the step-by-step guide.
- Added the same notice to the LIFF contract form, its expanded rental agreement, the public Rental Terms page, and both contract/order-confirmation PDFs so the customer sees one consistent policy throughout the journey.
- The wording explains that timing starts after availability confirmation, the complete game list, and reservation/payment, and that actual timing depends on download size, internet speed, game count, and the current queue.
- Advanced the Rental Terms version to `2026-09-02`, intentionally requiring customers with an older saved acceptance to review and accept the updated terms again.
- Website tests pass 27/27; Bot/contract tests pass 227/227; both changed JavaScript modules pass syntax validation.

## 2026-09-02 — Copy fallback for failed booking channels

- LINE, Messenger, and English WhatsApp still attempt their existing automatic handoff first on both the main booking page and the post-contract completion page.
- A genuine channel/handoff exception now opens a bilingual recovery popup containing the complete booking message, a Copy button, and a direct button for the selected AJ chat. Opening the chat from the popup copies the message first.
- Availability/hold conflicts remain blocking queue errors and intentionally do not expose the fallback, preventing customers from sending a booking for a slot another customer is holding.
- The post-contract LINE fallback also covers missing LIFF context/config and a failed completed-contract Flex API request. Messenger's normal paste workflow remains unchanged.
- Website tests pass 26/26; Bot/contract tests pass 226/226; both inline scripts pass syntax validation.

## 2026-09-02 — New-game priority and ready-date field

- `game_index.html` now places newly created games at the front of the ready-to-play group by default; unavailable games remain above them and retain farthest-to-nearest ready-date priority.
- Existing Admin-created games carrying `insertedAt` also receive the new-game priority, so the game just added before this deployment moves up without being recreated. Editing a game clears automatic priority and makes its editable ID order authoritative again.
- Fixed the missing `toggleUnavailableDate()` handler: selecting “not ready” immediately reveals a required ready-date field, while clearing it hides and resets the date.
- Bumped the booking-page game-picker cache version and added regression coverage for ordering and date-field behavior.

## 2026-09-02 — Returning-customer checkbox Step 2 follow-up

- Removed the remaining generic guide advancement from the returning-customer checkbox change handler. When previously completed guide stages were restored from browser state, that advancement could still jump directly to Step 3.
- Checking and clearing the returning-customer option now explicitly keeps the current booking-detail step and only updates the next guide target to payment or contract choice.
- Added a regression test covering both checkbox directions; all 21 website tests and inline JavaScript parsing pass.

## 2026-09-02 — Booking-channel handoffs hardened

- The contract LIFF now restores `ctx`, rental code, language, payment fields, and the completed-contract LINE handoff flag when LINE wraps them inside `liff.state`; previously the completed-contract LINE button could lose its booking context and fail.
- The contract page app cache-buster was updated so customers do not keep running the stale pre-fix JavaScript after deployment.
- On the main booking page, LINE, Messenger, and English WhatsApp still require a fresh availability hold, but a temporary Beam payment-link failure no longer blocks the booking handoff. The booking reaches AJ and payment can be completed from the resulting conversation.
- Verified the production availability/config endpoints, English LIFF-state restoration on the real local Express server, Thai/English channel rendering, zero browser console errors, all 214 Bot tests, and all 20 catalogue/booking-page tests.

## 2026-09-02 — Booking-detail choices stay on Step 2

- Fixed the automatic guide's leftover four-step mapping after the booking flow was reduced to three steps.
- Returning-customer selection, no-contract Rental Terms acceptance/cancellation, contract actions, Google Maps, and payment choices now remain in Booking Details (Step 2) instead of moving the customer to Review/Send (Step 3).
- Step 2's guide now reaches payment before pointing at its Next button; Step 3 is reserved for reviewing and sending the booking.
- The behavior is shared by Thai and English. Inline JavaScript syntax and focused regression tests pass.

## 2026-09-01 — English ajgameid LIFF deep link

- The ajgameid catalogue now accepts `?lang=en` or `?lang=th`; an explicit URL language overrides the language previously saved in that browser.
- LIFF-wrapped query strings are also read from `liff.state`, which is how LINE forwards parameters appended to a `liff.line.me` permalink.
- This provides a dedicated English LIFF link without changing the Thai default or the customer's language switch.

## 2026-09-01 — Catalogue Admin entry hidden by default

- The public ajgameid and game catalogue headers no longer expose an Admin button.
- Their existing login entry is shown only when the owner opens the page with `?admin=1`, matching the main booking page behavior.
- The game-picker cache version was bumped so embedded catalogue sessions receive the updated header.

## 2026-09-01 — ajgameid LIFF-only identity and compact mobile cards

- The normal website no longer initiates LINE login; LIFF initialization is restricted to the LINE in-app browser.
- A verified LIFF session shows the customer's LINE Unique ID in the top-right header.
- The copy confirmation uses the rental guide outside LIFF and opens AJ LINE only for a verified LIFF session.
- Removed the legacy `resultsHint` and footer output and tightened the two-column mobile catalogue layout.

## 2026-09-01 — Editable game ordering across every console

- `game_index.html` preserves the existing catalogue sequence as a numeric `orderId` and exposes it as an editable, globally unique ID order in Admin without changing the internal game key used by booking selections.
- Every public console section, the embedded booking picker, and the Admin list use the same priority rule: games not ready for service appear first, ordered by ready date from farthest to nearest; all other games follow the editable ID order.
- A ready date is required whenever “not ready for service” is selected. Ordering labels, validation, and availability copy are bilingual.
- New games receive the next available ID order unless Admin chooses another unused number. The booking page game-picker cache version was bumped to `20260901-1`.
- Regression tests, inline-script parsing, desktop bilingual checks, and a 375px mobile overflow/error check pass.

## 2026-08-30 — Analytics disclosure and social footer

- The before-rental landing panel now shows the complete bilingual anonymous-analytics disclosure near the initial trust/decision content; the existing disclosure remains below FAQ as well.
- Added a responsive site footer with bilingual AJ Game Rental copyright copy and direct, accessible SVG-icon links to AJ's YouTube, Facebook, and TikTok pages. External links open safely in a new tab.
- Social-link clicks are recorded as an anonymous analytics event and appear in the owner dashboard. Desktop and 390×844 mobile browser checks pass in Thai and English with no horizontal overflow or JavaScript errors.

## 2026-08-30 — Privacy-first website analytics dashboard

- The production booking page now sends non-blocking first-party analytics events for page visits, language changes, funnel steps, game/terms/contract actions, returning-customer verification, and LINE/Messenger/WhatsApp handoffs.
- Analytics uses random browser/session identifiers and deliberately excludes customer names, phone numbers, LINE IDs, identity documents, maps links, addresses, rental codes, and message contents. The bilingual website notice discloses this anonymous usage measurement.
- The Bot accepts only allowlisted event names and fields, rate-limits submissions, batches Google Sheets writes to a dedicated `Analytics Events` tab, and keeps booking usable when analytics storage fails.
- `/analytics/` is a separate no-index owner dashboard using the existing server-side Admin login. It provides selectable 1/7/30/90/365-day views, daily activity, weekly/monthly summaries, channel counts, funnel actions, and estimated conversion.
- Unauthenticated analytics reports return HTTP 401. The event endpoint returns HTTP 202, the production page has no new JavaScript errors in browser verification, and all 192 Bot tests pass.
- Analytics login now remains valid on the same browser for 30 days. The remembered token is signed with the configured Admin password, survives Bot restarts/deployments, becomes invalid when the Admin password changes, and is removed immediately by the dashboard Logout button.

## 2026-08-30 — Delivery area, timing, and fee FAQ aligned

- The pre-rental service line now explicitly says delivery is limited to Bangkok and the metropolitan area in both languages.
- Canonical bilingual FAQ entries are applied after Gist data loads, so stale remote copy cannot restore the old wording. The delivery section is ordered: delivery time, device-preparation time, service area, then Pattaya/Chonburi.
- The duplicate “ให้บริการพื้นที่ไหนบ้าง / Which areas do you serve?” entry is removed. The service-area answer lists Nakhon Pathom, Samut Sakhon, Samut Prakan, Pathum Thani, and Nonthaburi.
- Delivery timing now explains the 18:00 cutoff concisely. Lalamove/Grab and the estimated 1–2 hour transit time are consistent in FAQ and rental steps. Delivery-fee FAQ copy includes the actual app rate, 3–6 day return-trip benefit, 7+ day round-trip benefit, and customer-paid overage above ฿100.
- Verified the Gist-backed FAQ in a real local browser in Thai and English, including order, multiline fee formatting, removal of the duplicate area entry, and zero console errors.

## 2026-08-30 — Master Agreement wording clarified

- The bilingual rental-step guide now explains that the Master Agreement lasts one year and only its verified information and signature may be referenced for a later rental. Every rental still requires fresh confirmation of its details and Rental Terms.
- The guide and returning-customer note both require a new Master Agreement after expiry or whenever material customer information changes; the former wording that implied reusing the whole rental contract was removed.

## 2026-08-30 — Full device names in booking Flex

- The booking Flex device row now gives the device value more width and allows it to wrap. Long names such as Meta Quest variants are shown in full instead of ending in `...` in narrow LINE clients.
- The behavior is identical for Thai and English cards. A bilingual regression test covers a deliberately long device name; all 190 Bot tests pass.

## 2026-08-29 — Booking journey reduced to three steps

- Removed the automatic Finger Guide overlays. The customer-controlled rental-steps guide remains available from its button.
- Combined game selection with delivery, payment, contract, map, and returning-customer options in one Booking Details step. A game-catalog rental now defaults to “send game list later”; selecting games remains optional.
- Reduced the calculator from four steps to three: Device/Dates, Booking Details, and Review/Send. Existing saved drafts are clamped safely into the new flow.
- The general Connect/Refresh LINE button is hidden; LINE connection is requested only by flows that actually need it. Existing connected customers still see Rental History.
- Returning customers accept identity/contact reuse and the current Rental Order/Rental Terms with one combined checkbox.
- Before submission, the generated identifier is labelled “รหัสรายการชั่วคราว” / “Temporary order ID”. The rental summary and booking Flex now say “ยอดรวมก่อนค่าจัดส่ง” / “Total before delivery”.
- Verified JavaScript syntax and the three-step/default-game behavior in a real local browser. No browser console errors were reported. All 189 Bot tests pass.

## 2026-08-29 — Master Agreement + Rental Order rollout

- The existing signed identity contract is now described as a **Master Agreement**. It records verified identity, signature, and general Rental Terms acceptance for one year; it no longer claims that the whole old contract is reused for every future rental.
- Returning-customer discount and agreement eligibility are separate. Discount history alone never authorizes reusing a signature.
- The booking page stores the verified Master Agreement metadata only after the Bot API has verified either a LINE User ID or the existing manual returning-customer challenge. A customer without LINE cannot retrieve agreement metadata before that challenge succeeds.
- A valid agreement opens a bilingual confirmation modal showing agreement number/expiry and the current Rental Order number. One combined checkbox confirms unchanged identity/contact details and current-order/Rental-Terms acceptance.
- The structured booking message carries agreement/order metadata. The Bot creates a separate Rental Order PDF and the LINE booking Flex can show buttons for the Master Agreement, current Rental Order, and Rental Terms.
- An expired or missing agreement does not skip the contract flow; the returning-customer price discount may still apply independently.

### Delivery App handoff still required

- Persist these optional fields on each booking: `masterAgreementId`, `masterAgreementSignedAt`, `masterAgreementValidUntil`, `masterAgreementPdfUrl`, `rentalOrderId`, `rentalOrderPdfUrl`, `rentalOrderAcceptedAt`, `rentalTermsVersion`, and `rentalTermsUrl`.
- Booking Confirm Flex and My Rentals (active/history) must display the immutable agreement/order references captured for that rental. Never replace historic rows with the customer's newest agreement.
- Continue enforcing customer ownership before redirecting to either PDF, as the existing `/c/my/contract` route does.

## 2026-08-29 — Booking Flex labels no longer truncate

- Thai and English booking Flex cards now wrap Google Maps, payment-summary,
  and bank-transfer headings instead of displaying ellipses on narrow LINE
  clients. Summary labels can wrap while numeric values stay aligned.
- The compact identifier label is now `รหัสเช่า` / `Rental ID`, while the full
  Rental ID value remains prominent.
- Bot syntax and all 183 automated tests pass.

## 2026-08-29 — Full dates in booking Flex cards

- Thai and English booking Flex date rows now split their width evenly between
  label and value, so `DD/MM/YYYY` remains fully visible instead of ending in
  an ellipsis on narrow LINE clients.
- Bot syntax and all 182 automated tests pass.

## 2026-08-29 — Contract-completion LINE Flex handoff

- Only the contract form's `จองผ่าน LINE` / `Book via LINE` completion action
  now enters the verified booking LIFF and links the signed-in LINE Unique ID to
  the same Rental ID. Messenger, WhatsApp, and the PDF action are unchanged.
- The Bot sends the booking Flex first with the rental-contract action removed,
  because the customer has already completed the agreement. It then sends the
  existing contract-ready Flex with the PDF and payment instructions directly
  below it.
- Thai and English use the booking language throughout. The completion handoff
  has bilingual progress, success, and failure messages, and duplicate taps are
  idempotent for the same LINE user and booking context.
- Bot syntax and whitespace checks pass, and all 181 automated tests pass.

## 2026-08-29 — Chat booking no longer double-checks the same hold

- LINE, Messenger, and WhatsApp now acquire one server-side booking hold only,
  after the final Rental ID is available. The former provisional hold followed
  by a second hold/refresh was removed because one click could fail between the
  two checks and incorrectly report that queue verification failed.
- If the historical Rental ID Sheet is temporarily unavailable, checkout now
  uses the existing allocator/offline collision-resistant suffix instead of
  blocking every chat channel with an unrelated queue error.
- The real queue conflict check remains active before preparing each channel's
  message or payment link. Syntax, whitespace, endpoint, and source-flow checks
  pass for LINE, Messenger, and WhatsApp.

## 2026-08-29 — No-contract Rental Terms acknowledgement

- Selecting the no-contract option now opens the complete bilingual Rental
  Terms before the option can be enabled. The renter must explicitly check an
  acknowledgement and continue; closing or cancelling leaves the option off.
- The acknowledgement stores its timestamp, language, and terms version in the
  booking payload. Existing saved no-contract selections without the current
  acknowledgement are reset and must be accepted again.
- Thai and English booking messages state that the renter acknowledged the
  terms and include the matching-language read-only terms link. The LINE Flex
  card presents the same status and link; Messenger and WhatsApp use the same
  localized plain-message output.
- The standalone terms page opens in the booking language, supports an explicit
  Thai/English switch, and is safely frameable only by the AJ booking origin.
- AJ Console syntax and whitespace checks pass. AJ Bot syntax and all 179 tests
  pass, including both terms-page languages and both Flex-card languages.

## 2026-08-28 — Book via LINE verified LIFF handoff

- Only the `จองผ่าน LINE` / `Book via LINE` confirmation now enters the
  production booking LIFF before opening the AJ Official Account chat.
- LIFF obtains the signed-in LINE profile and sends its access token to the Bot;
  the Bot verifies that token with LINE and links the resulting LINE Unique ID
  and display name to the same Rental ID/booking context.
- After the verified link, the existing AJ chat opens with the complete booking
  message prefilled and still waiting for the customer to press Send. Copy,
  WhatsApp, and Messenger flows are unchanged.
- The durable booking-row update retries briefly to cover the race between the
  booking page's background Sheet append and the LIFF transition. The chat only
  opens after that link succeeds; otherwise LIFF shows a bilingual retry action.
- AJ Console inline JavaScript and Bot syntax checks pass; all 171 Bot tests pass.
- Follow-up: verified identity now links to the live booking context immediately
  and the slower Sheet persistence retries in the background, so LIFF no longer
  waits on Apps Script. Safari shows a clear “LINE has been opened” handoff page
  with an Open LINE again action instead of appearing to jump back to the home page.

## 2026-08-28 — Full bilingual contract terms and channel-specific refunds

- Web terms and the two-page contract PDF now share the same late-return,
  damage, two-day extension, delivery/return-time, inspection-photo, and GPS
  conditions in Thai and English.
- Late charges explicitly count any partial day as one full day. The accidental
  empty third recovery-cost item was removed.
- The refund section now states that cash refunds are never available. The web
  explains Thai-bank and Wise timing separately; each generated PDF prints only
  the selected route's timing and details. Thai-bank refunds are due after
  return inspection within the return date, while Wise states 1-3 business days
  and includes the three official help links.
- Page-one term labels and page-two clause headings/key phrases are bold. Both
  languages remain two A4 pages with signatures on both pages.
- JavaScript syntax, rendered four-page visual QA, and all 170 Bot tests pass.

## 2026-08-28 — Admin After Work ฿999 selector

- The Bot Admin booking editor now detects the existing After Work 3 Nights
  conditions for ฿400/day consoles: a three-day rental beginning Monday or
  Tuesday.
- Eligible bookings display a bilingual green checkbox for the ฿999 promotion.
  Selecting it inserts the ฿201 promotion discount and recalculates the total
  and pay-on-delivery amount; removing eligibility also removes the promotion.
- Existing bookings that already contain the promotion reopen with the option
  selected. The cost rows remain editable for exceptional Admin adjustments.
- JavaScript syntax and all 167 Bot tests pass.

## 2026-08-28 — Legacy foreign-renter history in returning discount checks

- Returning-customer eligibility now also reads the legacy English Google Form
  responses in spreadsheet `13nL...lJzJk`, gid `19272404`.
- The source supports exact first name + last four Passport characters and the
  existing exact first name + phone fallback. Header matching follows the sheet's
  real English columns, including `Passport No.` and `Mobile Number`.
- The Admin eligibility tester can show matched foreign legacy details and labels
  this source separately in Thai and English.
- Bot tests pass 166/166 and the LIFF cache-buster was updated.

## 2026-08-28 — Two-page contract signatures and ajgameid copy guide

- Thai and English contracts now use the verified local two-page A4 generator in
  production, including the expanded late-return and damage clauses.
- Both lessor and renter signatures appear on pages 1 and 2, with a comfortable
  gap after each page's final paragraph instead of being pinned to the page edge.
- `ajgameid/index.html` adds the existing bilingual rental-guide action to the
  successful-copy popup as a full-width green play button above OK.
- All 163 bot tests, syntax checks, bilingual browser checks, and four rendered
  PDF page inspections passed before release.

## 2026-08-27 — Rental-change FAQ

- Added a bilingual FAQ explaining that the start date or rental duration may
  be changed once, within 15 days of the original date, with notice by 12:00 on
  the preceding day and subject to availability.
- The same FAQ points customers to LINE > “คิวเช่าของฉัน” / “My Rentals” for
  accessory additions, or to an admin when using another channel.
- FAQ data is normally pulled from the shared Gist. `normalizeFaq()` therefore
  inserts this item immediately after the cancellation/refund question when it
  is missing, so existing cached and remotely managed FAQ lists also receive it.
- Applied independently to `index.html` and `index-demo.html`; no page was copied
  over the other.

## 2026-08-26 — One-time rental rescheduling clause

- Added a new item 4 to the Thai and English rental terms: a renter may change or postpone the rental start date once, within 15 days of the original date, subject to availability, and must notify AJ before 12:00 on the day before the rental starts. Existing items shift down automatically. The final wording was shortened for readability.
- The generated Thai/English contract PDF includes the same rule. A Thai test contract with an Additional notes value remains on one signed A4 page, and the shared Telegram/Discord/email message builder includes the note.
- LIFF app cache-buster updated. Bot tests pass 151/151. Bot production commit: `60824ce`.

## 2026-08-26 — Availability refresh no longer contradicts the calendar

- Fixed a race where the calendar continued showing the last successful queue snapshot as available, but a later transient refresh error immediately blocked Step 1 and disabled the Next button.
- Queue refresh now retries both independent availability sources once. A successfully verified snapshot remains usable for five minutes while a background refresh is pending or temporarily fails, keeping the calendar, readiness message, and Next button consistent.
- Booking safety is unchanged: before retaining the server-side booking hold, the site still requires a fresh live availability response. A cached snapshot can help the customer continue through the form but cannot finalize a conflicting booking.
- Verified the reported Xbox Series X period (30 Aug–2 Sep 2026) in Thai and English at desktop and 390×844 mobile sizes: the calendar accepts the three-day range, Step 1 reports ready, Next is enabled, and the browser console has no errors. Inline JavaScript and `git diff --check` pass.

## 2026-08-26 — Admin eligibility results show matched private details

- After an eligible result, the Admin tester now fetches customer details through a separate Bearer-token-protected endpoint. The public customer eligibility API remains Boolean/source-only.
- The Admin result shows matched name, phone, full Thai ID/Passport, latest rental dates, Rental ID, device, and deposit-refund bank/account details. Missing legacy fields are labeled as not recorded rather than inferred.
- Added an explicit private-information warning and responsive definition-list layout in Thai and English.
- Verified production assets and confirmed the details endpoint returns HTTP 401 without a valid Admin session. Bot tests pass 148/148. Bot commit: `bbd3d5a`.

## 2026-08-26 — Admin returning-customer eligibility tester

- Added a dedicated `ทดสอบสิทธิ์ลูกค้าเก่า` card to the authenticated LIFF Admin home. It calls the same eligibility API used by customers and displays only eligible/not eligible plus the matched source—never another customer's record.
- The tester switches independently between Thai and English and supports three paths: phone/name + last four ID/Passport characters, first name + phone, and first name + last five Rental ID characters.
- Added concise bilingual validation/status copy, responsive mobile styling, and cache-busters for both JS and CSS.
- Verified the Admin flow in the real local server at a 390×844 viewport: language and method switching work with no horizontal overflow. Production assets were verified after deployment. Bot tests pass 146/146. Bot commit: `2aebb35`.

## 2026-08-26 — Returning discount reads legacy rental agreements

- Returning-customer verification now reads the legacy Google Form agreement responses in spreadsheet `15pbl...SwkQUQ`, gid `1940708406`, in addition to current Contracts, confirmed Rental History, and Delivery Customers.
- Columns are resolved from their real headers (including `เลขบัตรประจำตัวประชาชน` and `เบอร์โทรศัพท์ที่ติดต่อได้`) rather than fixed positions.
- Thai verification requires phone + last four ID characters; the no-ID fallback requires exact first name + phone. English verification requires first name + last four Passport characters. Mismatches remain rejected.
- Production API checks for the reported customer returned `eligible: true` both through legacy-contract identity and the phone fallback. Bot tests pass 145/145. Bot commit: `d3dde5c`.

## 2026-08-26 — Renter notes preserved across contract outputs

- The LIFF agreement form now snapshots the live Additional notes value before asynchronous image compression and submission, preventing mobile input methods or writing-assistant overlays from leaving the shared payload blank.
- The same normalized `notes` value continues to feed the PDF and the one shared message used by Telegram, Discord, and email; it is now also retained in local contract metadata for audit/recovery.
- Bumped the LIFF cache-buster and verified the new script on production after deployment. Bot tests pass 143/143. Bot commit: `3bab091`.

## 2026-08-26 — Contract checkbox compatibility

- Fixed contract submissions from pages opened before a deployment where a checked native checkbox can arrive as the HTML value `on` instead of Boolean `true`.
- The server accepts only recognized checked values (`true`, `on`, or `1`) for privacy acknowledgement, agreement consent, and rental terms; missing, unchecked, and false values remain rejected.
- Validation errors for these fields now show clear Thai/English instructions instead of the raw Zod message `Invalid input: expected true`.
- Bumped the LIFF app cache-buster and verified the production assets after deployment. Bot tests pass 142/142. Bot commit: `071e84c`.

## 2026-08-25 — Contract booking costs follow the selected language

- The rental-agreement page now localizes structured booking-cost labels every time it loads or changes language, rather than retaining the language used on the booking page.
- Thai booking context switched to English now shows English rental, After Work promotion, review discount, returning-customer discount, payment-fee, and deposit labels; switching back restores Thai.
- The localized rows are also stored in the submitted `bookingCosts`, so the PDF and shop notifications use the agreement language while all amounts and pricing calculations remain unchanged.
- Production and local browser checks passed for Thai → English → Thai, including the hidden submission value and default Thai/Foreigner customer type. Bot tests pass 140/140.

## 2026-08-25 — Selective Trust/privacy and Booking-flow release

- Prepared a production release from the latest remote `main` rather than the
  locally advanced worktrees, so unrelated contract, delivery, pricing, game-ID,
  and admin-security commits are not included.
- The booking page now adds bilingual privacy reassurance beside the rental
  contract and returning-customer verification, without changing eligibility or
  pricing calculations.
- The rental-agreement form explains document purpose, access limits, 30-day
  document-copy deletion, and the existing one-year agreement/data-retention
  limit in Thai and English. Submission now requires an explicit privacy
  acknowledgement, validated by both the browser and server schema.
- Booking steps now expose bilingual live readiness, keep later steps locked
  until prerequisites and a successful queue check exist, and provide direct
  queue retry actions in the form and calendar.
- Verified at a 390×844 mobile viewport in Thai and English. The website inline
  script passes `node --check`; the bot suite passes 138/138; pricing and payment
  implementation files are unchanged by this selective release.

## 2026-08-24 — Rental agreement works with and without LINE

- The production booking page now offers two agreement routes outside LINE:
  `Open with LINE` uses the existing contract LIFF, while `Continue in browser`
  opens the same contract form through the direct HTTPS `/liff/` route.
- Both routes use the same short booking-context token and preserve Rental ID,
  language, device, dates, games, add-ons, payment, promotion, discounts, and
  delivery-map data. There is still only one contract form and submission API.
- When the booking page is already inside LINE, the agreement button skips the
  chooser and continues through LIFF. LINE booking messages keep the LIFF URL;
  Messenger, WhatsApp, and copied booking messages now use the direct web URL
  so customers without LINE are not prompted to install or open it.
- The chooser is bilingual, mobile responsive, keyboard-cancellable, and does
  not mark the Finger Guide contract step complete when the customer cancels.
- Verified locally in Thai and English at desktop and 390×844 mobile sizes.
  The direct web contract loaded without a LINE redirect, inline JavaScript and
  `git diff --check` passed, and all 133 bot regression tests passed.

## 2026-08-24 — Returning-customer fallback through Delivery App Customers

- Manual phone verification now checks both the existing confirmed rental history and the Delivery App Customers tab (`gid 281638460`).
- A customer without an AJ Contract can qualify when the normalized first name and phone number match the same Customers row; matching only one value never grants the discount.
- Rental-ID verification remains restricted to confirmed rental history and is not weakened by this fallback.
- The Customers reader supports both named-column sheets and the legacy fixed layout (`UUID`, name, phone, Maps URL, timestamp).
- Bot tests pass 131/131, including exact match, mismatched name/phone, and legacy headerless Customers cases.

## 2026-08-23 — One-page rental agreement and note notifications

- The local A4 agreement generator now uses a compact bottom signature area so a normal completed contract, including a renter note, stays on one page without shrinking the existing body text.
- Exceptionally long content can still flow safely to another page instead of overlapping the signatures.
- A rendered Thai contract matching the reported Nintendo Switch 2 case was visually checked: all sections, the note, and both signatures fit cleanly on one A4 page.
- Contract notes are now included in the single shared notification message sent to Discord, Telegram, and email.
- Bot tests pass 129/129, including regressions for one-page signed PDF layout and note propagation.

## 2026-08-23 — After Work 3 Nights promo across four daily rates

- The Monday/Tuesday-start, exactly-three-night After Work promotion now supports every requested daily-rate tier: ฿300/day → ฿777, ฿350/day → ฿888, ฿400/day → ฿999, and ฿500/day → ฿1,299.
- Thai and English calendar cells, booking summaries, and share messages display the rate-specific promo price instead of a fixed ฿999 label.
- Structured booking costs carry the same rate-specific promo label and discount into the LIFF rental agreement; PDF totals continue to calculate from those rows without recomputing or losing the discount.
- Review discounts remain ฿50 each whenever any After Work tier applies, and the returning-customer 10% discount continues to apply last.
- Frontend syntax and eligibility checks pass for all four tiers and invalid weekday/duration/rate cases. Bot tests pass 127/127, including a PDF regression covering all four promo tiers.

## 2026-08-23 — First-name matching and resilient availability loading

- Manual returning-customer checks now require the customer's first name only; surname is explicitly not required in Thai and English. The Rental ID suffix or phone must match a `Confirmed` row with the same normalized first name.
- A repeated five-character Rental ID suffix is therefore safe when the first names differ. Multiple confirmed rows with both the same suffix and first name still fail closed.
- English Passport verification also uses first name only, while Thai ID verification keeps phone plus the last four Thai-ID digits.
- Availability now races the existing Apps Script request against a same-origin bot proxy with a 30-second server cache. The first valid response wins, and the calendar no longer waits for queue-closure or booking-hold refreshes before showing dates.
- Local UI verification showed available calendar cells after 4.5 seconds with no stuck checking or queue-error state. Bot tests pass 126/126 and frontend syntax/diff checks pass.

## 2026-08-23 — Returning-customer verification without an ID/Passport record

- The bilingual returning-customer dialog keeps the existing contract-based verification and adds an explicit branch for customers whose Thai ID or Passport was not recorded.
- That branch verifies either the last five characters of a previous Rental ID or a previously supplied phone number against `Line / WhatsApp LOGs`. Only rows whose status is exactly `Confirmed` qualify.
- Five-character Rental ID suffixes can repeat across dates, so the API fails closed unless exactly one confirmed row matches. Phone lookup accepts 8–15 digits and ignores formatting.
- A switch beside the Rental ID field changes the lookup to phone, and a “How to find Rental ID” control reveals the supplied Thai or English example image in the dialog.
- LINE Unique ID auto-verification remains the first choice and bypasses this dialog when a confirmed rental is already linked.
- Bot verification: 125/125 tests pass, including pending/cancelled rejection, ambiguous Rental ID rejection, and confirmed phone matching.

## 2026-08-23 — Review discounts during After Work promotion

- When After Work 3 Nights sets the rental price to ฿999, the Google Maps and Facebook review discounts are now ฿50 each instead of ฿100 each.
- Step 3 labels switch dynamically between ฿50 for eligible After Work dates and the normal ฿100 for all other rentals in both Thai and English.
- Summary, booking messages, and rental-contract handoff use the same calculated ฿50 amounts; the returning-customer 10% discount continues to apply last to the remaining eligible balance.

## 2026-08-22 — Rental-agreement minimum-age notice

- The production Step 3 rental-agreement card now states in Thai and English that the person entering into the rental agreement must be at least 20 years old.
- The warning appears only in the branch where the customer will complete a rental agreement; no-contract behavior and pricing are unchanged.

## 2026-08-22 — Dedicated LIFF endpoint for the production booking site

- Production `index.html` now uses LIFF ID `2010212481-IXO3gDQp` for the main booking website. The former ID belongs to the Delivery App and is no longer used by production booking-page LINE initialization.
- Browsers that retained the former Delivery App LIFF ID in `aj_liff_id` automatically remove only that obsolete value and migrate to the new production ID. Custom/non-matching values remain untouched.
- The rental-contract LIFF ID and `index-demo.html` are unchanged.

## 2026-08-22 — Automatic LINE returning-customer verification

- On page startup, an existing LIFF login is detected without forcing a login. The LINE access token is verified with LINE server-side when available. LINE's in-app browser can retain the known LINE User ID while exposing no LIFF access token on the direct production URL, so that validated opaque `U` identifier is now a rate-limited fallback for the same server-side history lookup.
- A verified LINE User ID qualifies through either an `AJ Contract` row or a `Line / WhatsApp LOGs` Rental History row whose status is exactly `Confirmed`. Merely submitted `Pending` records and `Canceled` records never qualify.
- Customers without a LIFF session, without a linked LINE User ID, or without matching history retain the existing bilingual partial-identity verification fallback.
- When LINE eligibility is found, the page automatically selects the 10% returning-customer discount, keeps the contract branch consistent, and skips the corresponding Finger Guide questions. Step 3 shows a prominent bilingual green confirmation above the already-checked discount box. The manual partial-identity check continues to search contract rows only.

## 2026-08-22 — Returning-customer eligibility and newest-first event cards

- The 10% returning-customer checkbox now opens a bilingual eligibility dialog before it can affect pricing. Thai customers enter their prior-rental phone number plus the last four Thai-ID digits; English customers enter their agreement name plus the last four Passport characters.
- The bot checks those two values against prior contract rows server-side, returns only `eligible: true/false`, rate-limits attempts, and never returns identity or contract details to the booking page. Invalid, unavailable, and no-match states leave the discount unchecked.
- Customer Reviews & Past Events now places newly added Admin entries first. Added “TILOG-LogistiX 2026 at BITEC Bangna” as the first current card, with a 1000×1000 optimized image and the supplied Facebook detail link.
- Bot verification: 119/119 tests pass, including Thai/English partial-identity validation and renter-type matching.

## 2026-08-22 — Wise business-day guard and restored Step 3 order

- English Wise full payment is disabled on Saturdays, Sundays, and the 2026 Bank of Thailand financial-institution holidays. The card explains why it is unavailable and any previously selected Wise value falls back safely to balance on delivery.
- Production Step 3 is again ordered as Board Game Bundle → Google Maps → returning-customer discount (and its review discounts) → rental contract choice/link → payment.
- Thai and English returning-customer labels now state that the 10% discount is for returning customers only; review cards carry the same eligibility badge, while the one-year agreement warning remains intact.
- The finger guide follows the same visual order in both languages, including the returning-customer and no-contract branches.
- Returning-customer identity verification was intentionally not enabled yet. Recommended next step is a server-side eligibility endpoint with rate limiting and a short-lived signed eligibility token; do not expose or query Thai ID/passport records directly from the browser.

## 2026-08-21 — All rental-agreement handoffs use LIFF

- Booking messages shared through LINE, Messenger, and WhatsApp now carry a `liff.line.me` agreement URL even before a LINE user ID is known, allowing LIFF to capture the customer's LINE profile when opened.
- Structured booking context tokens now travel in the LIFF URL instead of a direct Render `/c/` URL, preserving device, dates, duration, delivery map, games, add-ons, and every applicable discount.
- LIFF Admin booking corrections now return and copy the same LIFF agreement URL in Thai and English; the Rental ID still reloads the corrected structured booking.

## 2026-08-21 — English booking copy says Thai QR Scan

- The generated and rebuilt English booking message now labels the balance-on-delivery method “Thai QR Scan”; payment-page and Thai copy are unchanged.

## 2026-08-21 — Removed cash from English payment copy

- English payment options and generated/rebuilt booking messages now list Thai QR, Card, and E-Wallet for the balance due on delivery without offering cash.
- Removed the obsolete English cash-payment sentence from the admin-managed FAQ in the production Gist.
- Thai payment copy and behavior are unchanged.

## 2026-08-21 — Complete corrected booking copy and faster Admin save

- Corrected booking copy now includes a non-zero delivery fee even when a legacy dedicated field still contains `0`; the Admin form also derives that field from an existing Thai or English delivery cost row and stores one canonical row on save.
- Successful Admin corrections append the reusable rental-agreement link to the copied Thai/English booking details unless No contract is selected.
- Reservation cancellation copy now names the exact deposit: Thai bank-transfer reservations are ฿200; English card/E-Wallet/Thai QR bank-transfer reservations are ฿1,000.
- Removed the redundant post-write Apps Script read from Admin booking saves. It could return stale data and made mobile requests time out after the write had already succeeded. Save progress/failure labels are now specific to saving rather than sending.
- Bot verification: 118/118 tests pass, including a regression for `deliveryFee: 0` plus a `Delivery fee = ฿300` cost row.

## 2026-08-21 — Bilingual Admin booking correction and delivery fee

- LIFF Admin > Bookings now includes an explicit TH/EN output-language selector and a dedicated delivery-fee field.
- The delivery fee is stored with the structured booking and appears exactly once in rebuilt Thai or English booking details.
- The edit screen can copy the untouched original customer booking message before any correction. After saving, the result screen can copy the newly rebuilt booking message as well as copy/open the rental-agreement link.
- The selected language controls both the rebuilt booking message and the generated agreement URL.
- Bot verification: 117/117 tests pass.

## 2026-08-21 — Admin booking correction now returns a contract link

- Saving LIFF Admin > Bookings now refreshes any seven-day in-memory booking context so the contract does not reload stale pre-edit pricing.
- A successful save shows a reusable rental-agreement URL for the same Rental ID, with Copy and Open actions. No replacement Rental ID is created.
- For an accidental returning-customer discount, remove the discount row, restore total/upfront/on-delivery values, leave No contract unchecked, save, and send the generated link.
- Bot test suite: 116/116.

## 2026-08-20 — English deposit-refund guidance restored

- Production payment options again state: “Deposit refund: Wise (1–3 business days) or Thai bank transfer, if available.”
- The English note includes links to Wise transfer timing, transfer policy, and country coverage. Thai wording is unchanged.

## 2026-08-20 — PS5 bundles hold every physical device

- A PS5 bundle booking now sends an atomic multi-device hold containing PS5 plus the selected physical bundle device: PS Portal, PS VR2, Logitech G29, or PS FlexStrike Wireless Fight Stick.
- The booking-hold API exposes each held device to availability polling, so a bundled peripheral is blocked from standalone and other bundle bookings for the same dates.
- Multi-device holds are stored and restored together in the customer's browser while remaining compatible with older single-device hold data.

## 2026-08-20 — LINE booking message fallback on desktop

- LINE booking handoffs still use the official message URL so mobile opens LINE with the complete booking message prefilled.
- On desktop devices with a fine pointer, the booking message is also copied to the clipboard before opening LINE. This gives PC customers a paste-ready fallback when LINE cannot open automatically.
- Mobile user agents are explicitly excluded from the extra copy step, preserving the existing working mobile flow.

## 2026-08-18 — reliable LINE, WhatsApp, and Messenger booking handoff

- Both the booking page and post-contract completion flow now use the current percent-encoded LINE OA URL (`%40ajgame`) and same-page universal navigation for LINE/WhatsApp, avoiding popup blockers after asynchronous booking work.
- Messenger no longer uses the stale numeric deep-link id. Both flows use `https://m.me/ajgamerental`, which resolves to the current AJ Page conversation.
- Messenger now has a dedicated bilingual handoff screen showing the complete booking message, a user-initiated Copy button, an Open Messenger button, and instructions to paste and tap Send. Opening retries the copy but still opens the universal fallback if clipboard permission is denied.
- LINE and WhatsApp carry their message in the supported URL and no longer depend on clipboard permission. WhatsApp remains English-only by product design.
- Verification: bot test suite 112/112; website inline syntax, diff check, and static regression checks for all three channel URLs pass.

## 2026-08-18 — LINE verified-slip Thai wrapping

- Corrected the target after screenshot clarification: the payment-purpose value remains `รอร้านตรวจสอบประเภทยอด`. The explanatory sentence below the rows now forces a break after `และจะตรวจสอบว่า`, keeping `ยอดนี้` together at the start of the next line instead of letting LINE strand `ย` at the end of the previous line. English copy is unchanged.
- Bot test suite: 111/111, including exact assertions for the unchanged purpose value and corrected explanatory newline.

## 2026-08-18 — net-balance loyalty discount and real 30-minute hold configuration

- Returning-customer 10% now applies last to the remaining eligible console rental balance: regular rental/accessories, less After Work, console promotions, and fixed Google/Facebook review discounts. Example: PS5 ฿1,200 − After Work ฿201 − reviews ฿200 = ฿799; loyalty rounds 10% to ฿80.
- Summary UI, structured contract handoff, and Thai/English booking messages list discounts in that same calculation order. The bot does not recalculate them: LIFF and PDF sum the signed booking-cost rows received from the website.
- Root cause of production still showing 10 minutes: `src/config/env.js` supplied its own 10-minute fallback to the 30-minute hold store. The server fallback is now 30, `render.yaml` explicitly sets `BOOKING_HOLD_MINUTES=30`, and a regression test asserts the server configuration—not only the standalone store.
- Bot verification: 111/111 tests pass. Production must report `ttlSeconds: 1800` before the 30-minute rollout is considered live.

## 2026-08-18 — Visible booking-share feedback and hold countdown

- Production `index.html` now shows an inline, accessible status directly below the LINE / Messenger / WhatsApp buttons as soon as the customer confirms. All share buttons are locked while the message is being prepared and for 12 seconds after the chat opens; the status survives returning from the chat app for 60 seconds. Thai and English copy explicitly tells the customer to send the prepared message in the chat, avoiding a false “sent automatically” claim.
- Calendar hold rendering now takes priority over the generic unavailable state for the current browser's hold and for capacity-blocking holds from other customers. Cells show `กำลังจอง · เช็คใหม่ใน N นาที` / `In progress · retry in N min`, calculated from the real hold expiry.
- Verified the production page at a 375×812 viewport in Thai and English with no browser console errors; inline JavaScript passes `node --check`.
- Follow-up review fixed the return-from-chat lock lifecycle: `lockedUntil` is persisted separately from the 60-second visible status, so Safari bfcache cannot unlock immediately or accidentally keep buttons locked for the full status duration.
- A production follow-up fixed two calendar regressions seen on iOS: failed first-load availability no longer remains labelled “checking” forever, concurrent callers now await the same in-flight refresh, and the customer's own 10-minute hold is persisted locally and merged back after Safari reload/bfcache or a backend instance change. The last successful availability payload is cached for display while the slow Apps Script refreshes; creating a new hold still requires a successful fresh refresh.
- Final root-cause review found `renderMonth()` was overwriting every busy cell's specific note with the generic unavailable label after `calendarDayStatus()` had already returned the hold countdown. That overwrite was removed. Render was retriggered after the production booking-hold endpoint was found returning `404`; the endpoint is now live. End-to-end production verification against a real Xbox Series S hold showed dates 18–21 as `In progress · retry in 4 min` and `กำลังจอง · เช็คใหม่ใน 4 นาที`, with no browser console errors.
- Hold acquisition is now the first network action after booking confirmation, using a provisional unique rental code when the final code is not ready; slow availability, payment-link, contract-context, and Sheet work happens only after the atomic hold exists. Open calendars poll the lightweight hold endpoint every 3 seconds and apply its result immediately without waiting for the slow Apps Script. Hold TTL is 30 minutes to cover contract completion and payment, while failed booking preparation releases the hold.
- Production concurrency verification: a second calendar that was already open changed to the hold label within 3.5 seconds, and a second overlapping acquisition returned HTTP 409. The frontend is live. The bot's 30-minute TTL commit is on `main`, but Render was still reporting `ttlSeconds: 600` after repeated checks, so the service needs a successful/manual deploy before production TTL becomes 30 minutes.

Running handover log between sessions and between assistants. Read at the start
of a session, update at the end. Newest entry first.

---

## 2026-08-18 — discounted contract totals and booking holds

### Fixed

- Contract pricing from the booking context is no longer overwritten by the
  catalog's undiscounted total in the bot backend. The LIFF form and local PDF
  independently sum the signed booking-cost rows, so PS5 ฿1,200 − After Work
  ฿201 + deposit ฿2,000 is stored and printed as ฿2,999 rather than ฿3,200.
- Added a server-side booking hold API and integrated it into every production
  booking action. Holds are atomic within the running bot service, scoped by
  physical model and overlapping dates, capacity-aware, and expire
  automatically after 10 minutes. `BOOKING_HOLD_MINUTES` can change the TTL.
- The booking page reads active holds with availability. A held last unit is
  unavailable in the calendar and the selected range explains that one booking
  is in progress with the remaining wait in minutes. The same browser can
  refresh its own hold without blocking itself.

### Verification

- Bot test suite: 102/102, including overlapping, refresh and expiry hold cases
  plus signed PDF booking-total calculation.
- Local API returned 201 for the first PS5 hold and 409 for a second overlapping
  hold; hold listing returned a 600-second TTL.
- Production booking page loaded in-browser, calculator rendered, and browser
  console had no errors. Inline JavaScript syntax and both repos' diff checks
  pass.

### Operational note

- Holds live in the bot process, which is sufficient for the current single
  Render instance. If the service is scaled to multiple instances, move the
  hold store to Redis/Postgres so all instances share the same atomic lock.

## 2026-08-17b — booking/steps/terms wording (both repos)

### Fixed

- Booking message (web `index.html` + bot `line.js`): added a "deposit
  refunded 100% when returned complete" line under the early-return line;
  reworded the reservation warning to point at the details above and end with
  a pointing hand (reservation variant only, both languages); Thai reservation
  footnote now says bank transfer; removed a doubled blank line before the
  amount due on delivery in the web Thai cash message (bot already collapses
  blank runs).
- Rental steps (web): transport both ways only, online service only with no
  shop pickup/return, dropped "if convenient" on the return confirmation, added
  a one-year-contract note. Removed "full deposit refund on return" from the
  Before rent terms line. Returning-customer hint notes a contract over a year
  old must be redone.
- Contract terms (bot LIFF `app.js`): cancellation clause now withholds the
  reservation fee too; new clause: contract valid one year, redo after.
- Contract PDF (`pdf.js`): 100% refund note under the refund account and the
  one-year term. Added a page-break guard — flowing content that reaches the
  signature zone starts a new page; normal contracts stay one page, a
  worst-case foreigner contract now flows to two instead of overlapping the
  signatures.

### Watch out for

- The rental clauses now live in two places: bot LIFF `termsCopy` (numbered
  list) and, for the one-year clause only, `pdf.js`. Update both if the terms
  change again.
- The full-payment warning ("before making payment") was left in the old
  `⚠️…⚠️` form; only the reservation warning was restyled, per the request.
- The Thai reservation warning reads "อ่าน…อย่างด้านบนละเอียด" verbatim as
  requested; the phrasing is slightly awkward if a future edit wants to smooth it.

### Verification

- Bot suite 97/97. Web: TH/EN booking footer, single-blank spacing, steps
  footnotes, terms line, returning hint all confirmed in-browser. PDF: normal
  1 page, worst-case foreigner 2 pages, Thai strings render.

---

## 2026-08-17

### Fixed

- Restored Beam only for the English “Balance on delivery” reservation option.
  It creates an exact ฿1,000 link with Card, E-Wallet, and Thai QR scan enabled;
  the English booking message, contract-completion Flex card, and shop
  notification include that link and its 12-hour expiry. Thai reservation and
  both Thai/English full bank-transfer options remain on the AJ Krungthai
  account and do not receive Beam links.
- The booking calendar now blocks the current Bangkok date from exactly 20:00
  onward (previously it remained selectable during the 20:00 minute).
- Restored the production Admin “Close queue” tab and the public queue-closure
  checks that were lost during the Before Rent merge. Admin authentication now
  uses the bot API again instead of credentials embedded in the static page.
- Queue closures can be permanent or scheduled with Bangkok start/end times at
  three scopes: all devices, one device type, or one device. The booking gate
  and calendar reject any rental range that overlaps an applicable closure.
  Existing boolean closures remain readable. The `Queue Closures` sheet now
  adds `Start At` and `End At` columns while preserving old rows.
- Thai reservation and full-payment bank-transfer options have temporarily
  reverted from Beam QR PromptPay to the AJ Krungthai account because SlipOK
  rejects Beam's settlement account as a different receiver. Cash/reservation
  and `bank` bookings no longer create, store, display, or forward Beam links;
  Thai booking text, contract completion text, Flex cards, and shop
  notifications show account `8690576029` instead. English ฿1,000 reservations,
  Credit Card, and E-Wallet use Beam. Restore Beam for Thai reservation and full
  bank-transfer options only after the receiver-account verification path is solved.
- The production `index.html?viewMsg=<Rental ID>` viewer now reads the bot's
  `/api/bookings/:code` endpoint first. This lets a just-created booking use the
  server-side handoff cache instead of waiting for Google Sheets propagation.
- Missing records are retried for a bounded period, then the existing Apps
  Script JSONP lookup is used as a fallback. A visible retry button replaces the
  former one-shot empty/not-found state.
- The bot's public booking lookup now permits cross-origin GET requests from the
  static booking site. No booking data is cached by the browser.
- Payment-option cards now match the supplied Thai and English reference layout:
  grouped headers, Recommended badge, stronger selected state, payment logos,
  separate fee lines, and card/E-Wallet deposit-refund notices. English Wise
  now warns that weekend and Thai-holiday payments arrive on the next business
  day. Labels use “Thai QR PromptPay” / “QR PromptPay” as requested; Beam link
  amounts and creation logic were not changed.
- Production checkout now creates real Beam links instead of the ฿1 demo
  endpoint. Thai ฿200 reservations use Beam QR PromptPay only; full Thai bank
  payments use Beam QR PromptPay in Thai and English. Card and E-Wallet links
  retain their configured fees, while English reservations retain the existing
  ฿1,000 card/E-Wallet/Thai-QR choice.
- Every Beam link expires after 12 hours. The booking page stores the expiry and
  refuses to reuse an expired cached link. Booking text, contract-completion
  text, LINE Flex cards, and shop notifications now identify Beam consistently
  and include the 12-hour notice.
- Successful Beam webhooks update the booking to “ชำระค่าจองแล้ว” for a
  reservation or “ชำระเต็มจำนวนแล้ว” for a full payment, with the amount,
  transaction reference, and payment timestamp stored against the Rental ID.
- Booking-to-contract handoff now stores a short-lived structured booking
  context before opening the LIFF contract. The context carries the exact cost
  rows and total from the booking page, including After Work, returning-customer,
  Google Maps review, and Facebook review discounts.
- The contract form, saved Google Sheet row, PDF, and post-contract LINE/Flex
  summary now preserve that exact breakdown instead of recalculating a gross
  device rate. The obsolete instruction telling staff to trust a separate chat
  total was removed in both languages.
- Contract-admin device creation now locks the Save button and changes its text
  to “กำลังทำรายการ...” / “Processing...” while the API request is pending. A
  submit guard prevents fast repeated clicks from creating duplicate rows.
- Successful device creation restores the Save button, clears the add-device
  form, keeps it open for another entry, and shows a Thai/English success popup.
  Failed requests restore the button without clearing the entered data. The LIFF
  `app.js` cache-buster was updated so admins receive the fix immediately.
- Full-payment bookings no longer show reservation-deposit cancellation text.
  The booking page, post-contract LINE text, and automatic Flex summary now all
  derive this from `paymentOption` instead of hard-coded Thai copy.
- Thai and English full Thai-bank-transfer messages keep the full-payment amount
  and bank account instructions, but omit every reference to a ฿200 reservation
  deposit. Reservation-only wording remains for payment choices that actually
  collect a reservation amount.

### Verification

- Browser-checked the Thai payment summary and confirmed the full-payment
  option is shown as Beam QR PromptPay with the exact discounted ฿2,999 total.
- Bot regression suite passes all 93 tests, including Thai PromptPay-only
  reservation links, full-payment QR links, 12-hour expiry, LINE/Flex copy, and
  webhook booking-status mapping.
- Browser-tested a PS5 contract context containing the ฿1,200 rental, -฿201
  After Work promotion, -฿80 returning-customer discount, -฿100 Google Maps
  review discount, -฿100 Facebook review discount, and ฿2,000 deposit. The form
  showed every row and the exact ฿2,619 total.
- Browser-tested the production page locally through the full booking flow:
  selecting Thai bank transfer shows the full amount due and no amount due on
  delivery.
- The booking-cost handoff and admin-device submit regression coverage remains
  green.
  lock/reset behavior, Thai/English post-contract
  text and Thai/English full-payment Flex cards.
- Inline production JavaScript syntax and `git diff --check` pass.

---

## 2026-08-16

### Fixed

- Restored the production-only After Work promotion in `index.html`: a
  ฿400/day console rented for exactly 3 days starting on Monday or Tuesday is
  discounted from ฿1,200 to ฿999.
- Restored the calendar marker (`โปร 3 วัน ฿999` / `3-day promo ฿999`) and the
  discount line in the rental summary, structured booking data, and Thai and
  English booking messages.
- Kept `index-demo.html` unchanged. This was a selective restoration from the
  former production implementation, not another production/demo file copy.

### Verification

- Browser test: PS5, 24–27 August 2026, showed the promotion, a ฿201 discount,
  and a ฿2,999 total including the ฿2,000 refundable deposit.
- Browser exclusion test: PS5 Pro at ฿500/day for the same dates did not receive
  the promotion.
- Browser console had no warnings or errors; inline JavaScript syntax and
  `git diff --check` pass.

---

## 2026-08-15

### Finished

- `index.html` and `index-demo.html` now carry the same Before rent experience;
  production was published from commit `9a33331` on 2026-08-14.
- Shortened the two delivery-promotion lines in both languages. The stated
  policy is: rentals of 3–6 days get free return delivery; rentals of 7+ days
  get both trips free, up to ฿100 per trip, within Bangkok metro.
- Renamed the social highlight section to “รีวิวจากลูกค้าและกิจกรรมที่ผ่านมา” /
  “Customer Reviews & Past Events” so it no longer implies partnerships or
  media endorsement.

### Verification

- `index.html` and `index-demo.html` are byte-identical after the copy changes.
- Inline JavaScript syntax and `git diff --check` pass for both files.
- Browser visual verification was unavailable because the in-app browser
  blocked localhost navigation in this session.

### Security still outstanding

- Admin credentials are still recoverable from client-side JavaScript.
- The Gist write token is still stored in browser `localStorage`.

---

## 2026-08-14

### In flight

**Social proof on the Before rent page (`index-demo.html` only).**
A trust strip under the four menu buttons and a swipeable row of customer
reviews after the promotions. Edited from a new "รีวิว" admin tab and synced in
the Gist under `socialProof`.

Daily Apps Script (`google-apps-script/social-proof-sync.gs`) writes
`socialProof.googleAuto` (rating, rating count, up to five reviews) and
`socialProof.facebookAuto` (follower count). The page prefers those over the
admin fields and falls back to the admin values when a sync has not run, so a
paused job shows slightly old numbers rather than an empty section.

**Waiting on the shop owner:**
- Apps Script Script Properties: `GOOGLE_MAPS_API_KEY`, `GOOGLE_PLACE_ID`,
  `FACEBOOK_PAGE_ID`, `FACEBOOK_PAGE_ACCESS_TOKEN`, `GIST_ID`, `GITHUB_TOKEN`.
  Nobody has run `findPlaceId()` or `installDailyTrigger()` yet.
- More real reviews. Four are seeded from screenshots of the Facebook and Google
  pages; the owner wants around ten. Google's sync adds at most five more.
  Do not write reviews that were not left by a customer.

**Not ported to `index.html`.** Everything above is demo-only, as asked.

### Known gaps, deliberately left

- Facebook recommendation rate and review count are typed in by hand. Meta does
  not return review text for this page and the public page rejects any client
  that is not a browser, so there is nothing to read automatically.
- The three promo cards all link to `?go=calc`. Each card's URL is admin data;
  the fix is to set them in the admin panel, not in code.
- The console card carries six lines (day rate, week rate, minimum, deposit,
  call to action). Flagged as cluttered in review; not acted on.

### Recently finished

- Before rent landing page: four-button menu, console rail with carousel arrows,
  type filters, promotions rail, terms line. Merged into `index.html` as a
  three-way merge, not a copy.
- Game picker: `chrome=compact` hides the picker page's own instructions bar and
  console tabs when embedded, with a same-origin style injection as a fallback
  for a picker page that predates the parameter.
- Catalogue page renders 24 cards per platform behind a "show more" button,
  down from all 1,237 at once.
- Bot repo: a foreigner's deposit is refunded through Wise rather than cash.
  Payout route is a single radio choice; the details, the contract PDF and the
  Discord, Telegram and email notifications all read one shared module.

### Watch out for

- `index.html` and `index-demo.html` have diverged. See `AGENTS.md`.
- Declaration order in the inline script has caused three separate
  `ReferenceError: Cannot access X before initialization` faults. `applyLanguage()`
  runs at startup; anything it touches must be declared above it.
- The browser preview pane sometimes renders blank after a resize. Measure the
  DOM rather than trusting a screenshot when that happens.
- The console keeps errors from previous page loads. Check the `?v=` in an error
  before believing it came from the current build.

## 2026-08-29 — Rental Order acceptance UX and PDF snapshot

- Returning-customer Rental Order review now appears inside the returning-customer discount card only after the customer is verified by LINE or the manual eligibility flow.
- The Rental Order modal has its own Thai/English switch, safer edge spacing, and properly spaced acknowledgement checkboxes.
- When the modal is opened by LINE, Messenger, or WhatsApp booking intent, accepting continues that selected channel immediately. Opening the review button directly accepts only the order and prompts the customer to choose a channel.
- LINE Desktop itself does not run LIFF. Desktop booking therefore stays in the external browser, enables LIFF external-browser login, returns to the same signed booking context after login, and then links the LINE account and pushes the Flex card. It no longer invokes LINE Desktop's unsupported-LIFF QR dialog. Mobile external browsers keep the standard LIFF app-launch route.
- The bot's language-specific Rental Order PDF now includes the full accepted Rental Terms snapshot and version on subsequent PDF pages for durable reference.
## 2026-08-30 — Admin review save regression fixed

- Fixed the Reviews admin Save button after the new footer social links reused the admin form's `data-social` attribute and caused `undefined.trim()`.
- Footer analytics links now use `data-analytics-social`; review saving is additionally scoped to `#adminReviews` so unrelated page elements cannot enter the admin payload.
## 2026-08-30 — Analytics delivery reliability

- Website analytics now uses cross-origin `fetch` with `keepalive` as the primary transport and retains `sendBeacon` only as a fallback, avoiding silent beacon loss in stricter browsers.
- The private analytics dashboard now refreshes automatically every 60 seconds and displays its latest refresh time.
## 2026-08-30 — Analytics device and time breakdowns

- Moved the anonymous analytics disclosure to the very bottom of the Before Rent panel and removed the duplicate beneath FAQ.
- Anonymous events now include coarse browser and operating-system families without versions; the dashboard adds device class, browser, OS, and Bangkok hour-of-day session breakdowns.
- Daily chart bars now show their session count directly instead of requiring hover.
## 2026-08-30 — Compact mobile analytics dashboard

- Mobile analytics metrics now use three columns (six metrics in two rows) instead of six full-width cards.
- Device, browser, and OS summaries remain in one three-column row; weekly and monthly summaries share a two-column row.
- Mobile cards, headings, controls, and bar rows use compact spacing; verified at 390 px with no horizontal overflow.
## 2026-08-30 — Product rankings, funnel drop-off, and calendar analytics

- Analytics events now carry anonymous device/game IDs and display names; game selections are emitted from embedded-picker and handoff flows.
- Dashboard ranks devices and games by unique selecting Session, defaults to Top 5, and can expand to all; games are filterable by device.
- Added session funnel/drop-off analysis with explicitly labelled possible causes, plus calendar-month, calendar-year, recent-range, and five-year views.
- Analytics Sheet schema expanded through column P for device/game fields; old rows remain compatible. Mobile dashboard verified at 390 px with no horizontal overflow.
## 2026-08-30 — Legacy analytics device names

- Device rankings now prefer the Device Name stored on each analytics row and resolve older ID-only events against the live website device catalog (plus the device Sheet as fallback).
- Catalog names are cached server-side for five minutes; legacy IDs such as `11` now render as `PS5` without rewriting historical analytics rows.
## 2026-08-30 — Before-rent controls and language analytics

- The Before Rent page now records anonymous clicks for Rent, browse games, rental steps, FAQ, Google/Facebook review links, review/activity cards, all-activity link, and the review/activity carousel arrows.
- Review and activity section exposure is recorded once per Session when at least 35% of the section becomes visible.
- The private dashboard adds dedicated Before Rent and language panels. English-language Sessions are a demand signal only and are explicitly not presented as verified nationality.
## 2026-08-30 — Acquisition, friction, error, and revenue analytics

- The booking site now persists first-touch UTM/referrer attribution per Session, measures Step duration, records availability/API/handoff failures, and attaches Rental ID, device, games, channel, customer type, and quoted value to booking handoffs.
- Analytics Events expands through column AC while remaining backward-compatible with old rows. The dashboard adds acquisition/campaign, Step timing, lost-opportunity value, client error, and payment-backed commerce panels.
- Delivery App posts signed payment and customer-cancellation status events back to the Bot; the shared `AJ_RENTAL_WEBHOOK_SECRET` authenticates both directions. Outside-service-area reporting is supported through the same signed status payload using `reason: outside_service_area`.
## 2026-08-31 — Analytics calendar-day ranges

- หน้า Analytics ของ AJ LINE OA Bot เปลี่ยนตัวเลือก “วันนี้” จากช่วงย้อนหลัง 24 ชั่วโมงเป็นวันปฏิทินตามเวลาไทย (Asia/Bangkok) ตั้งแต่ 00:00 ถึง 23:59:59
- เพิ่มตัวเลือก “เลือกวัน” พร้อม date picker สำหรับดูสถิติรายวันย้อนหลัง และไม่อนุญาตให้เลือกวันในอนาคต
- ช่วงเลือกเดือนและเลือกปีใช้ขอบเขตวันตามเวลาไทยเช่นเดียวกัน
- ค่าเริ่มต้นเมื่อเปิดหน้า Analytics คือ “วันนี้” แทน “30 วัน”

## 2026-09-01 — Onrender ajgameid mirror synchronized

- Synchronized `/ajgameid/` in this repository with the current standalone `ajgameid` catalogue used by GitHub Pages.
- The Onrender copy now supports editable manual IDs and puts not-ready games first, sorted by the farthest ready date before falling back to manual ID order.
- Added a regression test so the embedded Onrender copy cannot silently lose the Thai/English ordering behavior again.

## 2026-09-01 — Returning-customer identity in booking and payment handoff

- The bot now resolves a matched returning customer's name and phone server-side from Contracts or the Delivery App Customers Sheet by verified LINE Unique ID; the public eligibility API still exposes only yes/no agreement status.
- The booking Flex greets matched customers by name in Thai and English, and the name/phone are persisted against the Rental ID.
- Verified SlipOK and Beam payment forwards now include customer identity plus normalized rental details, allowing Delivery App to create the paid booking automatically without retyping name or phone.
- Delivery App treats a rental code carried by the signed payment webhook as the explicit booking target after extension/modification checks, retaining idempotent booking creation and the existing ambiguity safeguards.

## 2026-09-01 — Current Rental Terms, refreshed payment links, and ajgameid LIFF booking

- Admin booking edits now attach the current Thai/English Rental Terms reference and regenerate Beam payment links from the edited upfront amount before saving; payment methods that do not use Beam have stale links cleared.
- `ajgameid` initializes its LIFF identity, stores verified LINE Unique ID/display name/language with the ID Pending row, and immediately pushes a bilingual ID-rental Flex after the customer taps Rent/Reserve.
- When the automatic Flex succeeds, the popup confirms that AJ received the request. Otherwise it keeps the copy fallback. The former guide button in that popup is now “Open AJ LINE”.
- The standalone GitHub Pages and embedded Onrender copies of `ajgameid` remain byte-for-byte synchronized.

## 2026-09-01 — Daily system backup package

- Added a standalone Google Apps Script daily backup for the website and LINE OA Bot; Delivery App is deliberately excluded for its separate owner-managed backup work.
- Each run copies production/legacy Google Sheets as native Sheets plus XLSX, recursively snapshots the Bot contract-output Drive folder, saves both website Gists, and downloads ZIP snapshots plus commit SHAs for `aj-line-oa-bot`, `ajconsole`, and `ajgameid`.
- Every snapshot has per-component results, redacted configuration, JSON manifests with SHA-256 descriptions, and a 30-day retention cleanup. A Thai status email is sent to `ajgamerental2021@gmail.com` after every successful, partial, or failed run without attaching customer data.
- The one-time installer creates a daily Apps Script trigger in the 03:00–04:00 Asia/Bangkok window. Activation still requires the owner to paste the script into Google Apps Script, set the production `GOOGLE_SHEETS_ID` as a Script Property, run the installer, and grant Google permissions.
- The Board Game catalogue Google Sheet is also in the default backup allowlist; the Delivery App Customers Sheet remains excluded with the rest of Delivery App.

## 2026-09-01 — ID rental booking type, cover and LIFF identity UX

- ID rental requests now carry an explicit `immediate` or `advance` booking type based on the same availability window used by the button: available and service-ready offers are “พร้อมเล่นทันที / Ready to play now”; busy or not-ready items are “จองล่วงหน้า / Advance booking”.
- The first HTTPS cover URL from the selected catalogue item is persisted in `ID Pending` and rendered as the LINE Flex hero image. Existing rows remain compatible with the two appended columns.
- The LIFF header shows `LINE: <profile display name>` instead of exposing the LINE Unique ID. On small screens, the language control is aligned at the right edge with the profile badge beneath it.
- Standalone and embedded `ajgameid` copies remain byte-for-byte synchronized.

## 2026-09-06 — Contract notifications wait for Google Drive links

- Fixed contract notifications being sent to Discord, Telegram, and email before the background Google Drive upload had populated the customer folder, ID-card/Passport, and selfie URLs.
- Contract creation still responds to the customer before slow Drive/Sheets work, but the background notification step now runs only after storage finalization; if storage fails, notifications still run and include the recorded upload error.
- Verified the complete Bot test suite: 265 tests passed.

## 2026-09-06 — Shareable links for games, FAQ, and rental steps

- Added bilingual copy-link controls to the game picker, FAQ, and rental-steps dialogs.
- Copied links reopen the requested dialog directly and preserve the selected Thai/English language.
- Game-picker links also preserve the active console so customers land on the relevant game catalogue immediately.

## 2026-09-07 — Local-only redesign demo v1 (not production)

- User requested an isolated redesign demo and a checked implementation list. Workspace: `/Users/ajgame/Documents/AJ Website Redesign Demo`; primary progress file: `CHECKLIST.md`; review notes: `HANDOVER.md`.
- Copied current production source into a separate snapshot, not the diverged `index-demo.html`. Added isolated bilingual design layers for booking, games and a three-step contract form. Production HTML/JS/CSS are unchanged; no push or deployment.
- Preserved the original calendar markup and logic, with desktop/mobile computed-style comparisons. Pricing and structured-payload source functions also match the originals.
- Public snapshots contain 18 website consoles and 1,064 games; Bot catalog has 17 device entries. Mapping audit found unresolved website devices: PS FlexStrike Wireless Fight Stick and Viture Pro 2. Do not guess mappings or silently change inventory names.
- Local Node server at `http://127.0.0.1:8817/` mocks all API writes, LINE identity/delivery, payments, documents and notifications. It does not use production credentials. Images may load from existing public URLs; calendar availability is fictional.
- Browser checks cover all three pages in TH/EN at 375/1440px, and PS5 → dates → two games → contract completion with matching dates/total. Real LIFF, Delivery App/HMAC, allocator concurrency, cloud documents/notifications and full pricing/accessibility acceptance remain unchecked staging work.
- Owner is reviewing demo design; do not merge this snapshot over production. Mock success does not demonstrate that any production LINE/timeout issue has been fixed.

## 2026-09-07 — Local redesign v2 after visual feedback

- In the isolated demo only, replaced the tall 18-console grid with a single horizontal rail. Swipe/trackpad, next-card preview, arrows and existing category filters remain; no devices or card pricing were removed.
- Rebuilt the product-card hierarchy with separate booking and game actions, preserving original nodes/listeners/disabled states. Moved the catalogue above secondary help and promotions; shortened the hero and removed duplicate section headings.
- Updated game catalogue to a compact working header, and the desktop contract wizard to sidebar progress/rental summary plus form content (stacked on mobile).
- Verified 18 cards in a single row, category re-render, arrows, prices and game links at 375/1440px in TH/EN. Rechecked the mobile LINE-mock booking-to-contract flow and unchanged calendar styles. Checklist and screenshots remain in the external demo workspace. No production deployment or source-code changes.

## 2026-09-07 — Rental-window game availability in local demo

- Added demo-only date-aware behavior to the embedded game picker: index sends the selected rental start/return dates, and a game whose `available_date` is inclusively within that range becomes selectable.
- A game ready on the first rental day has no warning. A game ready later in the rental displays a bilingual playable-date label and its selected name sent back to index includes the same date. Games ready after the return remain disabled; standalone catalogue behavior is unchanged without a rental range.
- TH/EN browser test for 15–24 September 2026 verified Wolverine ready on the first day, FC27 ready 19 September, Control Resonant ready 22 September, and GTA VI after the rental still disabled. The existing mobile LINE-mock booking-to-contract regression still passes. This has not been applied to production.

## 2026-09-07 — Rental-window availability production release

- Applied only the rental-window availability feature to production `index.html` and `game_index.html`; no redesign demo styles or layout were merged.
- The index now forwards rental start/return dates to the picker. Games released inclusively during that window are selectable; later releases remain disabled. Games released after the start date show a compact bilingual playable-date label inside the cover image and include the date in the selected-game message.
- Added cache-buster `gamePickerVersion: 20260907-1` and normalised saved names so previously submitted dated labels can still be reselected.

## 2026-09-07 — Rental-window availability correction

- Corrected the inclusive availability rule: games ready before or on the rental return date are selectable, including titles released before the rental start date (for example, NBA 2K27 ready 04/09/2026 for a 15–24/09 rental).
- Increased the in-cover “selectable / playable date” label for readability and bumped the picker cache-buster to `20260907-2`.

## 2026-09-08 — Verified LINE identity persisted to Console Pending

- Fixed the LINE booking handoff race in the Bot service. The website creates the Pending row before LIFF knows the customer account; after LIFF verifies the access token, the Bot now updates the matching Rental ID row in `Line / WhatsApp LOGs` directly through Google Sheets instead of relying only on the separate booking-history update.
- The direct update writes `Line Unique ID` and LINE display name. When the verified account matches an existing contract or Delivery App customer, available customer name and phone fields are also forwarded without changing unrelated booking values.
- The first persistence attempt is acknowledged during the LINE handoff; if the Pending row is still being created, bounded background retries handle the race. Added pure mapping tests and retained the existing booking-history update for Delivery App compatibility. Full Bot suite: 267/267 passing.

## 2026-09-09 — Review-discount actions in LINE booking Flex

- The shared Bot `bookingFlexMessage` now detects Google Maps and Facebook review discounts from structured cost rows, so the behavior applies to LINE bookings sent directly from index and again after contract completion. It works for both 50 and 100 baht discount tiers.
- After the payment instructions, the card shows a concise bilingual instruction to submit a screenshot in the same chat, plus only the selected review-channel buttons. Google Maps uses Google blue and Facebook uses Facebook blue; links point to the shop's supplied review URLs.
- Game-selection token resolution now returns `endDate`/`returnDate` as well as `startDate`, enabling the rental-window release-date logic when Delivery App launches the LINE picker. Implementation prompt: Bot repo `docs/DELIVERY-APP-GAME-AVAILABILITY-PROMPT.md`.
- Bot test suite: 268/268 passing.

## 2026-09-09 — Single-line booking total in LINE Flex

- Updated the shared booking Flex summary so the bilingual total label and amount remain on one row in narrow LINE clients. The label receives more width and both sides use `shrink-to-fit` instead of wrapping.
- Added Thai/English regression coverage. Full Bot suite: 269/269 passing.

## 2026-09-09 — The rental window reaches the picker in the format it is sent

- `normalizePickerDate()` now reads `dd/mm/yyyy` as well as ISO. The Delivery App sends the booking's dates in the format the sheets keep, so the ISO-only reader left `pickerRentalStart`/`pickerRentalEnd` empty and the picker silently fell back to judging games by today's date — the exact behaviour the rental-window work exists to replace.
- A `?t=` token link opened on its own now sets the range from the resolved booking too; previously only the embedded (contract-card) picker and `forceRenderPicker()` received it.
- `tests/game-readiness-window.test.mjs` runs the page's own readiness functions over the acceptance cases: 04/09, 15/09, 19/09, 22/09 and 25/09 against a 15/09–24/09 rental, the Thai and English submitted names, both date formats, and the no-window fallback. The three stale `gamePickerVersion` assertions were pointing at versions `index.html` had already moved past; all now read `20260909-1`, which is also the new cache-buster for this change.

## 2026-09-09 — Newest ready IDs first and age FAQ

- Updated the standalone and embedded `ajgameid` catalogues so unavailable/upcoming IDs remain at the top, while service-ready IDs are ordered newest-first by ID number. This puts newly added ready IDs near the top without overtaking not-ready entries.
- Added a canonical under-20 rental FAQ as the first item on index in both Thai and English. It explains the 20+ contract requirement, parent/guardian signing option and the higher-deposit no-contract option; remote FAQ data is normalised to avoid duplicate age questions.
- Verified the standalone and embedded catalogue files match, targeted ordering/FAQ tests pass, and browser checks confirm the FAQ and live ID order in both languages.

## 2026-09-09 — ID ordering correction for #67 and #68

- Restored the normal service-ready ID order to ascending ID number. Only the recently added IDs #67 and #68 are promoted to the front of the ready group, in that order; every not-ready item still appears before them.
- Applied the same correction to standalone and embedded `ajgameid` and added ordering regression coverage.

## 2026-09-09 — Creation-date ordering for new rental IDs

- New `ajgameid` entries now persist an ISO `createdAt` timestamp. Service-ready entries with creation dates sort newest-first, ahead of the legacy ascending-ID group, while not-ready entries always remain first.
- IDs #67 and #68 seed the new-entry group in that order when their existing records have no timestamp. The next saved ID keeps its sequential number (for example #69) but sorts ahead of #67/#68 automatically.
- Standalone and embedded catalogues use identical logic and regression tests cover the first future new entry.

## 2026-09-13 — Editable FAQ answers and delivery/return terms

- Fixed FAQ normalisation so answers saved through Admin are preserved. Canonical defaults are now inserted only when an item is missing instead of overwriting edited Thai/English answers during every load and save.
- Added a bilingual “How are delivery and return arranged?” FAQ immediately after the delivery-method item. It states that AJ arranges the driver for both trips and the renter only receives and hands back the equipment.
- Added a bilingual no-contract FAQ immediately after the contract-safety item, including the ฿2,000 → ฿5,000 and ฿4,000 → ฿8,000 deposit changes. Its Rental Terms viewer is read-only: no checkbox or acceptance action, only close controls.
- Added the same delivery/return responsibility to the website rental steps, the LIFF contract terms, both languages of the contract PDF, the public Rental Terms page, and returning-customer Rental Order PDFs.
- Advanced the shared Rental Terms version to `2026-09-13` and bumped the LIFF app cache-buster. Verified 58/58 website tests and 292/292 Bot tests, plus Thai/English browser checks and two-page TH/EN Rental Order PDF text extraction.

## 2026-09-13 — Production queue-check CORS repair

- Fixed the booking site's all-device queue failure by adding `/api/availability` to the Bot's public CORS middleware. The endpoint itself was healthy, but browsers could not read its response from `ajgamerental.onrender.com` because the required `Access-Control-Allow-Origin` header was absent.
- Added a regression test that requires the availability endpoint to remain covered by the cross-origin middleware. Bot production commit `80c58ea` is deployed and returns all 36 inventory rows with the browser-access header.
- Rechecked the live booking page for 17 selectable devices over 14–17 September 2026 in Thai and English. Available devices advanced normally, occupied devices showed their real ready dates, and none displayed the queue-check error. A separate clean browser session also completed the initial fetch without cached availability data.
- Verification: 296/296 Bot tests and 59/59 website tests passed; the production page inline script passed `node --check`.

## 2026-09-13 — Compact Krungthai logo placement in booking Flex

- Moved the Krungthai logo from above the transfer instructions to the right of the account-detail column and reduced it from LINE Flex size `sm` to `xs`.
- The layout applies consistently to reservation transfer, full Thai bank transfer and Wise blocks, but only when the destination account is `8690576029`; other bank accounts remain unbranded.
- Added structural regression coverage for the horizontal layout, right-aligned compact logo and exact-account restriction. All 296 Bot tests passed; production Bot commit `8361a18` is deployed.

## 2026-09-13 — Full-width transfer guidance and copy-account button

- Kept bank identity details and the compact Krungthai logo together in the top row, but moved transfer guidance below that row so it uses the full Flex-card width instead of wrapping inside the narrow text column.
- Added native LINE clipboard buttons in Thai (`คัดลอกเลขบัญชี`) and English (`Copy account number`). The action copies only the destination account number and is used by reservation-transfer, full-bank-transfer and Wise detail blocks.
- Verified against LINE's current clipboard action schema, added bilingual structure/action tests, and passed all 297 Bot tests. Production Bot commit `9ac8d4c` is deployed; Thai and English test cards were successfully pushed to the owner's requested test account.

## 2026-09-13 — No-contract confirmation details and one-time acceptance

- The Bot's no-contract Rental Terms page now switches Thai/English locally and immediately, without depending on a second booking API request. The terms iframe follows the selected language.
- Added rental fee, rental start date, return date and rental-day count above the original/new deposit comparison. Completion copy now says that updated details were sent to the chat and does not expose the internal “Flex Card” term.
- Added a bilingual second confirmation dialog warning that acceptance is available only once. A previously accepted booking returns in a locked state, and the server rejects both repeated and overlapping acceptance attempts before recalculating or resending anything.
- Regression coverage checks the added quote data, bilingual wording and server-side duplicate guards. Full Bot verification passed 305/305 after the final page changes.

## 2026-09-15 — Stable released-game ordering and featured ID placement

- Updated the standalone `ajgameid` catalogue so upcoming/not-ready games remain first, newly added games keep their creation-date group, and games that become ready move into a stable released group after the new entries instead of jumping into the legacy list. Released entries retain ready-date order.
- Added the requested one-off placement for IDs #70, #8 and #71: they are grouped in that order immediately before ID #69 while every other game's relative order is preserved.
- Verified the live local catalogue in Thai and English: 71 IDs render, the language switch works, and the featured group is placed before ID #69. Browser console had no warnings or errors.
- Verification: 63/63 website tests passed, the inline `ajgameid` script passed `node --check`, and `git diff --check` passed.

## 2026-09-20 — Contract handoff identity, bank logo delivery and exact add-ons

- Fixed the missing Krungthai logo at the HTTP layer: the Bot now serves only `/assets/banks/*` with `Cross-Origin-Resource-Policy: cross-origin`, allowing LINE's Flex renderer to fetch the image while other public assets keep Helmet's stricter default. The same compact logo is now also present in the post-contract payment card for account `8690576029`.
- The booking site preserves a recent draft's Rental ID and signature for six days when the customer returns from the contract site. Unchanged details reuse the original Rental ID; changing the rental details or deliberately clearing the dates still creates a new booking. This prevents a second ID when a customer signs and then taps LINE again.
- Contract completion copy in Thai and English now explicitly says the booking and agreement are complete, not to create or send another booking, and to wait for AJ to confirm delivery fees and the amount due.
- Booking context now carries exact `bundleIds` and `accessoryIds`, including explicit empty arrays. The Bot treats those IDs as authoritative when generating the agreement, so an unselected hidden/stale accessory such as Switch `bat-grips` cannot appear in the PDF.
- Verification: 65/65 website tests and 318/318 Bot tests passed after rebasing onto the latest `origin/main`. The website inline script passed `node --check`, both repositories passed `git diff --check`, the real Express server was checked in Thai and English, the bank image returned HTTP 200 with `Cross-Origin-Resource-Policy: cross-origin`, and a rendered two-page Nintendo Switch 2 contract with no add-ons contained no bat-grip text.

## 2026-09-20 — Bag-lock transport evidence added to Rental Terms

- Updated the current Rental Terms version to `2026-09-20` on the public terms page, booking/contract handoff, and no-contract acceptance flow.
- Added bilingual clause 2, “Combination Lock for the Bag During Transport”, requiring the return bag to be locked, its digits moved away from the unlocking combination, and clear equipment and handover photos. The clause explains that any transport damage or loss is assessed from before/after photos or video, lock and handover evidence, driver/platform information, and AJ's receipt inspection before AJ reports the findings, responsibility, and any evidenced charge.
- Renumbered the existing damage/loss clause from 2 to 3 in the public Rental Terms, LIFF contract page, full contract PDF, and Rental Order PDF snapshot. Rental Order PDFs now group these clauses under “Other Penalties” with their intended 1–3 numbering.
- Replaced the contract PDF's hard-coded two-page footer with dynamic page numbering because the complete English terms now require a third readable page; Thai remains two pages.
- Verification: 319/319 Bot tests passed. The real Express Rental Terms page was checked in Thai and English, four QA PDFs (contract and Rental Order in both languages) were text-checked and visually rendered, and all headings, clause numbers, wrapping, signatures, and page counts were correct.

## 2026-09-20 — All-console booking popup and direct link

- Changed the end-of-rail action to “ดูเครื่องเกมทั้งหมด” / “View all game consoles” and made it open a dedicated full catalogue popup instead of leaving the before-rent page.
- The popup reads the same live console catalogue as the booking flow, groups devices by brand, includes type/brand/sort controls and switches Thai/English in place.
- Every console card has a “เช็คคิวและจอง” / “Check availability & book” action that closes the popup, selects that exact console and opens its queue/booking flow.
- Added direct-entry URLs with `?allConsoles=1` (and the `#all-consoles` alias), compatible with `lang=th` and `lang=en`, so shared links open the popup immediately.
- Verification: 68/68 website tests passed, the extracted inline script passed `node --check`, `git diff --check` passed, and the real local page was exercised in both languages including direct-link opening and device-specific booking selection.

## 2026-09-20 — Compact all-console cards and copyable popup URL

- Reduced only the catalogue cards inside the all-console popup: desktop now fits five cards per row at the standard popup width, with smaller artwork, pricing, details and actions. The normal console cards elsewhere on the site are unchanged, and the popup keeps a compact two-column phone layout.
- Added a visible “คัดลอก URL” / “Copy URL” action to the popup header. It copies the direct `?allConsoles=1` link with the currently selected `lang=th` or `lang=en` value and confirms completion using the existing bilingual URL-copied toast.
- Verification: 69/69 website tests passed, the extracted inline script passed `node --check`, `git diff --check` passed, and the local popup was visually checked in Thai and English. The clipboard output was also confirmed to contain the direct popup URL and selected language.

## 2026-09-20 — Removed excess spacing between popup console groups

- Reset the global page-section padding for brand groups inside the all-console popup. This removes the unintended 112px vertical gap after short groups such as Nintendo Switch while preserving a compact 20px separation before the next brand heading.
- The change is scoped to the popup and does not affect normal page sections or console cards elsewhere. Verified visually across the PlayStation → Nintendo Switch → Xbox transition and covered by the popup regression test.

## 2026-09-20 — Collapsible popup type and brand filters

- Converted the all-console popup's Type and Brand chip rows into compact disclosure controls. Both start collapsed whenever the popup opens and visibly report the current choice as “เลือกอยู่: …” / “Selected: …”.
- Each row expands independently on demand. Selecting an option applies the filter, refreshes the available catalogue and collapses that row again; changing Type also resets Brand to All so the visible state always matches the results.
- Verified the collapsed, expanded and post-selection states in Thai and English. Website suite: 70/70 passing; extracted inline JavaScript and `git diff --check` also pass.

## 2026-09-20 — Game-limit detail follows the game-picker button

- Console cards now show “เลือกเกมได้สูงสุด 10 เกม” / “Choose up to 10 games” only when that same card actually has an available game-picker button.
- Cards without the action, including PS Portal and PS VR2, keep their equipment details but omit the misleading game-limit line. The same rendering rule applies to both the all-console popup and the normal full catalogue.
- Verified visually in Thai and English while confirming game-enabled PlayStation cards retain their game details. Website suite: 71/71 passing; extracted inline JavaScript and `git diff --check` also pass.

## 2026-09-20 — Direct booking-page URL aimed at the calculator heading

- Added `?booking=1` as a dedicated entry point that opens the queue-check/rental calculator at step 1, points the initial viewport at the “คำนวณ” / “Calculate” heading and supports the existing `lang=th` / `lang=en` override.
- “กลับเมนูก่อนเช่า” / “Back to Before rent” remains present immediately above the heading and can be reached by scrolling upward; the direct link does not hide or remove it.
- Verified the initial heading position and the retained back button in a real browser. Website suite: 73/73 passing; extracted inline JavaScript and `git diff --check` also pass.

## 2026-09-20 — Game picker ignores expired rental drafts

- Added one shared live-rental-window check in `game_index.html`. An expired window restored from browser storage no longer controls availability, mid-rental ready labels, or ready-date text; the picker falls back to today's date instead.
- The booking page now clears expired start/end dates from all three picker handoffs while preserving a current or future rental range. The picker cache-buster is `20260920-1`.
- If the GitHub Gist API fails, the catalogue now retries the uncached raw `ajgame-data.json` URL before retaining the cached catalogue.
- Verification: 78/78 website tests passed; extracted inline JavaScript and `git diff --check` passed. The real local picker was opened with a restored 25–28 August draft in Thai and English: NBA 2K27, The Blood of Dawnwalker, Onimusha and Marvel's Wolverine rendered as available, while genuinely future releases retained their ready-date ribbons.

## 2026-09-22 — Once-per-day Messenger welcome bridge

- The Dialogflow fulfillment now starts the detached greeting bridge as soon as a Facebook request is identified, in parallel with Messenger slip verification. The bridge receives the PSID, Messenger message ID and query text, with a two-second timeout and fail-open behavior.
- A greeting is prepended to either the webhook's own reply or Dialogflow's existing Facebook static messages, so enabling the daily welcome does not remove the matched intent response. Declines, timeouts, non-200 responses, malformed responses and network failures preserve the previous behavior.
- Facebook greeting intents no longer enter the LINE-only `askFlexSentToday` suppression path. The bridge is disabled unless both `GREETING_BRIDGE_URL` and `GREETING_BRIDGE_TOKEN` are configured; tokens are never logged and PSIDs are masked.
- Verification: all 344 Bot tests passed, including greeting/static-reply order, greeting plus slip reply, bridge failure modes, LINE isolation and empty configuration. The real Express server started on port 8797 and `/healthz` returned HTTP 200.

## 2026-09-22 — Messenger greeting preserves DEFAULT replies

- Fixed the first-message greeting merge so Messenger no longer drops platform-less slip results or Dialogflow DEFAULT-tab intent messages when they follow a FACEBOOK greeting.
- Static intent fallback now prefers explicit FACEBOOK messages and otherwise carries messages without a platform or with `PLATFORM_UNSPECIFIED`. Carried DEFAULT messages are cloned and tagged `FACEBOOK`; the Dialogflow input remains unchanged.
- Verification: 345/345 Bot tests passed, including greeting plus slip-result text and greeting plus DEFAULT-only intent text with every emitted message tagged for FACEBOOK.

## 2026-09-22 — Bilingual general Rental Terms and version alignment

- Added bilingual general terms covering acceptance and electronic records, definitions, renter eligibility (age 20 or older), lawful residential use, care and prohibited modification, and transfer/subletting restrictions. The same wording now appears on the public Rental Terms page, LIFF contract form, full contract PDF, and Rental Order PDF snapshot.
- Advanced the current Rental Terms version to `2026-09-22` across the Bot, booking site, contract handoff, and no-contract flow so stale acceptances are invalidated consistently while existing Master Agreements remain unchanged.
- Made Rental Order penalty numbering independent of the number of preceding general clauses, and prevented contract signatures from being drawn on pages that have no recorded signature placement.
- Verification: both bilingual three-page QA PDFs were rendered and visually inspected; Bot and website regression suites, JavaScript syntax checks, and `git diff --check` passed.

## 2026-09-22 — Public information popups and unified rental-flow demo

- Added bilingual About Us, Privacy Policy, and Terms & Conditions popups to the before-rent menu, booking flow, and footer. About uses the live catalogue count and the real AJ service model; Privacy reflects the data, service providers, identity-document retention, and agreement retention currently used by the booking and contract systems; Terms embeds the one current server-owned Rental Terms document.
- Added the unlinked `/rental-flow-demo.html` entry point. It feature-gates a redesigned flow on the production booking page so the demo uses the live catalogue, availability calendar, pricing, returning-customer checks, discounts, game picker, agreement context, and payment choices without changing the normal customer journey.
- In demo mode, equipment, dates, bundles, accessories, and games share the first stage; customer details, Google Maps delivery location, returning verification, and the rental agreement share the second; summary and payment are in the final stage. The form uses legal name and phone instead of OTP.
- The LIFF agreement can be embedded only by AJ's production origin (plus local-development origins), receives the demo customer name, phone, and map from the booking context, and reports successful completion back to the parent booking page before the final stage unlocks.
- Documented the production Lalamove design in `docs/UNIFIED-RENTAL-FLOW-DEMO.md`: two live v3 quotations for outbound and return, server-only credentials, Motorcycle for one standard device, Car for Logitech G29 or more than three devices, and no invented fixed price. Lalamove's priority fee is an order-stage fee, so the owner must approve a priority-fee policy and provide production credentials and exact pickup coordinates before it can be included in checkout.
- Expired booking drafts are cleared when the demo opens, preventing an old browser date range from blocking the first step or being passed into the game picker.
- Verification: 85/85 website tests and 349/349 Bot tests pass; both modified JavaScript files pass `node --check`; both repositories pass `git diff --check`; the real Express server returned the restricted frame policy; and the live-data local page was visually checked in Thai and English for both Production and Demo layouts.

## 2026-09-22 — Demo identity stage, rental dashboard, and post-payment confirmation

- Reworked only the feature-gated unified demo into three customer-facing stages: equipment/dates/options, customer/delivery/Rental Terms, and identity verification. Step 2 now includes Thai ID or passport, complete delivery-address fields, Google Maps, returning-customer verification, the no-contract choice, and a bilingual embedded Rental Terms acceptance.
- Step 3 keeps both a readable document-only image and a selfie holding the same document, with an explicit verify-later path. Uploading does not claim that identity is verified; the demo labels skipped identity incomplete and selected files as not uploaded. Sensitive identity values and images are page-memory only and are never written to localStorage.
- The no-contract proposal is scoped to the demo and raises deposits from ฿2,000 to ฿10,000 and from ฿4,000 to ฿15,000. Production retains its current tiers.
- Added a bilingual post-step Rental ID dashboard with item, customer, masked identity, address, dates, identity status, price breakdown, round-trip delivery quote status, and selectable Beam payment methods. Demo checkout uses the existing `/api/payments/beam-link-demo` endpoint and charges ฿1 rather than creating a production amount.
- A successful demo Beam return carries the opaque booking context into the existing payment-success page. Thai shows LINE; English shows LINE and WhatsApp with a payment-screenshot message. The LINE handoff verifies the token, persists the LINE identity, and sends only the existing confirmation Flex (`contractDone=true`), never the preliminary booking-message Flex. Delivery App payment forwarding and Flex behavior are unchanged.
- Verified LINE access tokens may return only that customer's name, phone and LINE display name for safe autofill. A caller-supplied/stored LINE user ID can still check eligibility but cannot retrieve profile data.
- Verification: 87/87 website tests and 350/350 Bot tests pass; both JavaScript syntax checks and `git diff --check` pass; the real Express server started on port 8797; and browser checks confirmed the live queue flow plus Thai/English post-payment visibility and confirmation-only LIFF URL.

## 2026-09-23 — Demo review fixes after Codex handover (Claude Code)

- Reviewed Codex's uncommitted demo identity/dashboard/confirmation-Flex work in both repos and walked the real page in Thai and English with payment/sheet POSTs stubbed (no production writes).
- The step-3 summary no longer shows the old “จองผ่าน Line / Messenger” chat-booking buttons in demo mode; the demo pays only from the Rental ID page.
- The no-contract checkbox now sits directly under the ID/passport and email row, as specified.
- Province default follows the page language (กรุงเทพมหานคร / Bangkok) instead of always showing “Bangkok”.
- Fixed large vertical gaps on the Rental ID dashboard (global `section` padding leaked into `.demo-order-section`).
- Reloading while the Rental ID page was open used to show blank customer details and a wrong “files selected” identity status, because identity data is page-memory only; it now reopens step 2.
- Verification: 90/90 website tests and 351/351 Bot tests pass; `git diff --check` passes. Nothing committed yet.

## 2026-09-23 — Demo: postcode lookup, read-to-accept terms, real identity upload (Claude Code)

- Document type (Thai ID / passport) is now its own choice in step 2, independent of the page language; Thai IDs are check-digit validated.
- Postal code fills subdistrict, district and province for Bangkok and the five surrounding provinces from `assets/data/service-area-addresses.json` (kongvut/thai-province-data, MIT). Multi-subdistrict codes offer a list; codes outside the area show a note; a new postal code clears only values the lookup filled. A link opens the typed address in Google Maps so the customer can pin and paste the share link. Names follow the page language.
- The Rental Terms checkbox unlocks only after the embedded terms page reports that it was scrolled to the end (`AJ_RENTAL_TERMS_READ`; also works when opened in a new tab). A hidden (zero-height) frame never counts as read.
- Identity images are now actually sent: resized in the browser, posted to the new Bot endpoint `POST /api/booking-context/:token/identity`, uploaded to Drive with `aj-identity-delete-after:<return date + 30 days>` in the description, local copies deleted, shop notified (Discord/Telegram/email), booking marked `submitted_pending_review`. The dashboard shows "images received — awaiting AJ review".
- Correction to the earlier handover: there was no automatic identity-image deletion anywhere. The Apps Script now has `purgeExpiredIdentityFiles` + `installIdentityPurgeTrigger`. **Owner action needed:** redeploy `DriveUploadWebApp.gs` and run `installIdentityPurgeTrigger()` once; before that, uploaded files carry no deletion date. Contract (LIFF) identity images are still not covered, because Master Agreements reuse them across rentals.
- Verification: 94/94 website and 357/357 Bot tests; a local end-to-end run (Bot on 8797 with a mock Apps Script) uploaded both images with the right deletion date, removed local copies, and returned the correct errors for invalid images, unknown context and the 3-upload limit. Thai/English and 375 px width checked.

## 2026-09-23 — Demo step-2 validation, identity decline, Lalamove quotes, AJ domain prep

- Step 2 now marks what is missing: required fields carry `*`, the Next button stays clickable, and pressing it outlines every unfilled field in red, prints the reason under it and scrolls to the first one. The old silent gate blocked customers who had, for example, typed a three-character house number.
- Removed the OTP/autofill explanation line from step 2.
- The no-agreement option became "ไม่ต้องการยืนยันตัวตน / ไม่ต้องการให้ข้อมูลส่วนตัว" / "I prefer not to verify my identity or share personal documents": it hides the document type and number, skips step 3, sends no document details to the sheet, and keeps the higher deposit. Its warning no longer claims identity is still required before delivery.
- Choosing games no longer jumps the customer from step 1 to step 2: the guide's step mapping is ignored in the demo, where games belong to step 1.
- Lalamove: new Bot endpoint `POST /api/delivery/quote` quotes both trips, adds a ฿50 priority allowance per trip, applies the ฿100/฿200 delivery promotion, and picks motorcycle or car from the load. The Rental ID page shows the fare, the promotion and a total including delivery, and says "awaiting confirmed quote" when Lalamove is not configured. Google Maps links are resolved server-side with a host allowlist.
- Privacy Policy now states that Beam processes payments and AJ stores no card or e-wallet credentials (Thai and English).
- Customer-facing contact email is contact@ajgamerental.com. The Wise payment account stays on the Gmail address.
- Prepared ajgamerental.com: the Bot accepts it and www as an allowed origin and frame ancestor. The site carries a `CANONICAL_REDIRECT` flag (off) that will forward Render links to the domain once it answers.
- Verification: 100/100 website and 362/362 Bot tests; a local run with a mock Lalamove confirmed ฿118.50 + ฿50 per trip → ฿338 round trip, ฿100 discount at 4 days and ฿200 at 9 days with a car for a racing wheel, plus rejection of a non-Google map link. Thai and English checked in the real page.

## 2026-09-23 — Identity images retained for the Master Agreement year

- Correction to the same-day entry above: identity images are kept for **one year from the return date**, not 30 days. A returning customer may rent again without verifying identity for a year, and that verification has no other evidence behind it, so a 30-day deletion would have removed it.
- `IDENTITY_RETENTION_DAYS` is now 365, so every uploaded file carries `aj-identity-delete-after:<return date + 1 year>`. `aj-identity-hold` still keeps a file for a dispute.
- A new identity-data-retention clause (bilingual) now appears in the public Rental Terms page, the contract PDF, the Rental Order PDF, the LIFF contract form, and the website Privacy Policy. It states the one-year period, the returning-customer reason, and that AJ stores no card or e-wallet credentials. The Rental Order clause sits with the general terms, above OTHER PENALTIES, and penalty numbering is unchanged.
- Rental Terms version advanced to `2026-09-23` in the Bot, the no-contract flow, the terms page, and the booking site, so earlier acceptances are invalidated and customers accept the new wording.
- LIFF cache-buster is `20260923-retention-v1`.
- Verification: 362/362 Bot and 100/100 website tests; four QA PDFs rendered and read page by page in both languages; the real booking page loaded with no console errors after the version constant moved.

## 2026-09-23 — ajgamerental.com is live

- DNS at Porkbun now points the root (ALIAS) and `www` (CNAME) at `ajgamerental.onrender.com`; Render verified both and issued the certificate. Render's dashboard briefly kept showing "Certificate Error" after the certificate was already valid — a refresh clears it.
- `CANONICAL_REDIRECT` is on: any `*.onrender.com` link forwards to `https://ajgamerental.com` with its path and query intact. Old links keep working.
- Customer-facing URLs now use the domain: Beam success/failure returns, the game-picker link in LINE, the payment-success details link, and the booking viewer in shop notifications. Allow-lists (CORS, frame ancestors, embedded-agreement origins, game-picker URL validation) accept the domain, its www host and the Render host.
- LIFF cache-buster is `20260923-domain-v1`.
- Verification: 362/362 Bot and 100/100 website tests; the live domain serves the site over TLS, the Render link forwarded to it with query intact, the demo loaded with no console errors, the catalogue rendered 19 consoles, and a cross-origin call to the Bot from the new origin was accepted.

## 2026-09-23 — Demo step 2 and 3 usability pass

- Step 3 is now full width in the demo, so the upload cards no longer share a row with the summary; the summary follows underneath. Upload cards, fields and phone layout all gained spacing.
- Each identity upload has a camera button (rear camera for the document, front camera for the selfie) and a "see an example" button that shows AJ's existing example photos from the contract service. The Bot now serves `/assets` with `Cross-Origin-Resource-Policy: cross-origin` so the booking site can display them.
- Removed the red "a separate document image is still required" warning.
- Subdistrict is a dropdown filled from the postal code; district and province are filled and read-only. A postal code outside the service area falls back to free text and keeps the out-of-area note.
- English adds "I don't have Thai address details", which hides the Thai address fields and keeps only the Google Maps pin, with AJ confirming the delivery point in chat.
- Rental Terms acceptance is no longer gated on scrolling to the end; the terms stay embedded with a new-tab link.
- Fixed the "cannot check availability" dead end reported after pressing Confirm: the Console Pending sheet write is no longer awaited before the Rental ID page opens. It retries once in the background, so a cold Bot cannot strand a customer between identity and payment.
- Verification: 102/102 website and 362/362 Bot tests; the real page was walked in Thai and English on desktop and at 375 px, covering the postcode dropdown, the example-image modal, the visitor address checkbox and the terms checkbox.

## 2026-09-23 — Rental ID page detail, shared payment picker, returning-customer identity

- The Rental ID page now shows the console photo with everything included: equipment details, bundle, accessories, board games and the chosen games.
- "Verify now" sits on its own row on the right, clear of the divider.
- The payment picker is one shared function used by the booking page and the demo, so the demo shows the real method names, logos and fees with no "via Beam" wording. The Thai reservation option reads "ชำระค่าจอง ฿200 และที่เหลือปลายทาง"; English keeps its own ฿1,000 reservation wording and gains Wise with the existing availability note and a small Wise logo.
- The customer block labels the document as Thai ID or passport, following the chosen type.
- The payment breakdown is grouped and colour-coded: charges, discounts (including returning-customer 10% and both review discounts), the refundable deposit, delivery (with "ประเภทรถ" instead of the priority-fee line) and the totals.
- A returning customer with a valid Master Agreement no longer verifies identity: the document fields disappear from step 2, step 3 reports the agreement's expiry date, and the booking records `verified_master_agreement`. An expired agreement asks for identity again.
- Ticking the returning-customer discount shows both review discounts, exactly as the booking page does, and they use the existing ฿100 / ฿50-with-promotion logic.
- A verified LINE sign-in now also fills the saved email and address; the Bot returns them only for the customer's own verified token.
- Verification: 107/107 website and 362/362 Bot tests, plus a full walk in Thai and English covering the new page, the picker, the review discounts and a simulated live agreement.

## 2026-09-23 — In-page checkout, detail line breaks, Wise logo, document on file

- Catalogue details written as one cell with `\n` now render as separate lines on the Rental ID page and in the booking summary (`splitDetailLines`).
- "สร้างลิงก์ชำระเงิน" became "ชำระเงิน" / "Pay now", and checkout opens in a modal over the Rental ID page instead of a new tab. The modal explains that changing the method means cancelling and choosing again, keeps an "open in a new tab" link for providers that refuse framing, and watches for the same-origin payment-success/failed return to carry the whole page there.
- The Wise option leads with the Wise logo followed by "pay full amount" on one line, replacing the "🌍 Wise:" text.
- A returning customer verified through LINE now sees the document AJ already holds (masked to the last four characters). The Bot returns only those four characters and the document type, and only for a verified LINE access token.
- Verification: 111/111 website and 362/362 Bot tests; the modal, the cancel note, the automatic return handling, the split detail lines and the Wise option were all checked in the real page.

## 2026-09-23 — Demo UX pass 3, rewritten policy copy, document expiry

- Checkout no longer tries to frame the payment provider (it answers `x-frame-options: DENY`); "ชำระเงิน / Pay now" takes the tab straight to the provider, which returns to AJ as before.
- The Rental ID page: each block has an Edit button back to the step that owns it, the step-3 summary sidebar is gone (the page already shows it), and the equipment details run in two columns on phones.
- Email is now required in step 2, because the confirmation will be sent there.
- Identity documents now carry an expiry date. An expired document blocks the step with a clear message and, for a returning customer, cancels the "agreement covers identity" shortcut so a new agreement is made.
- Map-link resolution follows up to four hops, which fixes short links that redirect more than once before reaching the coordinates.
- Discount options look like rewards (badges, warmer card) and the identity step carries artwork drawn for AJ rather than borrowed from another site.
- About and Privacy copy rewritten: shorter, contact details on their own lines, friendlier service description instead of "no storefront", "more than 20 models", Thai wording for rental ID / rental order / rental terms, and the removals the owner asked for (Discord/Telegram, "does not sell data", web statistics, handover evidence, accounting records).
- Rental Terms wording: modification clause without "repair/jailbreak", one-day notice before 12:00 for a date change, preparation time only after AJ has everything, and the identity-retention clause now states that the shortcut lasts only while the document is valid.
- Verification: 115/115 website and 362/362 Bot tests, plus a walk in Thai on desktop and at 375 px covering the expiry rule, the edit buttons and the two-column details.

## 2026-09-23 — Paid rentals confirm themselves, pickup points are chosen by the shop

- A successful Beam payment now completes the rental on its own: it issues the rental order PDF, emails the customer a bilingual confirmation with the document links and copies `booking@ajgamerental.com`, and sends the existing confirmation Flex when AJ already knows the customer's LINE account. It runs once per rental code, falls back to the booking-context cache or the Console Pending row when the webhook lookup is empty, and never throws — the payment has already been taken.
- `sendCustomerEmail` is the first mail with a real recipient; the Apps Script web app now accepts `to`, `cc` and `replyTo`. **Owner action:** redeploy `DriveUploadWebApp.gs` (the same redeploy that installs `installIdentityPurgeTrigger`) and set up `booking@ajgamerental.com`, otherwise the copy bounces.
- Pickup points are stored in the `Pickup Locations` sheet and managed from a new admin tab: add, edit, delete, and mark which one is current. Delivery quotations start from the current point, with `LALAMOVE_PICKUP_*` kept as the fallback.
- `docs/DELIVERY-APP-ID-EXPIRY-PROMPT.md` holds the task description for the delivery app's expiry warnings.
- Verification: 367/367 Bot and 116/116 website tests, plus a local signed Beam webhook that produced the rental order PDF and a confirmation email addressed to the customer with the booking mailbox copied.

## 2026-09-24 — Calendar capacity fix, collapsible payment, edit dialogs, editable About

- Calendar: a browser's own booking hold no longer marks its dates "In progress" when other units are free. Dates are blocked only when holds use up every free unit, matching the Bot's capacity check (which already ignored the holder's own hold). This was why PS5 showed "In progress" for 24–30 September with four units free.
- Payment picker (booking page and demo, both languages): the two groups collapse like an accordion; "pay on delivery" opens by default and opening one closes the other.
- Confirm-and-pay and Pay now show a grey "preparing" veil while the page talks to the services, so the customer cannot double-submit.
- Edit buttons on the Rental ID page open the real step in a dialog with Save and Cancel; Cancel restores the previous values, and the calendar opens above the dialog.
- The identity artwork labels both documents (Thai ID / passport).
- About: the three highlight boxes are gone and the text is editable from a new admin tab, stored in the `Site Content` sheet via `/api/site-content/about` (public read) and `/api/admin/site-content/about` (admin write), so every device sees the same copy.
- Contact blocks use "label: value" with tap-to-call, the LINE add-friend link `https://lin.ee/w4TFyCV`, and a mailto link.
- The document expiry date is collected in the LIFF agreement form (prefilled from the booking), printed in the contract PDF and included in the shop notifications. Remaining Thai "Rental Terms" wording now reads "เงื่อนไขการเช่า".
- Verification: 120/120 website and 367/367 Bot tests; browser walk covering the veil, the accordion, save and cancel in both edit dialogs, the calendar over the dialog, and a simulated own hold that leaves every date free.

## 2026-09-24 — Pay first, verify after; the form survives a refresh

- Renters may still choose "verify later" and pay. After payment they receive a signed per-rental link (Bot `/verify/`) in the confirmation email, as a one-button LINE Flex when AJ knows the account, and on the payment-success page (the only immediate follow-up a WhatsApp customer sees). The link opens that rental only and expires after 45 days.
- A daily job (10:00 Bangkok) reminds renters whose rental starts tomorrow and tells the shop which rentals are still on hold. `POST /api/admin/identity-reminders/run` runs it on demand.
- The shop's payment notice now states the identity position, including "จ่ายแล้ว / ยังไม่ยืนยันตัวตน ห้ามส่ง". The delivery app receives `dispatchHold` with the payment and an `identity-updated` event when photos arrive; `docs/DELIVERY-APP-ID-EXPIRY-PROMPT.md` in the Bot repo describes the delivery app's side.
- The demo form is kept on the device for 24 hours and restores after a refresh or a closed tab, returning to the saved step. The document number is not stored in the browser: it goes to a server-side draft (24 hours, in memory) and the page keeps only the draft id and last four characters. The payment-success page clears the saved form.
- Verification: 122/122 website and 376/376 Bot tests; local end-to-end run with a signed payment webhook, the confirmation email carrying the link (copied to booking@), an upload through the link (Drive files dated one year after return, shop notified, link then reports "already sent"), a forged link rejected, a refresh restoring every field with the number masked from the draft, and the success page showing the identity request in English.

## 2026-09-28 — Delivery App owns paid-booking confirmation

- Removed the Bot's paid-rental `bookingFlexMessage` send, which produced the obsolete “ส่งข้อมูลจองแล้ว” card after payment. The Bot still sends the separate identity follow-up when the renter chose to verify later.
- Verified payments continue to move Console Pending into Booking through Delivery App. When LINE was not known until the customer tapped LINE on the success page, the Bot now forwards the verified LINE Unique ID through a signed `/api/integrations/aj-rental/line-linked` call.
- Delivery App attaches that LINE account to the Booking and sends its existing “ยืนยันการจองเรียบร้อยแล้ว” card. The send is once-only, rejects a conflicting LINE account, retries while the payment webhook is still creating the Booking, and does not expose the LINE ID in logs or responses.
- If an idempotent payment webhook finds an existing Booking, Delivery App also performs the same once-only LINE confirmation when the payment already carries a LINE ID.
- The English paid-rental pop-up now tells WhatsApp customers to screenshot that page and send it to the AJ chat they used; the notice is intentionally absent in Thai.

## 2026-09-28 — Padlock-code charges in the terms and return-day reminder

- Rental Terms version `2026-09-28` adds the bilingual rule for a changed padlock code: ฿300 when AJ can recover the code, or ฿1,500 when the lock must be cut/destroyed or an AirTag or installed equipment is damaged. The shared terms source feeds the public terms page, LIFF agreement, contract PDF, and Rental Order PDF.
- The built-in `2026-09-23` wording remains available for documents already accepted under that version. Records created before the new version's effective time continue to resolve to the old terms when rebuilt.
- Delivery App's same-day return Flex now tells the renter to turn every digit away from the original code, explicitly forbids changing the combination, and shows both charges below the grey code box. Thai and English use the same structure; the existing return details, codes, and Extend Rental button are unchanged.
- Verification: 410/410 Bot tests; Delivery App TypeScript build plus 23/23 return-day, 6/6 reminder-language, and 54/54 delivery-card checks; Thai and English three-page contract PDFs rendered and inspected page by page.

## 2026-09-28 — Unified rental flow production default, resilient checkout, VIP pricing

- The unified rental flow is now the default production experience. The ฿1 test charge is disabled and the demo-charge notice is hidden. The previous flow remains available temporarily with `?legacyFlow=1` for rollback.
- Checkout waits longer for Beam and shows bilingual failure feedback instead of remaining behind a permanent loading veil. LINE handoff now shows bilingual instructions before opening LINE and uses one signed handoff, so customers do not need to press the button twice.
- Delivery and return guidance now states that the return pickup uses the same time of day as the original delivery unless AJ agrees otherwise. Delivery App carries that exact time into an automatically created Booking.
- Web booking data now carries the quoted round-trip delivery fee, full delivery address and Google Maps link through Console Pending into Booking, the confirmation Flex, confirmation email and My Rental detail.
- The payment-success WhatsApp message includes the customer's signed direct My Rental link. A signed email/WhatsApp link opens the rental directly without asking for the booking credentials again; the ordinary lookup still requires them.
- Completing identity upload forwards the customer's LINE identity to Delivery App, which sends a bilingual receipt Flex confirming that AJ received the documents. The existing dispatch hold and human-review rules remain unchanged.
- VIP pricing is data-driven and initially includes the two owner-supplied profiles. It is applied only after returning-customer/LINE verification, supports all-device deposit overrides and device-specific rental rates, does not expose the VIP list in the page, and labels the entitlement in Thai and English.
- Current scope of the signed public My Rental link is secure direct viewing. Customer mutations still use Delivery App's authenticated LINE My Rental actions; WhatsApp cannot attach a generated image through a `wa.me` prefilled message without a WhatsApp Business media API.

## 2026-09-28 — VIP admin, Before rent restored, return-card line break

- VIP profiles moved out of the public booking source into the Bot's private `VIP Customers` Google Sheet. The protected website Admin now has a bilingual **VIP members / สมาชิก VIP** tab that can add, edit, disable and delete any number of members; match by Thai phone or optional LINE Unique ID; choose deposit benefits for every device or selected devices; and set daily/weekly rental rates for every device or per device (per-device rates override the all-device rate).
- The two launch members are seeded only when the VIP sheet has never been initialized. Saving an empty member list writes a private empty marker, so deleting every member does not silently recreate them later. Customer eligibility responses include only that renter's entitlement and never expose the private member list, phone, or LINE ID in the public page source.
- Normal visits once again open on **Before rent**. Entering the booking/queue flow shows the existing back button, including in the unified production flow. Deep links with an existing rental context still open their intended destination.
- Removed the empty yellow demo strip above the three booking steps. The production flow still uses real payment amounts and the legacy rollback flag is unchanged.
- The return-day Flex warning now forces “หรือระหว่างขนส่ง” / “or during transport” onto its own line without changing the charges or other reminder content.
- Verification: 165/165 website tests, 414/414 Bot tests, Delivery App TypeScript build and 25/25 return-day tests. Browser QA confirmed Before rent is the initial Thai page, the booking page has no yellow strip, and the back button returns to Before rent.

## 2026-09-28 — Map-pin-only address and 24-hour rental session

- Step 2 now has an always-visible bilingual checkbox for customers whose exact Google Maps pin is sufficient. When selected, the street/postcode/subdistrict/district/province fields are skipped, while a valid Google Maps link remains required and is used for the delivery quote.
- The customer summary on the Rental ID page includes the submitted Google Maps link. A pin-only customer is labelled accordingly instead of showing a blank delivery address.
- Each device now gets one fixed 24-hour in-progress rental session. At expiry the selected equipment/dates, customer form, Rental ID/order screen and that device's temporary booking hold are cleared and the renter returns to booking Step 1 (with the Back to Before rent button, matching the clean booking screen). A separate normal visit still starts at Before rent. Language, LINE linkage, saved My Rental access and admin/site data are not cleared.

## 2026-10-05 — Admin pricing and deposit policy

- Added a bilingual Prices & deposits Admin tab. The owner can apply a normal/no-identity deposit pair to a tier, with PS4, Nintendo Switch 1, Xbox Series S, and PS Portal grouped separately, then refine daily rate, weekly rate, normal deposit, and no-identity deposit for each device. The old console metadata editor shows prices read-only so it cannot silently diverge.
- The Bot stores the approved policy in Site Content. Saving sends a signed update to Delivery first; Delivery rejects any Inventory unit whose model is absent, updates Inventory rate/deposit cells, stores no-identity amounts and device-code aliases in a Pricing Policy sheet, and reloads them at startup. Booking charges and confirmation cards use that policy. The public catalog and quick quote overlay the same prices.
- Website explanations for Step 2/3, the rental steps, Before Rent, and FAQ now come from the policy in Thai and English. Each save publishes a new version of the bilingual Rental Terms with the deposit schedule, so later agreement PDFs carry the accepted schedule while previously accepted versions remain available.
- Local checks: website script and quote script syntax; browser Admin load/save and displayed pricing on mobile Thai and desktop English; Bot pricing-policy tests; Delivery policy sync and booking deposit test; Backend and Frontend TypeScript checks. Live Google Sheets writes and production Admin save were not run from this environment because service credentials are unavailable here. A normal Admin save after deployment is the first live propagation; verify the returned Delivery unit count and new Terms version then.

## 2026-10-05 — Quote Maps link, readable tiers, and quote-to-booking handoff

- The rental steps show each no-identity deposit tier on its own colored row in Thai and English, with the four ฿5,000 models separated from the other ฿2,000 normal-deposit models. The admin tier editor groups by both normal and no-identity amounts, so a per-device override remains visible as a separate tier.
- A quick-quote LINE Flex now links the customer's selected Google Maps delivery point in both languages; the shop notice includes the same link. The quote page sends the selected map URL with the saved quote.
- Booking links from a quote now count `consoleId` as rental context. Confirming the selected calendar range keeps Step 1 open with the same console and dates instead of returning to Before rent. Mobile Thai and English browser checks used PS5, 28–31 October 2026, and confirmed the calendar closed onto the booking form with both dates populated.
- The PS5 Bundle deposit in the website summary and post-booking identity flow now uses the editable bundle tier. Local verification: 542/542 Bot tests, Delivery Backend/Frontend TypeScript builds, Delivery pricing sync test, booking-form field check, website and quote JS syntax, bilingual mobile tier rendering, and a mocked bilingual quote-to-calendar-to-booking browser flow. Live Sheet propagation still requires an Admin save after deploying the Delivery, Bot and website changes.
- After pushing Delivery (`ab2224c`), Bot (`97a8b13`) and website (`2b34c7d`) to `main`, production responded 200 for the Bot pricing policy, Delivery public pricing endpoint, and website. The Bot policy reports the four special models at ฿5,000 without identity. Delivery currently reports `policy: null` until the first authorized website Admin save; no live price or Inventory write was made during verification. The read-only public Inventory list has 30 active units and every active model has a match in the current Bot policy, so model coverage does not block that first save. The live Admin save and its returned Delivery update count / new Rental Terms version remain unverified because this workspace has no Admin session.

## 2026-10-05 — Later identity verification and payment receipts

- The post-booking identity form now accepts finger and mouse signatures inside the payment/summary popup, including older iOS Safari without Pointer Events. It retains strokes when the embedded form resizes. Camera photos have a Safari image-decoding fallback. Browser checks submitted a real canvas signature through direct and embedded mobile forms in Thai and English.
- Identity upgrade saves the operational Console Pending booking first, with retries for temporary write errors; a delayed history mirror no longer makes an already-updated customer see “try again”. Older history-only rentals use the history record. The history mirror retries in the background. If a submission gets a server/network error after the booking was saved, the form reloads the upgrade state and shows success. The old eight-attempt lockout lasting until server restart is now a rolling 30-minute limit.
- The Step 2 and Step 3 no-identity option displays each editable deposit tier on its own colored row in Thai and English.
- Every Bot “payment received” LINE card (Beam, linked slip, and slip waiting for a rental selection) uses a receipt-style layout with a green verified header, prominent amount, recipient, available sender/bank/reference/time fields, and the existing action button when applicable. Slip account numbers are masked. Provider metadata is shown only when actually returned.
- Verification: 545/545 Bot tests before the final signature event cleanup; 31/31 focused identity/payment tests after it, bot and website script syntax, browser direct/iframe touch signing and error recovery in Thai/English, and mobile Step 2 visual check. No private customer booking or production LINE message was used for the local checks.

## 2026-10-05 — Selected-device deposit display and rental journey audit

- Step 2/3 no-identity option now shows the chosen console or PS5 bundle only, with the exact normal and no-identity deposits; the rental steps retain the full tier schedule. Removed “at least / อย่างน้อย” from Bundle PS5 display and kept Nintendo Switch 1 together on one line. Thai/English mobile browser checks covered Switch 1, PS5, and a PS5 bundle.
- The Delivery App version gate exempted two valid non-native callers it previously blocked: the public pricing-policy GET and the Bot's signed blacklist-check POST. Before the change production answered 426 for both; other signed Bot endpoints were checked against the whitelist.
- Repaired four stale website tests from the earlier editable-pricing/Admin changes. Full website suite now passes 276/276; Bot suite 546/546 before the Bundle wording edit and focused pricing/terms 9/9 after it; Delivery Backend/Frontend TypeScript checks and 19 relevant Delivery script suites pass.
- Detailed findings and customer journey are in `docs/RENTAL-JOURNEY-AUDIT-2026-10-05.md`. Delivery live policy is still null until a real Admin save, and workspace proxy blocks direct live Gist reads. No production Booking or money transaction was created during audit.

- Production smoke checks after pushing Delivery `0fef9db`, Bot `ed905c6`, website `2154ed6`: website serves the selected-only tier code; Bot health reports `ed905c6`; Delivery public pricing now returns 200, and signed blacklist-check returns 401 for an invalid signature instead of the previous 426. Delivery policy still reports null until Admin saves it.

## 2026-10-06 — Map-only delivery, on-device document reading, and delivery notes

- Booking Step 2 (Thai/English) now asks for a Google Maps place and an optional delivery note, without street/postal fields or the map-only checkbox. Step 3 and the lower-deposit identity popup read Thai ID/passport number and expiry from the uploaded document on-device. A failed read asks for a clearer photo; after two attempts, manual entry stays available. The popup's signature canvas now sizes on display and records the first stroke. The no-identity tier panel uses a distinct blue backdrop on the rental guide and checkbox.
- The Bot's separate identity-upgrade link uses the same local OCR and map-only address path. The delivery note travels in the booking payload, payment and contract notices to Discord/Telegram, the booking text/Flex, rental summary and confirmation emails, and Console Pending.
- Delivery App booking notes preserve the delivery note; pending and active job views show it, and booking confirmation plus delivery reminders include it in Thai/English. The scheduler rereads grouped booking rows just before sending and skips a delivery or return reminder when all rows are marked done. Customer edit pages now offer place search, current location and a pin map; their optional note label names delivery or pickup in both languages.
- Local checks: 276/276 website and 546/546 Bot tests, Delivery backend build and frontend typecheck, actual Chromium first-stroke signature, synthetic document photo OCR/upload, pin-map confirm/current-location, generated edit-page scripts in both languages, and note propagation through Bot/Delivery builders. No private customer booking or payment was used. A live device photo, external map/notification services and real scheduled delivery remain to be observed after deployment.

- Deployed to `main`: Bot `6c18d51`, Delivery `0652357`, website `8713844`. Production health/version endpoints report those builds. Website and Bot OCR assets return HTTP 200; Delivery place search and pin map assets return HTTP 200. The Delivery public pricing policy still reports `null`, so the prior Admin pricing sync is awaiting an authenticated Admin save; this run did not write a live policy.

## 2026-10-06 — Step 2 refund destination and document capture guidance

- The booking page now validates the legal-name alphabet and phone characters as soon as the customer finishes a field. Thai phone input accepts digits; English accepts digits with one optional leading `+`.
- The security-deposit refund destination moved above Rental Terms in Step 2, for both verified and no-identity rentals. It is required before leaving Step 2, persists in the structured booking sent to Console Pending, and is used for the agreement. Step 3 and the in-page verify-to-lower-deposit popup no longer ask for the refund account again when Step 2 has it.
- The signed verify-to-lower-deposit page reuses the refund destination in the stored booking and hides the refund form. Older bookings that never collected it retain a fallback form. The Bot preserves the stored details when the operational booking is refreshed and when the customer switches the page language.
- The on-device OCR parser now reads Thai Buddhist-year months and English months with punctuation, including expiry dates printed above their labels on an ID card. A failed OCR library download can now retry on the next photo instead of staying failed for the rest of the page session. Both capture pages ask for a close, sharp photo, give a specific Thai ID/passport read error, and show a generic close-up ID/passport illustration instead of the distant example. Manual entry remains available after two failed reads. The existing self-hosted Tesseract setup needs no new paid OCR service; a live sample set is still needed to measure its real-world accuracy.
- Verification: booking page syntax and 279 website tests; 546 Bot tests before a final focused identity-upgrade test; mobile Chromium Thai/English field validation, Step 2 refund position, no-identity checkbox, standalone upgrade with and without stored refund data, plus real browser OCR on a synthetic document image and a failed-library-load retry. No real ID or private booking was submitted.

## 2026-10-06 — Deferred refund account and place-specific delivery notes

- Step 2 now offers a Thai/English "provide refund account later" checkbox. It hides and skips bank/Wise validation, survives a refresh, and carries `refundDeferred` into the booking and signed agreement. Contracts store "To be provided later" in the refund-bank column and say in the PDF that an account must be provided before the deposit is returned; shop refund notifications identify the deferred account. The refund section starts lower, with more space after the preceding delivery text.
- Existing browser OCR normalization converts Buddhist-year Thai ID expiry to CE ISO dates and leaves CE passport years intact; focused tests cover both.
- Delivery notes are remembered by exact Maps link or address for a verified returning customer. Changing the place clears a note tied to the old place; selecting the original place restores it. Delivery and return schedule-edit pages prefill the note only when their location matches the original booking or a saved confirmation. Tomorrow/today delivery and return LINE reminder cards include the matching note in both languages.
- The shop payment notice and renter booking Flex now identify when the refund account will be provided later.
- Verification: website 280 tests, Bot 549 tests, Delivery TypeScript build and 36 return-card checks; browser checks for deferred refund persistence and exact-place note switching in Thai and English. No live booking or customer message was created for these checks. Deployed to `main`: website `09930fc`, Bot `789129f`, Delivery `5ce5e0c`; live Render health endpoints showed the initial Bot and Delivery commits before the final Bot notice update.

## 2026-10-06 — OCR of a distant Thai ID on paper

- The website and Bot now detect the broad blue ID-card rectangle in a photo, crop away surrounding paper and handwritten notes, and OCR that color crop at its native resolution as a moderately compressed JPEG before falling back to the full photo. Separate reads may contribute the valid document number and expiry; a possibly misread, already-expired date does not suppress the next OCR pass. Passport and non-blue documents keep the original-photo path.
- The shared date parser tolerates one extra Thai OCR character inside an abbreviated month. The supplied 900×1200 photo reproduced the failure with the existing Tesseract worker: the full photo yielded neither required field; the cropped photo yielded the card number but not its expiry under the old parser. With cropping and the parser change, the same local Tesseract model reads both fields and converts the Buddhist expiry year correctly. No document content or private identifier was committed or sent to an external OCR service.
- Local checks: 283/283 website tests and 549/549 Bot tests, matching OCR modules, JavaScript syntax, and diff checks. Chrome's extension blocked local file-chooser upload without a browser permission change, so this photo was verified with the same Tesseract.js package/models in local Node rather than through that browser UI. No customer submission was made.

## 2026-10-06 — Browser OCR proof, uploaded-photo previews, and separate Drive watermarks

- Rechecked the two newest remote repos before editing; the shared OCR module now reads the original customer-supplied distant Thai ID in a real local browser using the already-hosted Tesseract models with sparse-text segmentation. It reads a checksum-valid ID number and expiry 05/07/2033 from card and lower-right crops, without sending the photo to an OCR service. Parser tests guard against mistaking the issue date for expiry; OCR diagnostics and temporary sample pages were removed before delivery.
- Both photos now show click-to-enlarge thumbnails above their example buttons on the booking identity step, its Verify now popup, the separate signed identity-upgrade page, and the LIFF contract form. Thai and English copy is present; the paper-sheet instruction was removed in both languages.
- The Bot now creates a separate centered, language-specific watermarked JPEG for each document/selfie alongside the untouched original. It uploads both versions into the configured Drive destination (and the contract folder when one is known), with the same identity retention description. The two original links and two marked links are carried in booking/contract results where available. No live customer upload or Drive write was made during local testing.
- Local verification: exact supplied photo in the local browser with the existing OCR vendor assets, 284/284 website tests, 553/553 Bot tests, inline/Node JavaScript syntax checks, local LIFF thumbnail/modal in Thai and English, generated watermark image and preserved original, and website browser startup without errors. Pushed Bot `9d9204e` and website `b119b15` to `main`; production Bot health reported the new commit, while the live website and Bot served the new OCR code and cache-busted LIFF files. A real customer upload and live Drive storage remain unverified; neither was triggered during this change.

## 2026-10-06: identity form clarity and branded LINE bind link
- Removed the three delivery/deposit note rows from the pre-rent device section in both languages. Step 3 and the Verify Now form now show manual document number and expiry fields below the uploads immediately. OCR failure copy tells customers they may enter those details themselves, in Thai and English; the OCR engine was not changed.
- The separate identity-upgrade form no longer asks for a refund account. The Bot uses the payout destination collected in booking Step 2; legacy records without one remain marked as deferred so identity verification is not blocked. The number and expiry fields appear below both uploads without waiting for OCR attempts.
- Delivery App's LINE bind button now copies an `ajgamerental.com/line-bind/` link with its short-lived token and language. The website landing page sends the customer to the existing bind flow.
- Verified 284 website tests, 554 Bot tests, Delivery backend TypeScript, inline JS syntax, and local browser checks for Thai/English upgrade fields and LINE redirect.

## 2026-10-06 — Watermarks visible before identity-photo submission

- The booking identity form, its enlarged photo view, the separate signed identity-upgrade form, and the LIFF contract form now visibly overlay the rental-only watermark on both uploaded-photo thumbnails and enlarged previews. The copy follows the customer's Thai/English selection and includes the device, start/return dates, and rental days.
- This is a browser preview of the already-requested separate watermarked Drive image. The original upload remains untouched for OCR and for the separate original in Drive; the existing server-side watermarked copy is unchanged.
- Local verification used non-sensitive test images on the real booking and LIFF pages, viewing both thumbnails and enlarged images in Thai and English. No customer identity photo, booking, payment, or Drive write was used for the UI checks.

## 2026-10-06 — Thai watermark day-count wording

- Changed only the Thai identity-photo watermark day-count phrase from “จำนวนวัน 3” to “จำนวน 3 วัน” in the booking preview, LIFF preview, signed identity-upgrade preview, and the separate server-generated watermarked JPEG. The English text and other rental wording are unchanged.
## 2026-10-06: identity request from Delivery App and My Rental form
- The Delivery App now asks the Bot for the live identity state before showing an admin `ส่งยืนยันตัวตน` button and checks again before an admin tap sends the card. The Bot chooses the existing photo follow-up page or the deposit-reduction page, depending on the rental, and refuses a request after documents have been submitted or approved. A linked LINE account and a Bot rental record are required. Booking Confirm also includes a verification button when the Bot says it is needed.
- My Rental's legacy “never signed a rental contract” form no longer lets an older challenge response untick the customer's choice or switch the identifier. Phone and Rental ID inputs retain separate drafts when toggled. The server still decides whether document digits are required, so the name option does not bypass identity checks.
- Verified the exact phone → first-name blur race in a browser with a delayed challenge response, plus switching identifier and language without losing the entered phone. TypeScript checks and identity/card tests passed.

## 2026-10-06 — Follow-up identity links: marked previews and one-time submission

- The photo-only `/verify/` page opened from email and LINE Flex now shows both uploaded photos as clickable thumbnails above their example controls. Each thumbnail and enlarged view visibly carries the rental-specific watermark in the selected Thai or English language, including device, dates and days. The existing deposit-reduction `/verify-identity/` previews were checked in both languages and kept the same behavior.
- Both signed routes use the shared identity-image storage routine, which saves untouched originals and separately generated marked JPEGs to the booking's configured Google Drive destination. The saved watermark language now follows the language selected on the form.
- After a successful photo-only submission, a repeat POST is refused and the page becomes read-only. The Bot checks both durable booking stores before accepting photos, so a delayed mirror does not reopen an already-used email or Flex link; a same-process in-flight guard also rejects a simultaneous second POST. The deposit-reduction route already refuses requests once the upgrade is complete.
- Local checks used non-sensitive sample images in real browser layouts at desktop and 375px mobile, in Thai and English; focused and full Bot tests passed. No customer photo or live Google Drive write was used.

## 2026-10-06 — Editable hours for game selections after booking

- Admin → Settings now edits the Bangkok opening and closing times for choosing or changing games after booking. The default is 09:00–22:00; turning off the limit allows post-booking submissions at any time. The booking checkout picker remains available at all hours.
- The Bot stores the setting in Site Content and exposes a read endpoint plus an authenticated save endpoint. Its game-selection resolve/submit routes use the saved setting. Delivery App reads the same Bot setting with a 15-second cache and enforces it on token submissions and the signed Bot integration. The website's post-booking picker reads the same setting, refreshes its button and bilingual notice, and rechecks before sending. Admin drafts survive panel rerenders.
- Verified Bot shop-hours tests, Delivery shop-hours script and TypeScript build, 286 website tests, JS syntax, local Bot read endpoint and unauthenticated write rejection, and a mobile Chromium Admin save flow in Thai and English. After rebasing the concurrent identity-upload fix, the full Bot suite passed 562/562 tests.

## 2026-10-06 — Delivery queue LINE status follows Booking Log

- Booking Log could show a customer's linked LINE display name from the Customers register while the Delivery Queue called the same rental unlinked because it read only the booking row's own LINE ID. Authenticated delivery task responses now resolve the status from the same Customers, booking and signed-contract sources as Booking Log. The queue uses that resolved status and shows a retry message when the lookup fails.
- Delivery card sending resolves the recipient again on the server, with account validity and phone ownership checks. It does not rely on the queue's cached flag. This covers booking 556's pattern of a linked Customer account and an empty booking LINE column without placing the account ID in the task response.
- Local verification: focused booking/queue status test, backend build, frontend TypeScript check, identity lookup and delivery card suites. No real customer LINE card was sent during testing.

## 2026-10-06 — Booking confirmation identity action and Rental ID stability

- Removed the obsolete “Sign rental contract / ทำสัญญาการเช่า” action from Booking Confirm in Delivery App and the older Bot booking Flex, in both languages. Delivery App's card already asks the Bot for a live identity status: it offers “Verify identity / ยืนยันตัวตน” only while needed, and shows neither action after images have been submitted or verification completed. Previously the Delivery card had both paths because it independently checked a legacy `confirmationContractRequested` flag.
- The shop's screenshots show identity images under R0060 at 17:46 and a booking/payment summary under R0070 at 17:56–18:02. The screenshots cannot distinguish a second customer submission from an automatic reallocation. The booking page did call `ensureRentalCode` again on its payment button; a changed rental signature could silently allocate a new ID. Payment and LINE confirmation now require the exact ID locked when the order page opened. Successful identity upload also pins its ID. A late allocator response is discarded after identity or order confirmation instead of replacing that ID. Thai and English errors explain a detail mismatch without issuing a new ID.
- Local verification: website JavaScript syntax, full website test suite (293/293), focused Rental ID race tests, Delivery backend build and confirmation tests, and focused Bot card tests. No customer payment, new Booking, identity upload, or LINE message was created during testing. Existing LINE cards cannot be edited after delivery; resending Booking Confirm after deployment uses the corrected buttons.

## 2026-10-06 — Day-first dates and first LINE chat receipt

- Customer-facing rental dates now use Gregorian `DD/MM/YYYY` in Thai and English. The Bot formats date-only inputs without handing `DD/MM/YYYY` to JavaScript's US-first parser, fixing payment alerts that swapped 08/10/2026 into 10/08/2026. Rental confirmation email, LINE cards/messages, and contract PDFs use the same formatter. The website's agreement expiry and rental history, plus Delivery App's contract and operation timestamps, follow the same display order; machine-readable keys remain unchanged.
- Booking Log resolves a missing LINE display name from LINE's live profile for visible linked bookings and lets staff tap the name to check reachability. The authenticated profile endpoint uses the same safe recipient resolver as sending instead of reading only the Customer or booking row.
- The booking LINE handoff now asks the Bot whether a signed incoming LINE webhook was received after linking. Only that receipt allows the page to say the shop can see the chat. If LINE accepted `sendMessages` but no inbound arrives, Thai and English pages ask the customer to add AJ as a friend, open the chat and send a provided message with the Rental ID; a copy button and later status checks are available. A `follow` event or pushed card alone does not count as an incoming chat.
- Verified the swapped-date regression against payment alerts and both email languages, the LINE receipt lifecycle, Bot suite (572/572 before the isolated PDF change and focused PDF tests after it), website suite (293/293), page JavaScript syntax, and Delivery TypeScript checks. No customer LINE message or payment was sent by the tests.

## 2026-10-06 — Post-booking game picker closes at 20:00

- Default Bangkok hours for selecting or changing games after booking are now 09:00–20:00. The Bot's live setting had no saved override, so this default takes effect without altering an owner-chosen setting. Admin → Settings still permits another window or disabling the limit.
- A post-booking picker now disables the game cards, selected-game remove buttons, Clear all, Copy list and Send list while closed. The add/remove/clear/send handlers also refuse direct calls; the Bot and Delivery App continue to reject late submissions on their APIs. The interface updates its disabled state every second across the opening/closing boundary. The booking checkout picker remains available all day in Thai and English.
- Verified 19:59 open and 20:00 closed in Bangkok time, the disabled controls and mutation handlers, the booking checkout exception, the Admin override, website JavaScript syntax and 296 website tests, 572 Bot tests, and Delivery App hours/build checks. No customer game selection was submitted.

## 2026-10-07 — Shorter closed-hours game picker message

- The closed-hours notice in both languages now states only the after-booking selection window. It omits the booking-checkout and timezone explanations. Admin settings labels and help omit those phrases too.
- The picker still shows the customer's saved games while closed, but does not show the "add or remove, then confirm" toast until edits are allowed. Game cards and action buttons remain disabled outside the configured hours; no server rule changed.
- Verified the closed/open preselection messages and both language notices, page JavaScript syntax, and all 298 website tests. No customer game selection was submitted.

## 2026-10-07 — First visit and shared game links

- An expired 24-hour rental draft no longer adds `?booking=1` and diverts a plain visit to the calculator. Expiry clears the draft and shows Before rent. An intentional `?booking=1` link still opens the calculator once, then removes that transient flag from the address bar so a later tab reload starts at Before rent.
- The game picker labels its action “คัดลอกลิงก์เลือกเกมกับเพื่อน / Copy link to pick with friends.” Link creation is limited to 15 seconds. Clipboard writes are limited to 2.5 seconds after the link arrives; if clipboard permission is denied or the operation stalls, the generated URL stays visible and selectable with a fresh Copy action. A server failure leaves selections intact and offers Retry in the popup. Thai and English text cover each state.
- The live Bot game-session API returned 201 in 0.87 seconds during diagnosis, so no server change was indicated. Chromium checks at 375px confirmed expired drafts return to Before rent, intentional booking links work once, and a stalled clipboard exposes the URL in both languages without horizontal overflow. Desktop checks covered server failure and retry. Website syntax and all 298 tests passed. One empty diagnostic game session was created on the live Bot; no customer booking or game selection was changed.

## 2026-10-07 — Game-share button follows picker language

- Switching the game picker between Thai and English now refreshes its shared-link button along with the other controls. Previously the label was set when the picker opened and remained Thai after switching the picker to English.
- Verified Thai → English → Thai and English → Thai → English in Chromium at 375px and 1280px, with no horizontal overflow or page errors. Website inline JavaScript syntax and all 298 tests passed.

## 2026-10-07 — Shared game link button line break

- The picker share button now keeps “กับเพื่อน” and “with friends” on their own second line in Thai and English. The translation contains the intentional newline and the label preserves it with `white-space: pre-line`.
- Verified both languages and a language switch at 375px and 1280px in Chromium: exactly two lines, no button or page overflow, no page errors. Focused share-link tests and inline JavaScript syntax passed.

## 2026-10-07 — Booking and payment follow-up

- Production `index.html` now shows the revised bilingual before-rent hero, moves FAQ into the menu below My rental, uses gold rental/delivery calculator actions, and removes the obsolete delivery-offer line, follower count and explore kicker. Payment success labels specify reporting a payment by LINE or WhatsApp.
- A returning renter who passes eligibility without an editable profile/token no longer hits a stale profile-save gate at the next step. The queue client allows the availability proxy's full upstream timeout and records the underlying failure reason for later analytics.
- The Thai payment success actions enter the existing LIFF confirmation-only handoff, which links the LINE account, asks Delivery App to send the paid booking card and attempts a customer-originated message. English only enters LIFF from the LINE action. LINE limits mean an inbound message still needs LINE to accept the LIFF send or the customer to tap Send in chat; the page retains the fallback chat action.
- Delivery App removes the separate unconfirmed afternoon reminder, suppresses four explicitly cancelled historical Console Pending rental codes across web, contract and payment sources, and allocates Rental IDs for new or cloned Bookings at the backend creation boundary. The form requests a code early and the backend fills it if that request fails.
- Analytics now groups recorded client-error details. Historical availability events did not include details and the production admin analytics endpoint requires login, so the exact split of the 30 historical failures remains unavailable in this workspace.

## 2026-10-07 — Before-rent heading cleanup

- Removed the kicker, gamepad illustration, and device list from the bilingual Before rent heading. The English title is now “Game Console Rental”; the Thai title and supporting booking/delivery lines remain.
- Reviewed the existing LINE connection: it is optional before payment, while payment success still offers LINE and WhatsApp handoff. No new prepayment channel-selection flow was implemented in this copy change.
- Verified all 300 website tests, inline JavaScript syntax, and clean diff formatting.

## 2026-10-07 — Before-rent typography and menu spacing

- Increased the bilingual before-rent heading size, gave Thai its own Kanit display font and English the existing Space Grotesk, added a red underline, strengthened the subtitle, and set the minimum/delivery line in a compact highlighted label.
- Added a gap above the gold quote action in the site menu so it does not touch the booking action.
- The proposed prepayment communication choice remains a product flow recommendation; no LINE or WhatsApp gating was changed in this visual update.

## 2026-10-07 — Verified prepayment contact channels

- Step 2 now shows the booking contact choice above the name and phone. Thai checkout requires a server-verified LINE connection before moving on; English can connect LINE, open WhatsApp with a prepared rental message, or continue with phone and email only. Returning from LINE restores the same booking step and shows connected only after the Bot verifies a LINE access token.
- Bot issues a signed 24-hour LINE connection proof, independent of the slower returning-customer lookup. It validates that proof when creating a unified booking context and when writing Console Pending; the Thai checkout cannot create its context without it. The payment-link route checks the same booking context and takes its verified LINE ID rather than a caller-supplied ID.
- A failed or expired LINE proof sends the renter back to Step 2 to reconnect. Email and the payment-success contact actions remain available. Paid My rental details now expose the signed LINE bind link and a WhatsApp chat action in both languages; confirmation email already contains the corresponding links.
- Verified signed proof validity/tampering/expiry in unit tests, Thai linked/unlinked and English unlinked context creation via a running local Bot, invalid token rejection, website syntax and full website/Bot test suites. Live LINE authentication and WhatsApp delivery still require a real customer account/device and were not exercised from the cloud workspace.

## 2026-10-07 — Step 2 LINE OAuth 400 repair and contact buttons

- The Step 2 Connect LINE button no longer calls `liff.login` with a hand-built booking redirect from Chrome. It opens the registered booking LIFF permalink instead. A ten-minute one-time Bot handoff carries the LINE-verified access-token result back to the original browser tab without copying the renter's draft across browsers. The original tab keeps polling while waiting, and an extra tap reopens the same session. Thai still requires a verified LINE connection before payment; English remains optional.
- The English “Continue with email” button is removed; phone and email remain the passive fallback. Step 2 now shows a green LINE button with an inline LINE mark and a darker green WhatsApp button with its mark, in both applicable languages.
- Local verification: Bot start/poll/CORS and invalid-token HTTP checks, one-time handoff unit tests, full Bot and website suites, page JavaScript syntax, and 390px Chromium checks of English and Thai Step 2, LIFF launch, and verified return using a simulated LINE profile. A real LINE account/device is still required to confirm LINE's own app authentication; the cloud runner cannot sign into a customer account.

## 2026-10-07 — Demo-only Before rent redesign

- Reviewed the latest production Before rent, typography, and contact-channel work before changing the separate `index-demo.html`. Production `index.html` and booking/payment flow were not edited or copied into the demo.
- Reworked the demo's bilingual Before rent page around the supplied red/white mockups: branded header with the same current index logo, two-line delivery hero, service summary, booking/browse actions, four start cards, all-console rail, three-step explainer, service benefits, real social proof, existing review/event carousel, and simple footer. The bottom FAQ section is not shown on Before rent; FAQ remains reachable from its existing card/header action.
- Kept all 18 active console cards and all 11 current review/event highlight cards in their existing data-backed horizontal rails with left/right controls. Promotions and customer reviews also remain. No invented social figures or destinations were added.
- Verified demo JavaScript syntax, all 302 website tests, Thai/English at 375px and desktop, no horizontal page overflow, review rail arrow movement, logo placement, and booking/back navigation. This visual demo has not been ported to production.

## 2026-10-07 — Restore navigation and console game buttons in the demo

- `index-demo.html` now restores the full bilingual site menu (booking, calculator, prices, games, steps, My rental, FAQ, About, Privacy, Terms, Contact), footer legal/info links, and official YouTube/Facebook/TikTok/LINE/WhatsApp links while keeping the new Before rent design. My rental opens the existing live lookup; About/Privacy use the same public Bot content endpoints as production, with production's current bilingual defaults as fallback; Terms uses the same embedded Bot terms page.
- Each console with a game catalogue again has a separate “ดูเกมของเครื่องนี้ / View games for this console” button. It opens the browse-only picker on that exact console without selecting it for booking, including when the booking button is disabled. The three explanatory note rows below the console rail were removed in both languages.
- Verified on 375px and desktop in Thai and English: menu, footer, info popups, policy-language switch, terms/contact links, PS5 and Nintendo Switch 2 game targeting, visible game buttons, no page overflow, demo JavaScript syntax, and all 302 website tests. Production `index.html` was not changed.

## 2026-10-07 — Payment confirmation buttons, LINE recovery, and queue responsiveness

- Thai Payment confirm hides its LINE payment-report button. English Payment confirm hides both LINE and WhatsApp report buttons when the renter connected LINE before payment; an English renter without LINE still sees both. Delivery App remains the single sender of the paid booking card through its verified payment integration, avoiding a duplicate Bot card.
- The Step 2 LIFF completion sends both the LINE access token and ID token to the Bot. If the ten-minute handoff was lost during a restart or a slow launch, the Bot verifies the LINE token directly and returns a signed connection proof in the URL fragment. The booking page takes that proof, restores Step 2, and removes it from the address bar. A slow verification now offers a retry in the same LIFF page rather than the immediate failure card. The return stays inside LINE for customers who began in LINE, preserving the app browser's booking draft.
- The calendar now lets a customer choose tentative dates while the live queue loads; it still blocks confirmation until availability is verified. The redundant check begins after two seconds rather than five and the failed-request deadline is ten seconds rather than nineteen. Calendar cells use a short bilingual checking label. A recent Bot snapshot is served immediately for up to two minutes while a new snapshot loads in the background. The final booking hold and paid-rental edit force a fresh upstream check, so a quick preview cannot approve an overlapping booking.
- Verified 302 website tests and 579 Bot tests, syntax checks, 390px Chromium checks of the expired-handoff fallback in Thai and English, signed-proof return to the booking page, and all four Payment confirm language/LINE states. The cloud runner cannot sign in to a real customer LINE account; live LINE OAuth on a phone still requires that final device check.

## 2026-10-07 — Open Step 2 LINE connection in the phone app

- An iPhone report showed the connection spinner in Safari followed by LINE's web email/password page. The Step 2 tap previously opened an empty tab, awaited a server handoff, then changed that tab to a LIFF URL. This lost iOS's app-link user gesture. LIFF also had `withLoginOnExternalBrowser:true`, which started browser OAuth.
- The Step 2 action is now a direct `line://app/<LIFF ID>` link with the current language and browser context. The tap synchronously saves the booking draft. A small `line.me/R/app` alternative is available if the first app link does not open. The LIFF completion accepts a direct launch without a handoff ID, asks the Bot to verify the LINE access/ID token, and returns the signed proof to the booking page. Existing handoff IDs still work for tabs opened before deployment.
- LIFF no longer starts external-browser login for this Step 2 action. If it does open in Safari, it shows an Open LINE app action; if it opens in LINE, it verifies the already signed-in account and returns to Step 2.
- Verified 302 website tests, inline JavaScript syntax, and Chromium simulations in Thai and English for a direct tap with preserved draft, token verification, return to Step 2, and external-browser fallback without `liff.login`. A real iPhone LINE app sign-in remains untestable in the cloud runner.

## 2026-10-07 — Automatic return after Step 2 LINE connection

- After the Bot verifies the LINE token and issues a signed connection proof, the LIFF page now immediately returns to the booking page. For a booking begun in Safari/Chrome it first asks LIFF to open that external browser with the proof; if the app blocks that automatic window, it redirects the current view after 1.8 seconds. A booking begun inside LINE redirects its current web view directly. The manual “Continue booking / จองต่อ” button is gone. A small recovery link only appears after four seconds if navigation has not happened.
- The booking page removes the proof from the address bar, restores Step 2, and marks LINE connected as before. Tested the automatic return in simulated iOS and Android user agents, Thai and English, browser and LINE origins; all four reached Step 2 without a tap. All 302 website tests and JavaScript syntax passed. A real mobile LINE app transition still requires device verification.

## 2026-10-09 — Return pickup driver notification

- Delivery App now sends the first LINE return-pickup card when Lalamove accepts the order, even while it is searching for a driver. A second bilingual card announces the assigned driver, plate and supplied photo. With driver coordinates, it includes Google Routes pickup ETA, clock time and distance, a Google Maps route link, and a server-proxied Static Maps preview when that API answers. The shop endpoint and fare remain private.
- If coordinates arrive later, the driver identity card goes first and a route card follows. Replacement drivers receive a fresh card; repeat status polls do not resend the same details. Return pickup polling defaults to 30 seconds.
- Bot preserves driver IDs when Lalamove omits the ID in its driver-detail response and accepts common photo URL fields. Delivery App dispatch tests and Bot Lalamove tests cover these cases. Actual driver assignment and Maps Static availability still require a live Lalamove/Google response.

## 2026-10-09 — Driver changes, cancellation, GPS arrival, and queue controls

- Delivery App sends bilingual LINE cards when a Lalamove driver is being changed, when the replacement is assigned (with the existing driver details), and when a delivery or return trip is canceled by the shop or Lalamove. Each card identifies the leg and Lalamove. The job record stores notification progress so polling does not repeat cards, and retries failed notices.
- A delivery can send its bag-code/payment card when two fresh driver GPS fixes place the driver within 50 m of the customer for at least 60 seconds. Before Lalamove marks pickup, the driver must also be at least 2 km from the shop. The card says the driver is *near the delivery point* because GPS does not prove handover; it uses only the payment method the shop confirmed. Lalamove COMPLETED remains the fallback, with one card per trip.
- The dispatch modal and new automatic trip plans default to “no driver note”; staff can uncheck it for a specific trip. The global auto-dispatch control now sits at the far right of the delivery queue header; its call-ahead setting is behind the adjacent settings button. Per-job checkboxes are larger. English and Thai labels remain available.
- Verified backend TypeScript, 154 dispatch flow assertions, auto-dispatch scheduler scenarios, frontend TypeScript, and the Expo web export. Live Lalamove GPS refresh, LINE delivery, and native app distribution require production/provider checks after release.
- Release check: Delivery App commit `369b10d` reached the live backend `/api/version` endpoint at 2026-10-09 04:38 UTC. The static web service is configured for auto-deploy, but this workspace's request to its Render URL returned 403, so the live page could not be inspected here. No Expo token is present for a native binary/OTA release; native installs need a separate distribution step to show the new queue controls.

## 2026-10-09 — Auto-dispatch missed a 12:00 return

- Root cause: auto-dispatch converted Bangkok queue date to a `Date` at midnight Bangkok, but `BookingService.getTasksByDate` reads the date with server-local calendar accessors. Render runs in UTC, where that value is the previous day. The scheduler therefore scanned yesterday's queue even though the app displayed today's 12:00 job. The test fake had converted dates back to Bangkok, masking this production-only bug.
- The scheduler now passes noon UTC for the intended Bangkok calendar day, normalizes the same clock formats accepted by Booking Service, and lets a newly enabled switch dispatch immediately after its early-call minute while the job time is still upcoming. The existing 20-minute late-poll window remains for a scheduler wake-up delay; enabling after the job time still cannot order a stale trip.
- Added a test using UTC calendar accessors for a 12:00 return with a 10-minute lead, late enabling, time formats, and cross-midnight jobs. The authenticated Delivery App queue now shows the planned call time, overdue warning, scheduler's last scan/error, and a button to check due jobs immediately. Full-scan failures alert the shop at most once every ten minutes. Backend TypeScript, auto-dispatch tests, frontend TypeScript, and Expo web export passed.
- The initial time fix went live as Delivery App commit `57c9417` at 2026-10-09 05:02 UTC. Monitoring/retry work in commit `7636970` was confirmed live through `/api/version` on 2026-10-09. No admin credentials are available in this workspace to inspect the particular booking's Sheet row or confirm whether Lalamove accepted that trip; the app's trip card or authenticated queue will show that outcome.
- Follow-up reliability fix: commit `9a80f9a` moves the retry deadline from 20 minutes after the early call time to ten minutes after the scheduled job time. A 30-minute lead therefore no longer stops retrying ten minutes before the job. Tests cover a provider timeout followed by recovery at 11:25 for an 11:30 job. Commit `7f4cb80` adds safe public diagnostics showing whether the auto-dispatch scheduler is armed and when it last scanned, so missing configuration or a dormant scheduler can be distinguished from a job-specific error.
- Live verification at 2026-10-09 05:11 UTC: backend `/api/version` reported commit `7f4cb80`; `/diagnostics` reported `AJ_RENTAL_WEBHOOK_SECRET=true`, auto-dispatch armed, scan timestamps advancing at roughly 30-second intervals, and no full-scan error. This confirms the scheduler itself runs on Render. It does not prove the specific 12:00 booking was accepted by Lalamove, which needs the authenticated queue/job record.

### 2026-10-09: Dispatch card readability, driver details, and repeated Priority fee
- Delivery App commit `bc850dd` is pushed to `main`. LINE dispatch cards in Thai and English give coordinate values and vehicle plates the whole bubble width, with one unwrapped value line. Existing LINE messages cannot be edited in place; this applies to new cards. Lalamove may itself mask the plate (for example `**a247*`); the app labels a masked value and cannot recover hidden characters.
- Priority fee increases now submit the cumulative fee for that order, so adding ฿5 after a previous ฿5 sends ฿10 to Lalamove. The app shows the current total and a helpful provider error. Live provider acceptance of a second increase still needs checking with a real order.
- The trip detail in Delivery App shows the driver's photo, name, and plate on separate lines, with the complete value selectable. Completed jobs recheck the provider's driver record and pickup/drop-off proofs when opened and via a refresh link; full previously stored plates are retained if a later API reply masks them. The customer-card timeline is split into spaced completed/pending rows with Thai and English text.
- Verification: backend TypeScript, frontend TypeScript, Expo web export, and 156 dispatch flow assertions passed. Native app distribution and Render auto-deploy verification are still pending.
- Live check at 2026-10-09 05:24 UTC: Delivery App backend `/api/version` reported `bc850dd`, so the server changes are deployed. This does not confirm provider acceptance of a second Priority increase in a production order. Static web URL is inaccessible from this workspace (403), and no Expo credentials are available for a native release.

### 2026-10-09: Return pickup arrival card and locked-bag notice
- Delivery App `6e7c8c3` is live on the backend (confirmed by `/api/version`). A return driver near the customer's pickup point now sends a separate Thai/English LINE card after two fresh GPS fixes spanning at least 1 minute within 50 m, while the trip is ON_GOING. The card warns that waiting beyond Lalamove's allowance may incur a fee and links to `https://www.lalamove.com/th-th/waiting-time`. The persisted sent marker prevents repeats; a replacement driver starts a fresh arrival check. The app's customer-card timeline lists this step.
- The return-driver card now places a distinct highlighted locked-bag/driver-does-not-inspect warning after the rental code. Bold Flex spans emphasize the two key instructions without printing Markdown asterisks. Both languages are present.
- Bot `93260fb` adds the handover clause to the shared current Rental Terms version `2026-10-09` while retaining `2026-10-08-2` for previously signed contracts. Both the contract PDF and Rental Order PDF already render the accepted version from this shared source. The booking site's version fallback was updated in `5cae74f`. Public live terms API returned version `2026-10-09` with the clause in both languages. Existing signed PDFs and previously sent LINE cards remain their historical versions.
- Verification: 164 dispatch assertions, backend/frontend TypeScript, Expo web export, booking-page script syntax, and 602 Bot tests passed. The shared-workspace `test:flex-ledger` gate still reports its two known preexisting 426 allow-list failures (`auto-dispatch-tick`, `returning-deposit-history`); this change added no integration route or Booking Log/Customers/Inventory write. No DATABASE_URL was available for `db:verify`. Native app distribution still needs its usual build/update step to show the added timeline row; the server-side LINE card is live.

### 2026-10-09: Return pickup photo and auto-dispatch wake verified live
- Delivery App `9139db3` is live. When Lalamove provides pickup proof for a return, the customer's “driver collected the rental” LINE card includes that photo. If the photo arrives later, a separate bilingual proof card is sent once; recently completed return trips are checked for late proof for up to 24 hours. Older completed jobs without the new proof check are not sent an unexpected backfill card. Only Lalamove's actual HTTPS pickup proof is used; no photo is invented when the provider has not supplied one.
- The Bot's signed `/api/integrations/aj-rental/auto-dispatch-tick` request had been rejected by the mobile version gate with 426. `9139db3` allows that HMAC-protected route through the gate, and also fixes the same known issue for `returning-deposit-history`. Bot `3542ff9` logs a failed wake response. Production checks: an unsigned Bot-style POST now returns 401 from signature verification, and `/diagnostics` showed signed `lastExternalWakeAt` advancing from 05:59:41 to 06:00:10 UTC, five tasks scanned, and no scanner error. This verifies the Bot reaches the scheduler; no paid Lalamove order was placed solely for testing.
- Checks: 172 dispatch assertions, auto-dispatch lead/retry scenarios, flex-ledger 23/23, backend/frontend TypeScript, and Bot 602 tests passed. `DATABASE_URL` was absent in this workspace, so `db:verify` could not run. No Booking Log/Customers/Inventory fields or writes were added. The change affects the `Lalamove Jobs` JSON record and server-side LINE cards; no native app rebuild is required for the photo card.

### 2026-10-09: Return instructions are numbered clause 3 in current Rental Terms
- Bot current Rental Terms `2026-10-09-2` places the existing bilingual Lalamove return handover notice at clause 3; the former damage/loss clause is clause 4. Version `2026-10-09` remains available unchanged for earlier acceptances and PDF reprints. The booking page fallback version is updated. Both contract and Rental Order PDFs read the accepted terms version from the same source.
- Verified 603 Bot tests, booking-page JavaScript syntax, and generated Thai/English contract and Rental Order PDFs by text extraction: each has clauses 3 then 4. No Delivery App data path or Phase 5 repository is changed.
- Production terms API was checked after Bot deploy: both languages return version `2026-10-09-2` with clause 3 return instructions followed by clause 4 damage; requesting `2026-10-09` still returns its unchanged historical order. Bot `2e89576` and booking site `608cf84` were pushed to `main`.

## 2026-10-09 — Codex: manual Booking identity card date fix

- Booking 563 failed before LINE delivery because Delivery App saves manually entered dates as `DD/MM/YYYY`, while the Bot's new manual Booking validator accepted only `YYYY-MM-DD`. The Bot now validates and converts either date format to ISO before storing the identity and agreement record, including calendar validity. Retry keeps the already reserved Rental ID.
- The Bot returns safe field names if a different Booking field is missing; the Delivery App shows the relevant field labels in Thai and English. No new Booking, customer, or inventory field or route was added. Phase 5 remains unaffected.
- Checks: Bot 606/606 tests including real Booking Log date format in both languages; Delivery backend/frontend TypeScript, flex-ledger 23/23, and Expo web export passed. Bot `0737f36` is live (`/healthz`), and its unsigned identity route still rejects with HTTP 401. Delivery App `8b9444c` was pushed to `main`; this workspace's proxy blocks the staff web hostname (403), so the live frontend could not be inspected. No live customer card was sent during verification; staff can retry Booking 563 now that the Bot fix is live.

## 2026-10-09 — Codex: identity photo selection and upload reliability

- The customer's screenshot already showed `image.jpg` and its preview. The camera input and gallery input are separate; the gallery's native “no file selected” text did not represent the photo held in page memory. More seriously, selecting a document launched large Tesseract OCR automatically, rerendered the form and blocked continuation while OCR was busy. On iPhone this could appear stuck. OCR is now an optional button in both the booking page and the later identity form; manual number and expiry entry and confirmation remain available.
- Both pages now show a clear selected-photo state and, where the browser permits it, populate the gallery input after camera capture. They allow camera JPG/PNG/WebP/HEIC files up to 40 MB and downscale decodable images to bounded JPEG payloads before upload. Safari gets an `<img>` fallback when `createImageBitmap` rejects a photo; an image the device cannot decode gets an actionable error. The older LIFF contract form gets the same source formats and compression and stops before submission if a selected photo cannot be decoded, rather than silently dropping it. Customer copy is bilingual.
- Verification: website 315/315 tests; Bot 606/606 tests; script syntax checks; Chromium camera form submitted two compressed photos from a 9 MB JPEG in Thai, and the English form showed the chosen photo with an enabled Send button. Browser checks also compressed a 9 MB source in both the booking page and legacy LIFF code. Tests used synthetic images and a mocked upload endpoint; no customer identity image was accessed or sent.
- Release: Bot `9fe9a70` is live by `/healthz`; public LIFF serves the new `app.js` cache version. Booking site `f022732` is live; its default `index.html` matches the tested local file byte for byte. A live customer's Drive upload was not run as part of the test.
## 2026-10-12 — Codex: unpaid reminder in LINE and 48-hour payment links

- Bot sends a bilingual unpaid rental Flex after the scheduled 15-minute email when the booking has a valid linked LINE user ID. The card shows the booking facts, itemized costs, reservation due now (TH ฿200 / EN ฿1,000), balance on delivery, and two actions: Beam reservation checkout and the same resume-payment page as the email. English Beam reservation offers QR, card, and E-Wallet at the reservation amount without an added fee; Thai offers QR. Customers without LINE remain on the email/WhatsApp path.
- The reservation action opens the resume-payment page, forces a fresh queue check and existing booking hold, then automatically requests a new Beam reservation checkout. New Beam checkouts and new signed resume links last 48 hours. Previously issued signed resume tokens retain their embedded expiry. The unpaid email now describes the 48-hour window.
- The old "expired" website message also covered `rental_not_found`. It now shows a retryable load error for that case. The old resume token lifetime was 400 days, while Beam checkout lifetime was 12 hours; the screenshot alone does not prove which upstream booking lookup failed. Cloud workspace has no production Google/Beam credentials, so the specific customer's record and live LINE delivery could not be inspected here.
- Rebasing onto the latest `main` passed Bot 629/629 and website 331/331 tests. Both language card payloads and Beam settings are covered. **Files for Claude:** Bot `src/server.js`, `src/services/{beam,line,payment-resume,rental-confirmation}.js`, `test/{beam,pay-later}.test.js`; website `index.html`, `tests/pay-later.test.mjs`. No Delivery App or Phase 5 data path changed.
- Release check: Bot `03d91e4` appeared on live `/healthz` at 2026-10-12 03:59 UTC with Beam configured; the live booking page served the new `autoReservation` flow. No real customer LINE push or charge was made solely for testing.

## 2026-10-12 — Codex: payment, returning LINE customer, and return card follow-up

- Delivery App's automated return reminder hid edit/confirm buttons when a saved return confirmation still matched the booking; Booking 574's screenshot follows this branch, unlike 575. Return reminder cards now keep both actions after prior confirmation and say so in Thai/English. Actual confirmation sheet row for 574 was not accessible from this workspace, so the exact production record remains unverified. Already delivered LINE messages cannot be changed; staff can resend the return reminder to 574 using the existing manual action.
- The booking page now skips the Step 2 add-friend prompt in both languages after the returning-history check finds the connected LINE ID or a verified returning customer. Saved LINE eligibility is scoped to that LINE account so changing accounts does not inherit the skip. The Bot eligibility endpoint already checks signed contract history, confirmed rental history by LINE ID, and Delivery App customer history. A mobile Chromium check gave new customers `false` in both languages, matching old accounts `true`, and a different LINE ID `false`, with no page errors.
- Resume payment now requires a fresh availability result on every payment launch, including a manually opened email link. The 15-minute queue retries a failed LINE card without resending the successful email; it stops after its existing three-attempt limit. New resume links and Beam checkouts retain the 48-hour window. Production LINE delivery, Beam payment, and the specific customer's record were not exercised without customer credentials.
- Checks: Bot 630/630, booking site 331/331, Delivery App flex-ledger 24/24, return reminder 20/20, return-day card 36/36, both Delivery App TypeScript checks, booking-page script syntax and mobile Chromium probe. No new database fields or integrations route. Delivery App shared work log says Phase 5 is unaffected.

## 2026-10-13 — Codex: Chon Buri delivery quote and money integrity

- Root causes for `AJ-20261013-R0001`: the website intentionally allowed payment after an unavailable delivery quote; the supplied Google Maps short link resolves to a long `q=` address without coordinates and exact geocoding failed. A shorter place+province query resolves Four Seasons Place near Pattaya (`12.9251899, 100.8847198`). The quote previously chose MOTORCYCLE for a single PS5 despite Chon Buri. Website money used the visitor's default locale, yielding `฿3.300`/`฿2.000`; downstream parsers treated those as 3.3/2 baht, causing the email's `฿5`/`4.30` figures and possible `1`-baht Booking value.
- The Bot now reverses the destination pin to establish its province, quotes CAR outside Bangkok and the five metropolitan provinces, and adds a ฿100 Priority allowance to each leg. The website waits up to 18 seconds for the two-leg quote and cannot pay or send a pay-later email without it. The Bot also requires a server-issued quote in booking context and refuses new/resumed Beam links for unquoted unified rentals. A failed provider quote stays blocked; it is not replaced with an invented fare.
- Monetary parsing in Bot and Delivery App now recognizes both comma and dot grouping. Website output always uses commas. The paid amount shown in Console Pending comes from the verified payment ledger total, not the website's expected upfront amount; staff confirmation cannot reduce a verified paid amount or confirm a legacy delivery-pending rental without a fare. The exact historical Booking, Beam transaction, ledger, and already-sent email for `AJ-20261013-R0001` still require authenticated live reconciliation; code deployment does not rewrite them or retract the email.
- Checks: website 338/338; Bot 638/638 after installing locked dependencies; Delivery backend TypeScript and localized money, Console Pending override, and totals suites passed. No live Lalamove charge or customer payment was made during testing. Backend changes do not require a native Delivery App build.
- Deployed 13 Oct: Bot `c48cf38` (`/healthz` reports the commit), Delivery backend `a511d4d` (`/api/version` reports the commit), website `4fa1ca8` (live HTML contains the new payment gate). A live quote using the supplied Four Seasons Place link succeeded: CAR both legs, ฿100 Priority each leg, quote subtotal ฿1,809, nine-day promotion ฿200, customer delivery total ฿1,609 at the time of test. This is a transient new quote, **not** an authorized backfill of the historical rental's delivery charge. No live charge or payment was made.
- Read-only reconciliation of the historical rental on the shared queue spreadsheet: `Line / WhatsApp LOGs` row 1034 has displayed total `฿5` but embedded booking JSON has `฿5.300`, `฿1.000` upfront and verified `paidAmount: 1000`; `Booking Log` row 549 has rental 3300, deposit 2000, paid 1000 and blank delivery fee; `Rental Payments` row 157 has amount/paidTotal 1000 but corrupt grandTotal `5.3`, remaining `0`, and incorrect `FULLY_PAID`; `Payment Match Log` row 876 records a matched Beam payment of 1000. These agree with the supplied Beam receipt on payment amount. The original records/email were **not** silently changed: determine and approve the historical delivery fare, then correct the ledger/status, booking, Bot summary and issue a correction to the customer with an audit trail. A newly issued quote is not proof of the earlier agreed price.
## 2026-10-14 — Codex: outside-metro notice size

- Increased the outside-Bangkok/metro car-delivery note to 14px in both the live booking payment summary and the standalone quote page, matching the no-identity deposit warning size. Thai and English text and delivery calculations are unchanged. The outside-metro note test passes.

## 2026-10-15 — Codex: LINE refund-account update receipt

- A saved refund account via the signed My Rental link could show in “My details” without a LINE confirmation: the send path depended on the selected Customers row having a LINE ID, while the verified ID can live on the booking; a failed booking-note write could also stop the subsequent push. Delivery backend now resolves the recipient from the booking and customer register, sends the bilingual change card before optional booking notes, and links its action back to the signed rental page.
- Added an authenticated staff-only refund-account receipt resend by Rental ID, using only the current verified booking/customer data. It never takes a recipient or account number from the request. Delivered one Thai card for `AJ-20261006-R0073` to verified LINE account `Ub2…8d4f` via production backend; LINE API accepted the push. The customer's saved bank details and booking amounts were not changed.
- Delivery backend deployed commit `80fbca8`; My Rental 164/164, flex-ledger 24/24, backend TypeScript passed. No APK or min-version change. No Booking Log, Customers, or Inventory writes were added; Phase 5 data paths unchanged.

## 2026-10-15 — Codex: booking Step 2 LINE connection guidance and recovery

- Customer screenshot showed Step 2 stuck at “Preparing LINE” before authorization. This does not prove whether the customer tapped Allow; the live Bot handoff-start endpoint returned 201 successfully during diagnosis. The website previously started the bridge in the background, hid preparation failures in the console, and could leave the disabled-looking button without a visible recovery path.
- Step 2 now always offers an actionable Connect LINE button. The handoff starts on tap; preparation failures and expired handoffs show a visible bilingual error with retry. Both languages explicitly say to tap Allow if LINE asks for permission, and the help question now reads “เชื่อม LINE ไม่ได้?” / “Can't connect LINE?”. The LINE handoff prompt repeats the Allow guidance.
- Website tests 349/349 and inline script syntax passed; Thai/English Step 2 checked in the browser, including a 375px mobile viewport. No Bot route or credential changes and no real customer account was linked during testing.

## 2026-10-15 — Codex: make alternative LINE connection visible

- The Step 2 “Can't connect LINE?” / “เชื่อม LINE ไม่ได้?” recovery link was easy to miss below the consent instructions. It is now a separate green-bordered help panel with extra top spacing and a full-width, 44px-high alternative-connect action in both languages. The existing LINE handoff/retry behavior is unchanged.
- Follow-up: the fallback looked stronger than the primary LINE action. The primary is now a full-width, larger LINE-green button; the fallback is a quieter amber attention note explicitly saying to use it only if LINE did not connect, with an outlined secondary action. Thai and English use the same hierarchy.
- Desktop follow-up: constrained the primary action and amber fallback panel to their content width, while the primary still fills narrow mobile screens. The fallback instruction now says “this button” in both languages because the button sits beside the text on wide screens.
- The alternate button now says “ลองเชื่อม LINE อีกวิธี” / “Try another way to connect LINE”; behavior is unchanged.

## 2026-10-15 — Codex: game ID release ordering

- PS5 game IDs that became ready were previously forced below every newly added ID, regardless of dates. ID #73 therefore appeared behind #72 after its 15 October release. Ready IDs and new IDs now share a descending display timeline based on the later of creation and ready date; future new IDs naturally appear ahead. IDs still marked not ready remain in the top group. The existing featured-ID placement remains unchanged.
- Regenerated the Switch page from the PS5 source so its sorting stays in sync. Added a regression test covering #73, #72, previously released #66, and future #74.

## 2026-10-15 — Codex: queue/identity wait recovery and Wise transfer

- The queue API failure in the screenshot is an upstream availability check failure, not proof that the stored dates are invalid. The live Bot availability endpoint and direct Apps Script fallback each returned HTTP 200 in about 3 seconds during this check, so the historical intermittent failure could not be reproduced. The website still requires a fresh queue result before booking. After 25 seconds of a queue check, its busy veil now offers a reload action with a reminder that selected dates are saved; the existing retry dialog remains for a completed failure.
- The agreement POST in the identity-and-contract step had no request deadline, so `Promise.allSettled` could leave the busy veil up indefinitely even though identity upload already had a 60-second deadline. It now times out after 45 seconds; upload failure retains the selected photos and offers a direct “Send again” action. A page reload is deliberately not recommended for identity uploads because selected File objects may be lost.
- Wise payment no longer waits for the background Console Pending sheet write before displaying its transfer popup. The popup gives Wise Tag `@somchaih6` with Copy, the `wise.com/pay/me/somchaih6` payment link, and WhatsApp/LINE actions carrying a prefilled Rental ID and amount; the renter still attaches the receipt and sends the message in the chat. Wise does not request a Beam checkout. The payment busy veil is also cleared if LINE linkage is missing.

## 2026-10-15 — Codex: faster recovery and clearer unpaid LINE summary

- Reduced the queue-wait reload option from 25 to 10 seconds. This is an early escape hatch, not a delay before success; the fresh availability requirement remains. The 45-second agreement deadline and 60-second photo-upload deadline are now 30 seconds each, after which the renter can retry without reselecting photos. Slow mobile uploads may need a retry; the site does not auto-reload during identity submission.
- The Bot's unpaid prepayment LINE Flex is divided into bilingual rental, delivery/games, cost, and payment sections with more vertical spacing and a highlighted pending-payment notice. The amounts, destinations, and payment actions are unchanged.

## 2026-10-20 — Estimated delivery timing and a depth preview of the current index

- Delivery App's Booking confirmation and saved-details LINE cards now place a Thai or English 30–60 minute timing notice below Location; the one-tap confirmation result page shows it too. This is a timing estimate for delivery and return pickup, including traffic, weather and the delivery queue.
- The bot's versioned Rental Terms add the full Thai and English delivery/return timing clause immediately before GPS monitoring. New contract and rental-order PDFs read the new terms version; older signed versions retain their original wording.
- `index-depth-demo.html` is a fresh copy of the live `index.html` with restrained shadows, lift on hover, and stronger heading emphasis added. Preview page write requests are blocked so browsing it cannot submit a booking. The live index and the older, diverged `index-demo.html` were left unchanged. Desktop and mobile screenshots were checked in Chromium.

## 2026-10-20 — Stronger heading depth in preview only

- Increased layered text highlights and shadows for the hero heading, section headings, and card titles in `index-depth-demo.html` only. The preview badge is Thai only. Production `index.html` remains untouched.
- Chromium checked the preview at 390 px and 1280 px; heading shadows applied and neither viewport overflowed horizontally.

## 2026-10-20 — Depth preview styling released to production

- The owner approved the current depth preview. Ported its button/card shadows, hover treatment, and stronger hero/section/card heading text shadows into live `index.html`. The preview badge and read-only script were not included.
- Inline JavaScript syntax passed. Chromium checked Thai and English at 375 px and 1280 px: styles applied, no page errors or horizontal overflow.

## 2026-10-20 — Overseas contact fallback for Lalamove dispatch

- An overseas customer number such as `+61450638379` is valid, but the Lalamove order flow first substitutes AJ's Thai shop number at that end. The reported `phone_required` error could arise when Lalamove rejects that substituted contact; the screenshot alone does not expose the provider's response detail.
- On an explicit Lalamove `phone_required` 4xx refusal, the Bot now makes one safe second attempt with the customer's valid international number. Local missing sender/recipient numbers have distinct error codes, and the staff card explains the fallback and a refusal of both numbers. The route still deduplicates each successful order request.
- Bot Lalamove dispatch tests passed 19/19 and full Bot suite 688/688 after the final local-error distinction; Delivery App backend/frontend TypeScript, web build, flex-ledger 24/24 and Lalamove dispatch 379/379 passed. No live order was submitted during testing.

## 2026-10-20 — Returning profile save CORS fix

- The booking site's returning-customer profile save uses a JSON POST to the Bot. The Bot omitted `/api/customers/returning-profile` from its booking-site CORS middleware, so the browser's OPTIONS preflight returned 200 without `Access-Control-Allow-Origin` and blocked the save before its handler ran. This appeared as a generic interrupted-connection popup while the renter's entries remained in the page.
- Added only that route to the existing booking-site origin allowlist. A local OPTIONS request now returns 204 with AJ's origin and allowed method/header; a tokenless POST returns 401 with the same CORS header, proving the real handler is reached. Bot suite 688/688 passed. No customer profile was written during verification.

## 2026-10-20 — Shop-domain customer trip link

- Added `/trip/?t=<signed-token>&lang=th|en` as a small bilingual entry page on ajgamerental.com. It validates the signed-token shape and forwards the browser to the existing Delivery App trip page; it does not log or submit the token.
- Delivery App now returns that shop-domain URL for the staff panel's Open customer page and Copy link buttons. The underlying signed trip token and customer trip features remain the same. Chromium checked Thai/English forwarding and invalid-token handling; Delivery App backend/frontend TypeScript and Lalamove dispatch 379/379 passed.
## 2026-10-20 — Rental promotion management and handheld week (TH/EN)

- Added Admin promotion list/editor to live index with bilingual names, enabled state, start-date window, rental length, device type or individual model selection, fixed price or percent discount, per-model and per-daily-rate prices, and confirmation before deletion. The first two campaigns are the existing After Work 3 Nights offer and PC Handheld Limited Week (21–25 October 2026 rental starts, exactly 3 rental days): Steam Deck OLED ฿899, ROG Xbox Ally X ฿999, Lenovo Legion GO2 ฿1,199.
- The index calendar, rental totals, cost rows, and booking data now use the same promotion policy fetched from the Bot. The Bot validates and persists Admin changes and publishes them to Delivery App; Delivery App quotes from the mirrored policy and saves the agreed promotion with each new Booking, including bookings confirmed from Console Pending. LINE confirmation cards use the saved promotion and the renter's language. Existing Bookings without a snapshot keep the original After Work rule rather than taking a newly created offer.
- Verification: Bot full test suite; Delivery App TypeScript, promotion quote/snapshot and booking-language tests; index 369/369 tests. Chromium checked the three models' prices and the 24 October return-date calendar badge in Thai and English at 390 px.

## 2026-10-20 — Identity-image shop alert booking details

- The Bot's identity-image submission alert now includes customer phone, requested device, rental start and return dates, rental days, and delivery location. The same Thai message is sent to Discord, Telegram, and email. Both the booking-context upload and signed follow-up/upgrade upload pass their booking data into the shared formatter.
- Focused tests cover booking-page and signed-contract field names. No customer notification or identity record was sent or modified during verification.

## 2026-10-20 — AJ LINE Broadcast workspace

- Added a dedicated `/broadcast/` admin page on the Bot and a link in the booking site's Admin header. The Bot retains its existing LINE channel and Admin authentication. The page builds Flex Bubble/Carousel messages, accepts full Flex JSON, validates with LINE, previews in the browser, and can send an exact test to a configured Admin LINE account.
- Targeting uses linked booking, Console Pending, and VIP LINE IDs with AJ-managed labels; deduplicated recipients can be capped at 1–1,000 per campaign. Campaigns support draft, immediate send, Thailand-time schedule, scheduled cancellation, progress counts, and LINE quota display. Private Site Content keys persist campaigns and fixed send audiences; deterministic LINE retry keys support resuming after a restart.
- LINE followers without an AJ link and LINE Official Account Manager's native audience labels are outside this module. No real customer broadcast was performed while testing.
- Verification: Bot suite 697/697 and booking-site suite 369/369 passed; focused broadcast tests cover targeting, scheduling, retry keys, and transient LINE failure. Chromium checked a two-card Carousel at 390 px and 1280 px without overflow or page errors. The public Site Content route returned 404 for the private label key.

## 2026-10-20 — English booking contact form

- The English Step 2 Connect LINE and Use WhatsApp buttons now share the same full width and height. The phone hint reads “No Thai phone number? Enter your WhatsApp or international number.”
- After the English phone input changes and loses focus, completed non-Thai digit-only numbers gain a leading `+`; Thai local numbers and numbers already starting with `+` stay as entered. The Thai form is unchanged.
- Inline JavaScript syntax passed; booking-site tests passed 369/369. Chromium checked English mobile and desktop layout, English phone normalization during and after input, and the unchanged Thai phone behavior.

## 2026-10-20 — AJ LINE Broadcast to all OA followers

- Added an all-followers target to the existing AJ LINE Broadcast Admin page. It calls the LINE Messaging API broadcast endpoint once with the same validated Flex Bubble or Carousel, without requiring customer LINE User IDs or loading AJ's linked-customer list. A stable LINE retry key makes a restarted send safe to retry.
- For this target the UI disables recipient labels and maximum count, shows the quota, and requires explicit confirmation naming all OA followers. The campaign records API acceptance without inventing a delivered-recipient count. Existing linked-customer/VIP/language/label sends remain available.
- Bot tests passed 699/699, including all-followers send and retry cases. Chromium checked Thai mobile and English desktop target selection, disabled controls and layout. No real customer broadcast was sent during verification.

## 2026-10-21 — Admin rental promotions in the quick quote (TH/EN)

- The `/quote/` rental/delivery calculator now reads the same active promotion policy as the booking page and Admin. After Work remains first; each other eligible campaign appears beneath it in Admin order as its own checkbox. Only one promotion can be selected at a time, and its fixed device/rate price or percentage changes the rental total and copied/LINE quote.
- The PC Handheld Limited Week option appears for Steam Deck OLED, ROG Xbox Ally X and Lenovo Legion GO2 only on 21–25 October 2026 Thailand time, for a three-day rental. New Admin campaigns follow their enabled state, date window, rental length, weekday and device rules. The quote refreshes policy when reopened or focused and states the applicable rental-start dates. The booking page still verifies the chosen rental start date before applying a promotion to an actual order.
- The calculator iframe cache version was bumped. The focused policy test covers all three handheld prices, device/day mismatch, disabled campaign and both date boundaries. Chromium checked Thai mobile and English desktop totals, campaign order, PS5 and seven-day exclusions, and no overflow or page errors.
## 2026-10-21 — AJ LINE Broadcast editor and dispatch balances

- Broadcast: blank Maximum now means every account in the selected linked target. Full images retain their natural ratio in the builder and use LINE `fit` mode on every send. The editor previews LINE chat-list Alt text, preserves cards when bubble count changes, provides per-card deletion, and confirms Save and Send Now with a completion dialog.
- Card headings and descriptions accept line breaks. Every card has an independent Thai/English button label default and optional custom text; English editor labels render in English after switching languages. Bot tests 701/701 and mocked mobile browser checks passed. The browser test sent no real LINE messages.
- Delivery App: the dispatch picker shows each provider's last reported wallet balance and update time under its name whenever opened. Unconfigured providers or missing wallet data show an explicit unavailable status. Lalamove reports balances through webhooks; this is the latest reported value, not a live API balance. Backend/frontend TypeScript and flex-ledger 25/25 passed.

## 2026-10-21 — Broadcast image backgrounds match artwork

- AJ LINE Broadcast now samples colors around each artwork image and assigns the resulting matte to its LINE Flex image and browser preview. Full images remain visible with `fit`; older saved campaigns receive a matte when they are sent. The Admin-only color endpoint limits remote image downloads, and unavailable colors use a muted fallback.
- Bot tests 703/703 and a mocked mobile browser check passed. No LINE broadcast was sent during verification.

## 2026-10-21 — Broadcast remember login and AJ domain

- Added a bilingual 30-day “Remember me” option to the Broadcast login. It uses the Bot's existing signed remembered Admin session, stores the token only when selected, and clears it on sign-out or an expired/invalid response. The username may be remembered; the password is never stored by this page.
- Published the Broadcast editor's static HTML, CSS and JavaScript at `https://ajgamerental.com/broadcast/` and updated the booking Admin link. The AJ domain page calls the Bot's existing Admin API on Render. Keep the copies in `ajconsole/broadcast/` and `aj-line-oa-bot/public/broadcast/` synchronized when editing the Broadcast UI.
- Chromium verified remembered and session-only login storage, reload, sign-out, English label, and API routing from the AJ domain page with mocked responses. The Bot's existing CORS preflight for Admin APIs was checked locally. No real LINE message was sent.

## 2026-10-21 — Restore full-width Broadcast card artwork

- The Broadcast editor and send path now display hero images edge to edge as in the earlier LINE carousel. Existing saved campaigns also use cover mode, and the Bot reads the image's source ratio before sending so portrait art keeps its proportions.
- The browser Preview stretches cards to the same height and aligns their buttons while using each image's source ratio. The Admin page copies on the AJ website and Bot were updated together and their cache versions bumped.
- Bot tests passed 704/704. A mocked mobile browser check confirmed full-width images, equal card heights, aligned button baselines and portrait artwork. No LINE message was sent during testing.

## 2026-10-21 — Preview saved Broadcasts in the campaign list

- Each campaign in “Broadcast campaigns” now displays its LINE chat-list Alt text and a compact, horizontally scrollable preview of every saved Flex Bubble or Carousel card. The list uses the same Flex renderer as the editor, so previously saved and scheduled campaigns show their actual stored message.
- The scroll area is keyboard focusable, has a bilingual card count hint, and keeps its position when the campaign list refreshes. The Bot and AJ website copies of the Broadcast UI were kept in sync, and the asset cache versions were bumped.
- A mocked mobile browser check confirmed four saved cards, horizontal scrolling, chat-list text, English labels and retained scroll position after refresh. No customer message was sent.

## 2026-10-21 — Collapse campaign previews by default

- Each campaign's chat-list text and card preview now sit inside a bilingual expandable section, closed by default so the Broadcast list stays compact. Card images are loaded only after opening the section.
- Open/closed state and horizontal card position survive the list's automatic refresh. A mocked mobile browser check covered the default collapsed state, opening four cards and chat text, English labels, closing, and refresh retention. No LINE message was sent.

## 2026-10-21 — Broadcast campaign insights

- New sends record LINE's request ID for all-follower broadcasts. Completed campaign cards have a bilingual Insight panel with LINE delivery totals, unique message viewers, unique link openers, per-card display counts, and per-URL click totals. LINE supplies aggregate figures only: it does not identify viewers or report an individual's carousel swipes. Individual push campaigns have no LINE message-event insight.
- HTTPS image and button links in new sends route through a campaign-specific Bot redirect before opening their original destination. This lets AJ count each card action separately in its analytics sheet. Older cards without an image action use the first HTTPS footer button as their image destination during sending; their stored draft and visual layout stay the same. AJ click counts are anonymous and best effort.
- Campaigns sent before request IDs and tracked links were added cannot gain historical LINE impression or click data. The panel states this instead of displaying invented zeros. The Broadcast UI copies in both repos are synchronized and static asset versions are bumped.
- Unit tests cover tracked action mapping, recorded request IDs, and separation from website visitor totals. No real LINE messages were sent while implementing or verifying these insights.

## 2026-10-21 — Delivery App Booking/Pending latency and paid Booking repair

- Fixed a verified LINE slip forwarding bug where a second `rental` property overwrote device, dates, location and total before Delivery App could create a Booking. Beam and slip forwards now alert on an unmatched Booking result even when the webhook returned HTTP 200.
- Delivery App retries recent verified ledger payments that still lack a Booking through its existing locked Console Pending confirmation; old, unverified, already booked, ambiguous and stale requests remain protected by the existing checks. The job runs after startup and every five minutes, with a bounded batch and diagnostics. Booking Log no longer fetches twice on initial focus; Console Pending badge skips LINE-name backfill, modal backfill no longer holds its response, and Pending reads no longer layer another retry over the Sheets client. ID Pending loads both platforms in one request and caches brief reads.
- These changes do not identify or rewrite any particular historical customer payment from this workspace. No live payment or customer confirmation was generated during verification.
- Follow-up: verified Beam payments now reach Delivery before slower shop notifications, with a longer forwarding timeout and bounded retries after temporary failures. A web request stores the Beam checkout Link ID alongside its pending row for payment-return checks after a Bot restart. A temporary read-only Beam audit compared the example charge ID with the saved link and rental reference without changing payment state or sending a card; its public diagnostic route was then removed.
- For `AJ-20261021-R0020`, the Bot's saved Beam checkout URL ends in `7sIVhT88Kb`, while the owner read the Beam dashboard charge as Paid for THB 1,000 on Payment Link ID `lzhdcnjcIn`, reference `AJ-20261021-R0020`. The read-only audit confirmed the charge is absent from the saved latest link. The owner has already pressed Confirm and the rental is in Booking. No confirmation endpoint, customer card or live payment was triggered by this investigation.

## 2026-10-21 — Keep earlier Beam checkout links for the same rental

- The Bot now keeps a bounded history of booking-site Beam Link IDs on the rental and Console Pending record. Repeated browser submissions preserve the trusted stored payment choice while retaining earlier link IDs; client-supplied link history is removed from fresh booking contexts. The payment return page checks the latest link and earlier ones until Beam reports a paid link for that rental. A delayed `payment_link.paid` webhook can recognize a link from the stored history even when a newer booking context is cached.
- This protects future cases where a customer pays a previously issued checkout after changing payment method. Historical links that were never stored cannot be discovered retrospectively from the newest checkout URL. The already manually confirmed `AJ-20261021-R0020` was not replayed or sent to the customer.
- Bot syntax checks and 713/713 tests passed. No production customer payment or message was created during verification.

## 2026-10-21 — Delivery payment request with one Beam reservation link

- The Delivery payment modal now offers a signed customer summary link for every payment channel, with a copy-link button and a LINE card. The summary reads Booking amounts afresh and shows the full rental, deposit, discounts, delivery subsidy, pay-now and on-delivery figures in Thai and English. A paid or changed booking invalidates the old link before checkout.
- A reservation can use one Beam checkout offering PromptPay QR, card and E-Wallet at the exact reservation amount, with a signed fee waiver. This one link remains traceable by Delivery's Beam backup poller. The Bot records the actual channel reported by Beam while marking the choice payment as a reservation. Delivery checkout returns to Delivery's result page and is excluded from the Bot booking-site completion path, preventing a second booking confirmation/card when collecting for an existing Booking.

## 2026-10-25 — Delivery queue, pending bank slips, and shop confirmation card

- Delivery keeps the active trip panel mounted during queue refreshes, so an open panel stays open without flashing. The shop LINE confirmation card lists selected games on separate numbered lines, opens the pinned location with a map button, distinguishes its actions by color, and looks up the signed contract's full name for the copy action when rental code and phone match.
- The LINE Bot uses the bank delay returned by SlipOK for a pending slip, suppresses repeat replies for the same image or QR during the active check, and alerts staff for manual review when the bank does not release a result. Staff postback replies now name the completed action. The retry schedule is process-local; staff escalation covers delayed results across a restart.

## 2026-10-25 — Detached Messenger greeting on first contact

- In `aj-detached-omnichannel-bot` commit `a024ac7`, greeting mode now answers the first signed Messenger webhook event directly, including a message started from a Page post. Dialogflow still handles existing intent replies; the webhook and Dialogflow greeting bridge share the Messenger message ID to prevent a duplicate greeting. Page Inbox staff echoes are processed even when Dialogflow handles normal replies, so the bot does not send a late greeting into a staff conversation.
- The bilingual greeting content remains managed at the Detached Bot `/admin` page. Its production `/health` reports `messengerGreetingSource: signed_webhook` after deployment. Typecheck, card validation and 423/423 tests passed, including first-message and duplicate-path cases.
- A real first-message delivery from a fresh Messenger account has not been observed in this session. That final check depends on Meta sending the Page's signed message event to the Detached Bot and accepting its Send API reply; the screenshot alone cannot establish why the earlier message was missed.

## 2026-10-25 — Delivery pickup status and equipment proof card

- Delivery App now uses the actual “กำลังจัดส่งเครื่องให้คุณ” / “Your rental is on the way” status card when the driver collects a delivery. It keeps the bag code and adds any outstanding payment details to that card instead of replacing it with the generic payment card; the paid-in-full case shows no balance prompt.
- The ordered delivery-photo LINE card and signed gallery show the rental ID and the Inventory model name instead of the unit code. The gallery has a Thai/English switch that retains the signed photo batch and lets Close return to the original chat page.
- Backend/frontend typechecks, delivery proof checks, 399/399 Lalamove dispatch checks and 28/28 flex-ledger checks passed. No existing customer card was resent during verification.

## 2026-10-25 — English My Rental foreign deposit refund details

- Delivery App commit `ef1308b` adds separate BSB code, currency and country fields only to the English My Rental refund form when “I have a Thai bank account” is unchecked. The country list fills currency when unambiguous; currency suggests a country only when safe or a primary issuing country is known, and the customer can correct it before saving. Old `Wise (AUD) - BSB code: ...` text is split into the new fields when the form opens.
- The LINE profile-update receipt uses distinct bank/provider, account number, account name, BSB, currency and country labels and includes the saved refund details. Customer profile writes now use `customerRepo` and mirror to PG in dual mode; migration 018 adds PG columns corresponding to Customers AE–AK. Re-import Customers before any PG customer-source switch to populate pre-existing AE–AH values.
- Backend typecheck, 184 My Rental link checks and 28 flex-ledger checks passed. Local Postgres integration test could not run without `DATABASE_URL`. No live customer LINE card or production Sheets save was sent for verification.

## 2026-10-25 — Delivery return closure confirms transfer refund

- Delivery Queue now asks staff to confirm the transfer refund amount in a separate modal after “finish return job”. Admin may correct it before closing; guest can review but cannot edit. The backend checks the expected old total, writes the confirmed amount through `bookingRepo`, and then closes the return task.
- A LINE Flex card to the designated refund reviewer shows customer, device code, latest transfer amount and current customer refund details (bank or Wise, including BSB/currency/country when present). The clipboard action strips all non-digits from the account number. Sending is idempotent and completed jobs have a retry button for delivery failures.
- The Profile test button sends fictional sample data to the designated reviewer. Backend/frontend typecheck, web build, Flex ledger and the card unit check passed. After deployment, the signed-in web app returned “sent to the refund reviewer LINE” from the staff demo endpoint, which checks the LINE profile and validates the Flex before pushing. A real return job was not closed during verification.

## 2026-10-25 — Delivery fare forecast and customer refund-slip card

- Delivery App commit `7dd4f43` adds advance Lalamove fare estimates for unfinished delivery, return, purchase and sale jobs on the selected day. The queue shows a compact expandable total, latest wallet balance with its webhook timestamp, and a minimum top-up only when every pending quote and the wallet are known. Jobs already called are excluded from top-up. The evening LINE brief carries the same figures; estimates can change before dispatch.
- After authenticated staff confirm a return photo is the paid transfer slip and upload it, Delivery sends the customer a Thai or English Flex with the saved transfer-refund amount, inventory device name, large slip image, full-size signed viewer and review buttons. A retry action uses the uploaded file; a durable marker and LINE retry key prevent duplicate cards. An optional later sticker needs a supported LINE package/sticker ID configured by the owner.
- No new Booking Log/Customers/Inventory fields or direct writes. Backend/frontend TypeScript, web build, fare/refund-card tests, daily brief, delivery proof and flex-ledger checks passed. Local LINE validation and a live customer send were unavailable without production credentials; verify once with a real authenticated return-slip upload.

## 2026-10-25 — Updated remaining delivery location prompt

- `docs/RETURN-LOCATION-PRICING-PROMPT.md` now contains only the unimplemented return-location and separate delivery-leg pricing plan, in Thai. It includes old-Booking migration rules, per-leg fare differences, ledger placement, rollback, and TH/EN acceptance checks.
- The delivery equipment-card date and return-photo review tasks were removed from this prompt because their implementation is in Delivery App. This pricing/location plan remains review-only and is not authorized for production.

## 2026-10-26 — Save unpaid order changes before checkout

- Removing an accessory or changing games after step 3 previously left the confirmed snapshot and Bot/Console Pending records at the old selection. Pay then rejected the mismatch. The order page now rechecks availability, keeps the Rental ID, saves the revised selection and amount to both records through the Bot update endpoint, and only then starts the selected payment method. It retries once with a fresh booking context if the Bot restarted. Thai and English use the same path.
- The Bot update checks the context against the stored renter, keeps server-owned identity and payment fields, invalidates the old unpaid Beam link and regenerates the rental order PDF when a signed agreement exists.
- The Delivery staff card uses the verified payment payload for full name, LINE name, accessory names and prices while sheet formulas are still blank. The Google search opens the full name, and the two identity buttons have distinct styles.
- Verified locally: website tests 396/396, Bot tests 755/755, Delivery TypeScript, shop card, flex-ledger 28/28 and automatic booking/payment tests. No live customer payment or LINE push was made during verification.

## 2026-10-31 — Verified slip receipt and Booking Log agreement repair

- Bot `e3a32df`: when a provider verifies a slip for an existing Booking but its amount cannot be allocated to the current balance, LINE receives the Thai/English verified-payment Flex card and staff receive a reconciliation alert. The booking balance is not marked paid automatically.
- Delivery App `26bee51`: Booking Log now offers a manual signed-agreement link after checking the contract number, phone, rental code, dates, duplicate use, and payment totals. It previews the deposit and balance before saving; mismatched or previously corrected money is blocked for review.
- Phase 5 audit: Booking, Inventory, and Customers read from Postgres; payment reconciliation and some LINE lookups still read Sheets. Those tables need migration, mirroring, reconciliation, and production tests before a switch. Production latency has not been measured, so the remaining Sheet reads are a candidate cause, not a confirmed one.

## 2026-10-31 — Available today device filters

- The booking site's compact device rail and full device browser now show a bilingual status badge beside every model name. A green “ว่างวันนี้” / “Available today” filter shows only models with at least one physical unit bookable from today for the three-day minimum. Red “ยังไม่ว่าง · ว่างเร็วสุด DD/MM/YYYY” / “Unavailable until DD/MM/YYYY” badges show the earliest start date found within the next year; unknown or stale availability stays neutral instead of claiming a device is free.
- Both views use the existing availability rows, booking ranges, queue closures, catalog ready dates and active holds. The final booking flow continues to recheck availability. The browse view refreshes stale snapshots when visible, while active hold changes update both views.
- Local inline-script syntax, `git diff --check`, five booking regression tests, and browser checks of both filters and Thai/English badges passed. Live production booking/payment was not exercised.

## 2026-10-31 — Compact availability badges

- On the booking rail and full device browser, the device name now gets its own single line, with the availability badge aligned beneath it at the right edge. Future availability uses short Thai/English labels (“ว่าง DD/MM/YYYY” / “Available DD/MM/YYYY”) so the badge stays on one line at 375px and desktop widths. Exceptionally long model names are clipped with an ellipsis instead of wrapping; the full name remains in the card's accessible text and desktop tooltip.

## 2026-10-31 — Availability badge placement

- Moved the availability badge to the top-right corner of the device image in both the compact booking rail and full device browser. Device names no longer share a row with the badge, keeping the cards shorter. Confirmed available dates remain explicit; when no date can be confirmed within the search horizon, the compact badge says “เช็คคิว” / “Check dates” instead of implying availability from an absent badge.

## 2026-10-31 — Verified slip receipt when Booking cannot confirm allocation

- AJ LINE OA Bot now replies with the bilingual green payment-verification Flex card when SlipOK verifies a booked customer's bank slip but Delivery App settlement lookup or Booking allocation cannot confirm the balance update. The card shows the verified transfer amount and rental code, marks its allocation as pending, and does not claim the remaining balance is zero. Staff still receive the reconciliation alert.
- The normal successful balance path continues to show the fully paid receipt only after the operational Booking reports the balance cleared. Bot syntax check, all 767 tests, and the real local server `/liff/` response passed. The specific historical screenshot's Booking write failure was not identifiable from the image alone.

## 2026-11-04 — Private-link ORENT meeting checklist

- Published the owner-supplied AJ × ORENT meeting checklist as a standalone page on `ajgamerental.com`, outside site navigation. The public repository contains only AES-GCM ciphertext and a loader; the decryption key exists solely in the owner's full link (URL fragment), not in Git. The loader also blocks opening without the full link and requests search engines not to index it.
- The original checklist remains otherwise unchanged. Its auto-save is browser-local, so the owner should use its JSON backup when moving between devices. No server-side sync or account login was added.
- Verified locally that the full link opens the checklist, its controls initialize, edits survive reload, and the page without the key does not expose the checklist.

## 21 November 2026 — Delivery balance checkout without an expiry

- Delivery App `d3550e0` routes Thai and English delivery-card buttons and tracking-page payments through a signed app URL. Checkout uses the current balance for the delivery and a Beam link with no timestamp limit for PromptPay, card and e-wallet. On opening an older app URL, the app checks any existing Beam link and replaces a timed checkout after confirming its status. Older cards that link directly to Beam need a fresh card or the tracking-page button if the original link expired.
- LINE OA Bot `657b1e3` requests Beam's no-expiry setting for signed delivery-balance requests. Bot `a604929` reads the purpose from the Beam order when a late charge arrives after the Bot lost its in-memory context. Reservation and extension checkout deadlines follow their existing rules. No booking-site or Android client changes.
- TypeScript and the Beam, dispatch, delivery-card, balance, payment, and extension-hold tests passed. The delivery checkout tests cover both languages, paying after handoff, combined bookings, old timed links, already-paid links and invalid signatures.

## 23 November 2026 — Live dates in detached bot greetings

- Main LINE OA Bot `2137e22` exposes four earliest bookable start dates from the Delivery App source of the website calendar. It checks the three-day minimum through return day, checkout holds, the same-day cutoff and queue closures.
- Detached bot `044d224` converts those dates to Buddhist Era and Gregorian dates, adds an editable highlighted LINE card and puts the same text before the Messenger buttons via Dialogflow. The greeting editor can hide the section. Recognised handwritten four-model blocks are separated from the original greeting. An unavailable feed displays the website prompt.

## 23 November 2026 — Verified payment receipts

- The payment-return page displays Beam's confirmed amount and the channel used on the successful charge, even when Beam omitted those fields from its return URL. It checks the link against the rental reference. The read-only check does not confirm or charge a rental. The existing unified booking confirmation still runs where it did before.
- Delivery App My Rentals has bilingual reservation, balance and full-payment receipts derived from confirmed payment history, plus the PS5 placement guide. The dispatch payment notification and current trip link follow the latest payment channel.
- Verified the customer's example against Beam: ฿1,000 via QR PromptPay. The read-only payment check does not send messages or make booking changes.

## 24 November 2026 — Greeting calendar refresh

- The LINE and Messenger greeting used the website fallback for every model when the detached bot could not get the authoritative dates within its 2.5-second reply budget. The live source returned dates for all four models when checked. Render CLI access had expired, so the historical request's error could not be confirmed.
- Detached bot 92c5ec5 now refreshes the verified queue on startup and every 20 seconds, shares the in-flight refresh, and keeps verified dates for a maximum of 45 seconds. An unsuccessful or incomplete fetch leaves the last verified dates alone until they age out. Health reports the last verified refresh. Tests cover slow and incomplete responses.

## 24 November 2026 — LINE connection draft

- Both booking-page LINE buttons start the verification session and save its private draft in one request. The website can still use the older two-request API during deployment, retries a transient failure once, and reports rate and size limits separately. A local storage write failure can no longer stop the initial server save.
- The production server accepted the combined draft request with the booking origin. The screenshot establishes a failure before LINE opened; the original request's specific failure is unknown.

## 24 November 2026 — WhatsApp booking consent

- In English checkout, **Use WhatsApp** prepares a message with a greeting, rental ID, booking-specific permission and an explicit reminder to return to the website, finish the booking and pay the reservation fee. The post-payment chat message uses the same paragraph spacing and icons. The customer must tap Send in WhatsApp for the shop to receive their permission.
- Delivery App tracks the WhatsApp consent and badge work in `SHARED-WORKSPACE.md` under “WhatsApp booking updates”. Review both files before continuing this integration. Update both handover files for each WhatsApp change, including verification, live status and any pending activation steps.
- Delivery App `70cc240` adds verified-consent badges to Booking Log and the delivery/return queue, and a copyable consent link for existing rentals after inbound activation. The production callback is deployed and returned HTTP 503 with configuration absent. Gupshup accepted all 22 revised English Utility templates with spaced paragraphs, icons and a dynamic details button for Meta review. Automatic WhatsApp notifications still need authenticated webhooks, approved templates and event routing.
- The owner set the inbound secret in Render. Delivery App `e61fdfb` handles Gupshup's URL verification with an empty HTTP 200 response for connectivity probes. Inbound consent still requires the configured bearer secret. Check Delivery App's `SHARED-WORKSPACE.md` for the live registration result and the remaining sender activation steps.
- Gupshup accepted and enabled the AJ Delivery V2 callback after Delivery App `d39cd7d` handled generic connection probes and the existing Authorization header received its Bearer prefix. Live customer consent and outbound template delivery still need an end-to-end test.
- Booking Log now has a copyable English WhatsApp summary linked to the customer's existing My Rentals page. Existing renters can opt in from their own booking without starting website checkout. See Delivery App's shared handover for the 22-template audit and the remaining activation steps.

## 24 November 2026 — Homepage carousel and English WhatsApp greeting

- Admin → Home includes a homepage carousel, off by default. Upload 2:1 JPG, PNG or WebP, with 1600 × 800 px recommended. Each file is normalized to that size and stored separately through the existing Gist sync. The website config stores slide order, captions and a 3–60 second interval, default 5 seconds. Save banners publishes settings. No application-level slide count limit.
- The carousel replaces the visual homepage headline when a slide loads. It keeps the page heading accessible, holds the image at 2:1 without cropping, and includes previous/next and pause controls.
- Delivery App implements the English WhatsApp greeting from the exact same availability endpoint as LINE, at `https://app.ajgamerental.com/api/whatsapp/greeting-preview`. The preview is usable independently of the Gupshup key and template approvals. See Delivery App's shared notes for automatic greeting setup and the outbound template status.

## 25 November 2026 — Carousel previews and per-banner links

- The live carousel was enabled with four uploaded PNG banners. Safari's canvas had returned PNG despite the WebP request, and the old decoder rejected PNG. The carousel and admin previews now read PNG, JPEG and WebP, including the four existing files. New uploads fall back to JPEG when the browser cannot encode WebP.
- The admin's generic input draft cache had restored old captions into their previous positions after a move. The carousel editor now owns its draft. Move up and down keep the image, Thai and English descriptions, and optional destination together. Admin shows a thumbnail per image and a persistent publishing status.
- Each banner can link to its own URL or site path. Blank URLs leave that image unlinked. Browser checks with the existing PNG files and simulated Gist writes verified both move directions, validation, save-on and actual navigation to the booking path. A 375px Thai viewport kept the ratio and showed four editable rows.

## 25 November 2026 — Banner dots, touch gestures and bilingual artwork

- Homepage banners use one tappable dot per slide under the artwork. Swipe left for the next slide and right for the previous one. A horizontal swipe suppresses link activation. A regular tap still follows the slide's destination. Auto-advance respects the configured interval and the visitor's reduced-motion preference.
- Admin → Home supports a Thai image and an English image for each banner, with a preview and upload field for each. Existing banners default to sharing the same image across both languages. Turn sharing off and upload an English image before publishing a split banner. Turning sharing on keeps the uploaded English artwork available for later use. Captions, destination and both images follow the slide when reordered.
- Browser regression checks used a 375px simulated touch device and a 1440px desktop viewport with both languages. Admin upload and publish checks used simulated Gist writes so they did not edit the live banner settings.

## 25 November 2026 — Compact homepage dots and collapsible banner editor

- The dot row keeps its touch targets below the artwork. The measured image-to-booking gap fell from 58px to 30px for an enabled carousel.
- Admin → Home starts with collapsed banner rows showing a thumbnail and localized caption. Opening a row reveals the full editor. Collapsing keeps the draft, moving a banner carries its open row with it, and validation opens the affected row and focuses its field. Reopening Admin starts with all rows collapsed.
- Browser checks covered Thai on a 375px touch viewport and English at 1440px, including dot selection and banner editing, validation, upload, reorder and save with simulated Gist writes.

## 30 November 2026 — Payment receipt before the booking welcome

- Delivery App `c2a87b7` and LINE Bot `899fe42` gate the booking welcome, separate start-date reminder and thank-you sticker on both the customer's paid chat and the accepted payment receipt for the same rental and recipient. Migration 039 keeps the events across restarts. On LINE the Bot reports the receipt after a successful reply or push. WhatsApp uses its own chat and consent. When needed it sends the verified payment receipt first, then the booking card with its localized My rental button and image, reminder and a native WebP sticker in the open chat window.
- Delivery App shares an adaptive Essentials route estimate per driver and stop. Refresh is 5 minutes/350 m when more than 10 minutes away, 2 minutes/200 m when 5–10 minutes away and 90 seconds/150 m within 5 minutes. The app reserves calls from 225/day for nearby arrivals. Its 275/day and 8,500/month limits and Cloud's 290/day cap still govern the calls.
- Verified ordering in both directions and languages against disposable Postgres and simulated LINE/Gupshup responses. Real customers were not used to test or replay historic messages.

- Delivery App `478dea2` improves the Thai and English booking confirmation on LINE and WhatsApp. The greeting and customer name have their own line, with more space between the introductory paragraphs and the ten rental actions. Integration checks exercise both localized card payloads using mock providers.

## 2026-12-01 — Routes quota, return ETA, and identity terms (DA 8d100ef and af596e8, Bot a3074af)

- Delivery Queue shows today's Google Routes usage in its header (refreshes every 15 seconds while focused). Tap for the daily, weekly and monthly totals and warnings. The global auto-dispatch switch is inside the gear popup. The weekly figure is a planning threshold.
- Return trips default to no repeated Google rerouting. The map and ETA can still use the carrier's GPS. Staff can enable rerouting per active return, with 10/3/2-minute intervals by proximity. The same existing daily and monthly cap governs both trip directions.
- Identity verification links now use `app.ajgamerental.com`. Rental terms open in a bilingual dialog in the same form. The fixed upstream remains the Bot, which verifies the original signed token and handles submissions. The booking website accepts the branded and legacy origins and only processes verification completion from the open iframe. The public relay runs before the native app version gate so an ordinary browser can use it.

## 2026-12-01 — Calendar highlights, payment card edits and banner size

- Stock calendar in Delivery App highlights the hovered date cell and the date column in the per-unit grid. Booking details open the existing authenticated My rental link for that booking.
- LINE pre-payment summaries in Thai and English add links to the existing equipment and games, customer details and rental-period editors. The website loads the signed unpaid rental before opening the selected editor. These links do not start checkout.
- The homepage carousel is centered and capped at the smaller of 880 px and 92% of viewport height in width from 768 px up. Slides retain 2:1 and mobile is unchanged.

## 2026-12-01 — Quota window labels, sticky weekdays and starting-day card actions

- Delivery App labels the start and next rollover for each Google Routes period in Bangkok time. Daily and monthly resets can coincide on the first of the month because the counter uses Pacific dates. The Stock monthly calendar pins weekday headings while scrolling through its grid.
- The start-day unpaid LINE reminder now includes the same three editing buttons as the pre-payment summary in both languages.
- From 900 px, the homepage puts the banner alongside the four primary actions, keeping the full 2:1 image visible. Narrower screens use a full-width banner above the actions.

## 2026-12-01 — Align the homepage hero and update Wise payment requests

- Homepage action buttons share the banner's top and bottom edges on desktop. The four descriptions fit on one line in Thai and English. The image is still 2:1.
- Delivery App's Wise payment requests use the same verified shop QR and Wise Tag as rental extensions, with the Tag copy button in LINE and on the signed payment page. The signed page still checks the booking balance before showing payment instructions.

## 2026-12-01 — Delivery driver's approach to the shop

- Before a delivery pickup, Delivery App requests a first Google route for the driver and then updates the staff marker, estimated distance and ETA from GPS. Once fresh GPS indicates roughly five minutes to the shop, the poller resumes shared route requests at most once per minute with 150 m of movement and sends the shop one preparation alert per driver.
- After pickup, the customer route keeps the previous 5-minute, 2-minute and 60-second cadence. Return trips keep their previous opt-in rule.

## 2026-12-01 — Longer delivery routes and Beam reservation validation

- Only the stop after pickup heading to the customer uses the new 25/20/15/8/2/1-minute Google Routes cadence. The map falls back to the latest GPS estimate between road samples. Shop pickup and returns keep their prior rules.
- Delivery App labels the combined Beam choice as a reservation and explains that it requires a remaining amount due on delivery before staff send or copy the link.

## 2026-12-01 — Full-balance PromptPay from Delivery App

- Booking and Console Pending payment requests offer QR PromptPay (full balance). The Thai/English card and copied link lead to a signed payment summary that checks the balance before opening Beam with QR PromptPay as the only payment option. Thai bank transfer and the combined Beam reservation option retain their existing behavior.

## 2026-12-02 — Shared accessory stock

- Thai and English booking pages check the selected dates against Delivery App stock. PS5 and PS5 Pro share four extra controllers. Nintendo Switch 1 and 2 share four Joy-Con pairs and one each of Ring Fit Adventure and Taiko Drum. Viture models that offer Mobile Dock share one dock.
- The Bot holds the selected accessories during website checkout. Delivery App checks stock again on Booking changes and releases returned items when staff complete the return. Deploy Delivery App and its migration before the Bot and live booking page.

## 2026-12-02 — Game installation updates

- Delivery App can notify a renter of games that did not fit. The Thai/English My rental page offers an equal-count swap or acknowledgement when allowed. Delivery-day swaps require accepting a three-hour delay before the shared delivery task changes.
- The Bot sends the bilingual email with the My rental link and relays the LINE acknowledgement button. The WhatsApp template drafts are tracked in Delivery App docs. The booking website requires no UI change for this flow.

## 2026-12-02 — Fixed staff extension totals

- Delivery App staff can set the final payable amount for a rental extension, even when the automatic quote is zero. LINE, copied details, the signed customer page and settlement use that saved total without a second discount or payment surcharge.
- The Bot accepts the exact total only on a signed staff extension checkout. Deploy the Bot first. The booking website itself needs no feature changes.

## 2026-12-02 — LINE card readability

- The Bot leaves extra space before the game list in the Thai and English pending-payment card. The Delivery App’s game-installation notice greets the customer by the name on the booking and uses a warmer storage explanation in both languages.

## 2026-12-03 — Homepage first render and game installation notices

- The live homepage renders its carousel layout immediately, with a local first banner per language while GitHub Gist settings and remote artwork load.
- Delivery staff can resend an existing game installation notice or send a revised list. The Booking queue shows previously submitted notices. The Bot sends a matching email heading in Thai or English for revisions. Deploy the Bot before Delivery.

## 2026-12-03 — Paid rental chat acknowledgement

- In LINE and WhatsApp, private text messages and stickers can open the chat without the payment shortcut. The booking-complete message waits until the verified payment receipt has been accepted on the same channel. Delivery App migration 045 tracks chat activity separately. Deploy Delivery App before the LINE Bot.

## 2026-12-03 — Calendar queue retry

- If the calendar has no recent queue data, its sticky footer shows a retry action in Thai or English. It checks the selected console again in place and restores the normal confirmation button when queue data returns.

## 2026-12-12 — PS5 Pro bundle and shared equipment queue

- The booking page and Quick Quote offer PS VR2, PS Portal and Logitech G29 for PS5 Pro. Add ฿100 per day or ฿500 per week, plus ฿2,000 to the ordinary deposit. The add-on tariff uses weeks and days alongside the console's existing monthly tier. FlexStrike stays unavailable in both languages regardless of its old ready date.
- Delivery migration 066 persists the physical units held by checkout. Booking, Console Pending, date changes, extensions and the public calendar share that queue. The Bot requires the matching lease before opening payment. Deploy Delivery first, then the Bot and the website.

### 2026-12-12 — Correct PS5 Pro Bundle tariff

- Standard PS5 Pro bundles with PS VR2, PS Portal or Logitech G29 use ฿650/day, ฿4,000/week and ฿5,000 deposit across the booking site, quick quote, Bot/LIFF and Delivery. The 30-day tier is ฿12,800 under the existing console-plus-equipment rule. Corporate quotes use the company base tariff plus the revised bundle supplement.

## 2026-12-14 — Shop alerts for staff-requested identity proof

- The Bot sends a bilingual shop alert to LINE, Discord, Telegram and email after Delivery App accepts photos and signature for review. The alert identifies the rental and directs staff to review it in Delivery App. It omits identity-photo links.

## 2026-12-26 — The home page's code in files, and the shop's own copy of the catalogue

- `index.html` keeps the page and its styles; its code is in `assets/home/core.js`, and the Admin window's in `assets/home/admin.js`, loaded when Admin is opened. Rules: AGENTS.md, "The home page's code".
- `scripts/mirror-catalog.mjs` runs every hour on GitHub (`.github/workflows/catalog.yml`) and copies the Gist's catalogue and its pictures to `assets/catalog/`. A first visit draws from it, the Gist still has the last word, and it stands in when the Gist cannot be reached.
- Google Fonts no longer hold back the first paint. The four old demo addresses lead to the home page.
- 25/12: the calendar shows similar free devices at once, and "tell me when it is free" (492aa2a, 8f4708f).
- Open: Render has no cache rule for `assets/catalog/*`; pictures there are re-checked on every visit.

## 2026-12-29 — A note for each trip once the shop moves a place

- When the shop moves the delivery or return place of a request, the Bot keeps the return's own note as `returnInstructions` and sends it to the payment page as `returnPlace.note`. The page then labels the renter's note "Delivery note" and shows the pickup note under it. Details: the Delivery App's CHANGELOG.

## 2026-12-30 — Saved places are shared by every staff phone

- `dispatch-place/` shows up to 200 saved places. It does not say the list is shared: phones on an older app build still send their own. The list itself, the shop place for every trip, the installed-games ticks and the remembered game accounts live in the Delivery App: see its CHANGELOG (30/12/2026).
