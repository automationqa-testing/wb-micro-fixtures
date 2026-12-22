#ifndef CMICRO_RINGBUF_H
#define CMICRO_RINGBUF_H

#include <stddef.h>
#include <stdint.h>

#define RINGBUF_CAPACITY 8u

typedef struct {
    uint8_t data[RINGBUF_CAPACITY];
    size_t head;
    size_t tail;
    size_t count;
} ringbuf_t;

void ringbuf_init(ringbuf_t *rb);
int ringbuf_push(ringbuf_t *rb, uint8_t value);
int ringbuf_pop(ringbuf_t *rb, uint8_t *out);
size_t ringbuf_count(const ringbuf_t *rb);

#endif
