#include "../server/device/brush_cycle.h"
#include <assert.h>

static unsigned stops;
static uint32_t last;
static void stop_mock(uint32_t ms) { ++stops; last = ms; }

int main(void) {
    BrushCycle c = {0};
    uint32_t t = UINT32_MAX - 10000u;
    brush_start(&c, t);
    brush_tick(&c, t + 70000u, 1, stop_mock);
    assert(stops == 1 && last == 70000u);
    brush_start(&c, t + 72499u);
    brush_tick(&c, t + 122498u, 0, stop_mock);
    assert(c.running);
    brush_tick(&c, t + 122499u, 0, stop_mock);
    brush_tick(&c, t + 122500u, 0, stop_mock);
    assert(!c.running && stops == 2 && last == 50000u);
    brush_start(&c, t + 122501u);
    assert(c.active == 0);
    brush_tick(&c, t + 132501u, 1, stop_mock);
    brush_start(&c, t + 135001u);
    assert(c.active == 0);
    brush_tick(&c, t + 145000u, 1, stop_mock);
    assert(c.active == 9999u);
    brush_start(&c, t + 147501u);
    assert(c.running && c.active == 0);
    return 0;
}
