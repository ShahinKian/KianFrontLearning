import {test} from "node:test";
import assert from "node:assert/strict";
import {creditPercent,updateKind} from "../lib/learning-progress.ts";
import {watermark,qualitySample,audienceAccess} from "../lib/playback-protection.ts";

test("resume, seeking and paused playback do not masquerade as watched time",()=>{
  assert.equal(updateKind(120,121,1,true),"progress");
  assert.equal(updateKind(120,0,1,true),"seek");
  assert.equal(updateKind(120,180,1,true),"seek");
  assert.equal(updateKind(120,121,1,false),"seek");
});
test("credit is bounded and invalid values fail closed",()=>{
  assert.equal(creditPercent(60,120),50);
  assert.equal(creditPercent(200,120),100);
  for(const invalid of [-1,NaN,Infinity,"60",null]) assert.equal(creditPercent(invalid,120),0);
  assert.equal(creditPercent(60,0),0);
});
test("watermark policy rejects malformed or invisible overlays",()=>{
  const policy={mode:"PlayerOverlay",code:"A".repeat(32),opacityPercent:25,moveIntervalSeconds:10,positions:["TopLeft"]};
  assert.equal(watermark(policy)?.code,policy.code);
  for(const invalid of [{opacityPercent:0},{moveIntervalSeconds:0},{positions:["Center"]},{code:"invalid"},{mode:"Other"}]) assert.throws(()=>watermark({...policy,...invalid}));
  assert.equal(watermark(null),null);
});
test("access status must agree with entitlement",()=>{
  const access={state:"Granted",entitled:true,startsUtc:null,endsUtc:null};
  assert.equal(audienceAccess(access).entitled,true);
  assert.throws(()=>audienceAccess({...access,state:"Locked"}));
  assert.throws(()=>audienceAccess({...access,endsUtc:"invalid"}));
});
test("quality samples reject invalid IDs and unbounded durations",()=>{
  const sample={eventId:"12345678-1234-1234-1234-123456789abc",kind:"Startup",durationMilliseconds:100};
  assert.equal(qualitySample(sample),true);
  assert.equal(qualitySample({...sample,durationMilliseconds:120001}),false);
  assert.equal(qualitySample({...sample,eventId:"00000000-0000-0000-0000-000000000000"}),false);
  assert.equal(qualitySample({...sample,kind:"Error",errorCode:"Unknown"}),false);
});
