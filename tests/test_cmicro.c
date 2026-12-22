#include <stdio.h>

#include "cmicro/checksum.h"
#include "cmicro/ringbuf.h"

static int failures = 0;

#define CHECK(cond)                                                    \
    do {                                                               \
        if (!(cond)) {                                                 \
            printf("FAIL %s:%d: %s\n", __FILE__, __LINE__, #cond);     \
            failures++;                                                \
        }                                                              \
    } while (0)

static void test_ringbuf_push_pop(void)
{
    ringbuf_t rb;
    uint8_t out = 0u;
    ringbuf_init(&rb);
    CHECK(ringbuf_push(&rb, 7u) == 0);
    CHECK(ringbuf_count(&rb) == 1u);
    CHECK(ringbuf_pop(&rb, &out) == 0);
    CHECK(out == 7u);
    CHECK(ringbuf_pop(&rb, &out) == -1);
}

static void test_ringbuf_full(void)
{
    ringbuf_t rb;
    ringbuf_init(&rb);
    for (unsigned i = 0u; i < RINGBUF_CAPACITY; i++) {
        CHECK(ringbuf_push(&rb, (uint8_t)i) == 0);
    }
    CHECK(ringbuf_push(&rb, 99u) == -1);
}

static void test_checksums(void)
{
    const uint8_t abcde[] = {'a', 'b', 'c', 'd', 'e'};
    CHECK(checksum_xor(abcde, sizeof abcde) == ('a' ^ 'b' ^ 'c' ^ 'd' ^ 'e'));
    CHECK(checksum_fletcher16(abcde, sizeof abcde) == 0xC8F0u);
    CHECK(checksum_fletcher16(abcde, 0u) == 0u);
}

int main(void)
{
    test_ringbuf_push_pop();
    test_ringbuf_full();
    test_checksums();
    if (failures != 0) {
        printf("%d check(s) failed\n", failures);
        return 1;
    }
    printf("all checks passed\n");
    return 0;
}
