import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { homeSource } from './helpers/home-source.mjs';

const page = homeSource();
const section = page.slice(page.indexOf('  const LINE_DRAFT_CALC_FIELDS = '), page.indexOf('  function launchLineConnection('));
const start = page.slice(page.indexOf("  async function ensureLineConnectHandoff("), page.indexOf("  async function pollLineConnectHandoff()"));
const profileFields = vm.runInNewContext(page.match(/const DEMO_PROFILE_FIELDS = (\[[^\n]+\]);/)[1]);

for (const language of ['th', 'en']) {
  test(`the ${language} booking draft restores every entered field in separate browser storage`, async () => {
    const originalCalc = {
      step:2,type:'console',consoleId:'switch-1',start:'2026-11-25',end:'2026-11-28',datesTouched:true,
      bundleId:'family',extras:['controller','wheel'],boardgames:['catan'],games:[{id:'game-1',name:'Game'}],later:false,
      ret:true,retVerified:true,retVerificationMethod:'manual',retVerificationToken:'signed-returning-token',
      reviewGoogle:true,reviewFacebook:true,noContract:true,rentalTermsAccepted:true,rentalTermsVersion:'v1',
    };
    const originalProfile = {
      fullName:'Test Customer',phone:'0812345678',email:'customer@example.com',maps:'https://maps.google.com/?q=1',
      deliveryInstructions:'Gate 2',deliveryNotes:[{location:'Gate 2',note:'Call first'}],
      refundBankId:'bank-a',refundAccountName:'Test Customer',refundDeferred:true,termsAccepted:true,identitySkipped:true,
    };
    const saved = new Map();
    let serverDraft;
    const context = {
      waitLineIntent:() => null, keepWaitLineIntent() {}, state:{lang:language,calc:{...originalCalc}}, demoProfile:{...originalProfile},
      demoAgreement:{account:'1234567890',wise:{payout:'bank',wiseEmail:'wise@example.com',wiseAccountNumber:'987654321'},
        qr:{ref:`q42.${'A'.repeat(32)}`,promptpayId:'0812345678',promptpayLabel:'081-234-5678',preview:'data:image/jpeg;base64,AAAA'}},
      demoReturningBankName:'Bank A',demoReturningBaseline:'verified-customer',demoContactFromLine:true,
      DEMO_PROFILE_FIELDS:profileFields, URL, CONFIG:{contractWebUrl:'https://bot.example.com'},
      sessionStorage:{setItem:(key,value)=>saved.set(key,value),getItem:key=>saved.get(key)||null,removeItem:key=>saved.delete(key)},
      saveLocal(){}, saveDemoProfile(){},
      specialRate:{token:'SPECIALtoken123456', fromStorage:false}, SPECIAL_TOKEN_PATTERN:/^[A-Za-z0-9_-]{10,80}$/,
      rememberSpecialToken(){}, loadSpecialRate:async()=>{ context.specialLoaded = true; },
      bookingFetch:async (url, options) => {
        if(options.method === 'POST') {
          assert.match(String(url), /line-connection\/start$/);
          serverDraft=JSON.parse(options.body).draft;
          return {ok:true,status:201,json:async()=>({ok:true,id:'i'.repeat(43),pollKey:'p'.repeat(43),expiresAt:Date.now()+600000,draftSaved:true})};
        }
        assert.notEqual(options.method, 'PUT', 'atomic save needs one request');
        assert.match(String(url),/\/draft$/);
        assert.equal(options.headers['X-Line-Resume-Key'],'r'.repeat(43));
        return {ok:true,json:async()=>({ok:true,draft:serverDraft})};
      },
    };
    vm.runInNewContext(`${section}\n${start}\nthis.api={ensureLineConnectHandoff,restoreLineBookingDraft,lineBookingDraft,setReturn:resume=>lineDraftReturn=resume};`,context);
    await context.api.ensureLineConnectHandoff(context.api.lineBookingDraft());
    assert.equal(serverDraft.calc.bundleId,'family');
    assert.equal(serverDraft.calc.reviewFacebook,true);
    assert.equal(serverDraft.profile.deliveryInstructions,'Gate 2');
    assert.equal(serverDraft.refund.account,'1234567890');
    // The PromptPay QR goes as its reference and number, never the picture (19/12/2026).
    assert.deepEqual(serverDraft.refund.qr,{ref:`q42.${'A'.repeat(32)}`,promptpayId:'0812345678',promptpayLabel:'081-234-5678'});
    assert.equal(JSON.stringify(serverDraft).includes('data:image'),false);
    assert.equal(JSON.stringify(serverDraft).includes('identityNumber'),false);
    // The special rate goes with the draft to the new tab (21/11/2026).
    assert.equal(serverDraft.specialToken,'SPECIALtoken123456');
    context.specialRate.token='';
    context.state.calc={step:1};context.demoProfile={};context.demoAgreement.account='';context.demoAgreement.wise={payout:'bank',wiseEmail:'',wiseAccountNumber:''};context.demoAgreement.qr={ref:'',promptpayId:'',promptpayLabel:'',preview:''};
    context.api.setReturn({id:'i'.repeat(43),key:'r'.repeat(43)});
    assert.equal(await context.api.restoreLineBookingDraft(),true);
    assert.equal(context.specialRate.token,'SPECIALtoken123456');
    assert.equal(context.specialLoaded,true);
    for(const key of ['consoleId','start','end','bundleId','extras','boardgames','games','retVerified','retVerificationToken','reviewGoogle','reviewFacebook','noContract','rentalTermsAccepted'])
      assert.deepEqual(JSON.parse(JSON.stringify(context.state.calc[key])),originalCalc[key],key);
    for(const key of ['fullName','phone','email','maps','deliveryInstructions','deliveryNotes','refundBankId','refundAccountName','refundDeferred','termsAccepted','identitySkipped'])
      assert.deepEqual(JSON.parse(JSON.stringify(context.demoProfile[key])),originalProfile[key],key);
    assert.equal(context.demoAgreement.account,'1234567890');
    assert.equal(context.demoAgreement.wise.wiseEmail,'wise@example.com');
    assert.equal(context.demoAgreement.qr.ref,`q42.${'A'.repeat(32)}`);
    assert.equal(context.demoAgreement.qr.promptpayLabel,'081-234-5678');
    assert.equal(saved.size,0);
  });
}
