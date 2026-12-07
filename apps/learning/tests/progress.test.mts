import test from "node:test";import assert from "node:assert/strict";import {creditPercent,updateKind} from "../lib/learning-progress.ts";
test("credit bounded",()=>{assert.equal(creditPercent(60,120),50);assert.equal(creditPercent(200,120),100);assert.equal(creditPercent(-1,120),0);assert.equal(creditPercent(NaN,120),0);assert.equal(creditPercent(60,0),0)});
test("seek is not continuous progress",()=>{assert.equal(updateKind(0,60,1,true),"seek");assert.equal(updateKind(10,15,5,true),"progress");assert.equal(updateKind(10,11,5,false),"seek");assert.equal(updateKind(10,2,5,true),"seek")});
