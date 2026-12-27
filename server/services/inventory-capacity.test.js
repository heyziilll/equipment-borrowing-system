const assert = require("node:assert/strict");
const test = require("node:test");
const { hasCapacityForInterval } = require("./inventory-capacity");

const at = (hour) => new Date(Date.UTC(2026, 11, 27, hour));

test("allows checkout when existing reservations do not overlap each other", () => {
    const intervals = [
        { startsAt: at(9), endsAt: at(10) },
        { startsAt: at(10), endsAt: at(12) }
    ];

    assert.equal(hasCapacityForInterval(2, intervals, at(9), at(12)), true);
});

test("rejects checkout when the peak overlapping demand fills all units", () => {
    const intervals = [
        { startsAt: at(9), endsAt: at(11) },
        { startsAt: at(10), endsAt: at(12) }
    ];

    assert.equal(hasCapacityForInterval(2, intervals, at(9), at(12)), false);
});

test("treats back-to-back reservations as non-overlapping", () => {
    const intervals = [{ startsAt: at(8), endsAt: at(9) }];

    assert.equal(hasCapacityForInterval(1, intervals, at(9), at(12)), true);
});

test("ignores reservations outside the checkout interval", () => {
    const intervals = [{ startsAt: at(12), endsAt: at(14) }];

    assert.equal(hasCapacityForInterval(1, intervals, at(9), at(12)), true);
});

test("rejects invalid capacity intervals", () => {
    assert.throws(
        () => hasCapacityForInterval(1, [{ startsAt: at(10), endsAt: at(9) }], at(9), at(12)),
        RangeError
    );
});
