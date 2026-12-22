// PLANTED for TDL-193: Go source next to the C library. The platform does not analyse Go on dev,
// so the report must say "Not analysed: Go (1 file)". Do not remove; the retest needs it.
package main

import (
	"fmt"
	"os"
)

func xorSum(data []byte) byte {
	var sum byte
	for _, b := range data {
		sum ^= b
	}
	return sum
}

func main() {
	if len(os.Args) < 2 {
		fmt.Println("usage: xorsum <text>")
		os.Exit(2)
	}
	fmt.Printf("%d\n", xorSum([]byte(os.Args[1])))
}
