/**
 * Verifies src/data/tariff.ts expected values + BTEC combo arithmetic.
 * Run: node --experimental-strip-types scripts/verify-tariff.mjs
 */
import assert from "node:assert/strict";
import {
  AS_LEVEL,
  IB_HL,
  IB_SL,
  SCOTTISH_HIGHER,
  SCOTTISH_ADVANCED_HIGHER,
  BTEC_UNIT,
  BTEC_EXTENDED,
  BTEC_DIPLOMA,
  BTEC_SUBSIDIARY,
  BTEC_CERTIFICATE,
  BTEC_FOUNDATION_DIPLOMA,
  BTEC_90CREDIT,
  ACCESS_TO_HE,
  A_LEVEL,
  EPQ,
  btecComboPoints,
  BTEC_EXTENDED_COMBOS,
  BTEC_DIPLOMA_COMBOS,
} from "../src/data/tariff.ts";

const expect = (table, grade, pts, label) => {
  assert.equal(table[grade], pts, `${label}: ${grade} should be ${pts}, got ${table[grade]}`);
};

// User expected + UCAS official
expect(AS_LEVEL, "A", 20, "AS");
expect(AS_LEVEL, "B", 16, "AS");
expect(AS_LEVEL, "C", 12, "AS");
expect(AS_LEVEL, "D", 10, "AS");
expect(AS_LEVEL, "E", 6, "AS");
assert.equal(AS_LEVEL["A*"], undefined, "AS must not have A*");

expect(IB_HL, "7", 56, "IB HL");
expect(IB_HL, "6", 48, "IB HL");
expect(IB_HL, "5", 32, "IB HL");
expect(IB_HL, "4", 24, "IB HL");
expect(IB_HL, "3", 12, "IB HL");

expect(IB_SL, "7", 28, "IB SL");
expect(IB_SL, "6", 24, "IB SL");
expect(IB_SL, "5", 16, "IB SL");
expect(IB_SL, "4", 12, "IB SL");
expect(IB_SL, "3", 6, "IB SL");

expect(SCOTTISH_HIGHER, "A", 33, "Higher");
expect(SCOTTISH_HIGHER, "B", 27, "Higher");
expect(SCOTTISH_HIGHER, "C", 21, "Higher");
expect(SCOTTISH_HIGHER, "D", 15, "Higher");

expect(SCOTTISH_ADVANCED_HIGHER, "A", 56, "Adv Higher");
expect(SCOTTISH_ADVANCED_HIGHER, "B", 48, "Adv Higher");
expect(SCOTTISH_ADVANCED_HIGHER, "C", 40, "Adv Higher");
expect(SCOTTISH_ADVANCED_HIGHER, "D", 32, "Adv Higher");

expect(BTEC_UNIT, "D*", 56, "BTEC unit");
expect(BTEC_UNIT, "D", 48, "BTEC unit");
expect(BTEC_UNIT, "M", 32, "BTEC unit");
expect(BTEC_UNIT, "P", 16, "BTEC unit");

expect(BTEC_SUBSIDIARY, "M", 32, "Subsidiary");
expect(BTEC_SUBSIDIARY, "P", 16, "Subsidiary");

expect(BTEC_EXTENDED, "DDD", 144, "Extended");
expect(BTEC_EXTENDED, "DDM", 128, "Extended");
expect(BTEC_EXTENDED, "DMM", 112, "Extended");
expect(BTEC_EXTENDED, "MMM", 96, "Extended");
expect(BTEC_EXTENDED, "MMP", 80, "Extended");
expect(BTEC_EXTENDED, "MPP", 64, "Extended");
expect(BTEC_EXTENDED, "PPP", 48, "Extended");

expect(BTEC_DIPLOMA, "DM", 80, "Diploma");
expect(BTEC_DIPLOMA, "MM", 64, "Diploma");
expect(BTEC_DIPLOMA, "MP", 48, "Diploma");
expect(BTEC_DIPLOMA, "PP", 32, "Diploma");

expect(BTEC_CERTIFICATE, "D*", 28, "Certificate");
expect(BTEC_CERTIFICATE, "M", 16, "Certificate");
expect(BTEC_CERTIFICATE, "P", 8, "Certificate");

expect(BTEC_FOUNDATION_DIPLOMA, "M", 48, "Foundation");
expect(BTEC_FOUNDATION_DIPLOMA, "P", 24, "Foundation");

expect(BTEC_90CREDIT, "D*D*", 84, "90-credit");
expect(ACCESS_TO_HE, "30D15M", 128, "Access");
expect(ACCESS_TO_HE, "45M", 96, "Access");
expect(ACCESS_TO_HE, "45P", 48, "Access");

expect(A_LEVEL, "A*", 56, "A-Level");
expect(EPQ, "A*", 28, "EPQ");

for (const c of BTEC_EXTENDED_COMBOS) {
  assert.equal(
    BTEC_EXTENDED[c],
    btecComboPoints(c),
    `Extended ${c} must equal unit sum`
  );
}
for (const c of BTEC_DIPLOMA_COMBOS) {
  assert.equal(
    BTEC_DIPLOMA[c],
    btecComboPoints(c),
    `Diploma ${c} must equal unit sum`
  );
}

console.log("All tariff verification checks passed.");
