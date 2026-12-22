#ifndef CMICRO_CHECKSUM_H
#define CMICRO_CHECKSUM_H

#include <stddef.h>
#include <stdint.h>

uint8_t checksum_xor(const uint8_t *data, size_t len);
uint16_t checksum_fletcher16(const uint8_t *data, size_t len);

#endif
