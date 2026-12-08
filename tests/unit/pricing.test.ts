import assert from "node:assert/strict";
import test from "node:test";
import { annualPrice,plans,recommendedPlan } from "../../src/config/pricing";
import { leadSchema,selectedPlan } from "../../src/lib/validation";

test("exactly four packages and expected annual charges",()=>{
  assert.deepEqual(plans.map(({id})=>id),["starter","growth","professional","enterprise"]);
  assert.deepEqual(plans.flatMap(({monthly})=>monthly === null ? [] : [annualPrice(monthly)]),[28704,57504,95904]);
  assert.equal(recommendedPlan,"growth");
});
test("plan prefill rejects unexpected values",()=>{
  assert.equal(selectedPlan("growth"),"growth");
  assert.equal(selectedPlan(["starter"]),"");
  assert.equal(selectedPlan("unknown"),"");
});
const lead={kind:"demo",name:"Sample Person",institute:"Sample Institute",email:"sample@example.test",phone:"+94 77 000 0000",location:"Colombo",students:"under-100",plan:"growth",message:"",privacy:true,website:""};
test("lead validation enforces contact consent and phone format",()=>{
  assert.equal(leadSchema.safeParse(lead).success,true);
  assert.equal(leadSchema.safeParse({...lead,privacy:false}).success,false);
  assert.equal(leadSchema.safeParse({...lead,phone:"123"}).success,false);
  assert.equal(leadSchema.safeParse({...lead,kind:"contact"}).success,false);
});