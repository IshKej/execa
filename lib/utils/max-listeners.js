import {addAbortListener} from 'node:events';

// Temporarily increase the maximum number of listeners on an eventEmitter
export const incrementMaxListeners = (eventEmitter, maxListenersIncrement, signal) => {
	const maxListeners = eventEmitter.getMaxListeners();
	if (maxListeners === 0 || maxListeners === Infinity) {
		return;
	}

	eventEmitter.setMaxListeners(maxListeners + maxListenersIncrement);
	addAbortListener(signal, () => {
		const currentMaxListeners = eventEmitter.getMaxListeners();
		// The limit might have been changed since it was incremented. In that case, keep the new value.
		if (currentMaxListeners !== Infinity && currentMaxListeners > maxListenersIncrement) {
			eventEmitter.setMaxListeners(currentMaxListeners - maxListenersIncrement);
		}
	});
};
