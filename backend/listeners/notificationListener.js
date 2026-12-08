const parcelEvents = require('../events/parcelEvents');

/**
 * Simulates an asynchronous 2-second SMS notification when a parcel is booked.
 * Errors are caught and logged so the server never crashes.
 */
parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start | ${new Date().toISOString()} | Preparing SMS for ${trackingId} to ${destinationCity} (${email})`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done  | ${new Date().toISOString()} | SMS notification sent for ${trackingId}`
    );
  } catch (err) {
    console.error(`[NOTIFY] error | Failed for ${trackingId}:`, err.message);
  }
});

parcelEvents.on('error', (err) => {
  console.error('[NOTIFY] emitter error:', err.message);
});
