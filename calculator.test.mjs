import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate} from './calculator.mjs';
test('two-screen example',()=>{const r=estimate({mbps:8,screens:2,hours:3,days:30,margin:25});assert.equal(r.bandwidth,20);assert.ok(Math.abs(r.dailyGB-21.6)<1e-9);assert.ok(Math.abs(r.monthlyGB-648)<1e-9)});
test('reserve affects only bandwidth',()=>{const a=estimate({mbps:5,screens:1,hours:2,days:30,margin:0});const b=estimate({mbps:5,screens:1,hours:2,days:30,margin:50});assert.equal(b.bandwidth,7.5);assert.equal(a.monthlyGB,b.monthlyGB)});
test('zero hours',()=>assert.equal(estimate({mbps:5,screens:1,hours:0,days:30}).monthlyGB,0));
test('invalid input',()=>assert.throws(()=>estimate({mbps:5,screens:1.5,hours:2,days:30}),RangeError));
