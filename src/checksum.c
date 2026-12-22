#include "cmicro/checksum.h"

uint8_t checksum_xor(const uint8_t *data, size_t len)
{
    uint8_t sum = 0u;
    for (size_t i = 0u; i < len; i++) {
        sum ^= data[i];
    }
    return sum;
}

uint16_t checksum_fletcher16(const uint8_t *data, size_t len)
{
    uint16_t sum1 = 0u;
    uint16_t sum2 = 0u;
    for (size_t i = 0u; i < len; i++) {
        sum1 = (uint16_t)((sum1 + data[i]) % 255u);
        sum2 = (uint16_t)((sum2 + sum1) % 255u);
    }
    return (uint16_t)((sum2 << 8) | sum1);
}
