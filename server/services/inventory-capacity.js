function toTimestamp(value, label) {
    const timestamp = value instanceof Date ? value.getTime() : Date.parse(value);
    if (!Number.isFinite(timestamp)) {
        throw new RangeError(`${label} must be a valid date.`);
    }
    return timestamp;
}

function hasCapacityForInterval(quantity, existingIntervals, intervalStart, intervalEnd) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new RangeError("Quantity must be a positive integer.");
    }
    const start = toTimestamp(intervalStart, "Interval start");
    const end = toTimestamp(intervalEnd, "Interval end");
    if (end <= start) {
        throw new RangeError("Interval end must be after its start.");
    }

    const events = [];
    for (const interval of existingIntervals) {
        const existingStart = toTimestamp(interval.startsAt, "Existing interval start");
        const existingEnd = toTimestamp(interval.endsAt, "Existing interval end");
        if (existingEnd <= existingStart) {
            throw new RangeError("Existing interval end must be after its start.");
        }
        const clippedStart = Math.max(start, existingStart);
        const clippedEnd = Math.min(end, existingEnd);
        if (clippedStart >= clippedEnd) continue;
        events.push({ timestamp: clippedStart, change: 1 }, { timestamp: clippedEnd, change: -1 });
    }

    events.sort((left, right) => left.timestamp - right.timestamp || left.change - right.change);
    let occupied = 0;
    let peakOccupied = 0;
    for (const event of events) {
        occupied += event.change;
        peakOccupied = Math.max(peakOccupied, occupied);
    }
    return peakOccupied < quantity;
}

module.exports = { hasCapacityForInterval };
