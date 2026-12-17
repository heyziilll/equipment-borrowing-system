function validateReservation({ purpose, pickup_at, due_at } = {}) {
    const errors = [];
    const why = String(purpose || "").trim();

    if (why.length < 5 || why.length > 255) {
        errors.push("Purpose must be 5–255 characters.");
    }
    if (pickup_at && due_at) {
        const pickup = new Date(pickup_at);
        const due = new Date(due_at);
        if (Number.isNaN(pickup.getTime()) || Number.isNaN(due.getTime())) {
            errors.push("Provide valid pickup and due dates.");
        } else if (due <= pickup) {
            errors.push("Due date must be after pickup date.");
        }
    }

    return {
        valid: errors.length === 0,
        errors,
        value: { purpose: why, pickup_at, due_at }
    };
}

module.exports = { validateReservation };