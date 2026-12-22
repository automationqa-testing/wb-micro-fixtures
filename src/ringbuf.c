#include "cmicro/ringbuf.h"

void ringbuf_init(ringbuf_t *rb)
{
    rb->head = 0u;
    rb->tail = 0u;
    rb->count = 0u;
}

int ringbuf_push(ringbuf_t *rb, uint8_t value)
{
    if (rb->count == RINGBUF_CAPACITY) {
        return -1;
    }
    rb->data[rb->head] = value;
    rb->head = (rb->head + 1u) % RINGBUF_CAPACITY;
    rb->count++;
    return 0;
}

int ringbuf_pop(ringbuf_t *rb, uint8_t *out)
{
    if (rb->count == 0u) {
        return -1;
    }
    *out = rb->data[rb->tail];
    rb->tail = (rb->tail + 1u) % RINGBUF_CAPACITY;
    rb->count--;
    return 0;
}

size_t ringbuf_count(const ringbuf_t *rb)
{
    return rb->count;
}
