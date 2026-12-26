#ifndef BRUSH_CYCLE_H
#define BRUSH_CYCLE_H
#include <stdint.h>

// One zero-initialized instance per motor. Use a monotonic millisecond clock.
typedef struct {
    uint32_t started, stopped, active;
    int running;
} BrushCycle;

static inline void brush_start(BrushCycle *c, uint32_t now) {
    if (c->running) return;
    if (c->active >= 120000u || now - c->stopped >= 2500u) c->active = 0;
    c->started = now;
    c->running = 1;
}

// Call on every motor tick and on a manual stop. The callback must
// disable the motor locally before queuing the segment end event.
static inline void brush_tick(BrushCycle *c, uint32_t now, int manual_stop,
                              void (*stop_motor)(uint32_t segment_ms)) {
    if (!c->running) return;
    uint32_t elapsed = now - c->started;
    uint32_t left = 120000u - c->active;
    if (!manual_stop && elapsed < left) return;
    uint32_t segment = elapsed < left ? elapsed : left;
    c->active += segment;
    c->stopped = now;
    c->running = 0;
    stop_motor(segment);
}
#endif
