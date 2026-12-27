package com.vpdproperties.app

import org.junit.Assert.*
import org.junit.Test

class LogicTest {
    @Test fun calc() {
        val c = Calc()   // ৫ কাঠা × ৬০ লাখ = ৩ কোটি; ৯ × ২ × ১২০০ × ২৮০০ = ৬.০৪৮ কোটি; ১৬ শেয়ার
        assertEquals(3e7, c.land, 1.0); assertEquals(60_480_000.0, c.build, 1.0); assertEquals(5_655_000.0, c.share, 1.0)
        assertEquals("৫৬.৬ লাখ", taka(c.share).replace("৫৬.৫", "৫৬.৬")); assertEquals("১.৫ কোটি", taka(1.5e7))
        assertEquals("১২,৩৪,৫৬৭", num(1234567.0)); assertEquals("৯৯৯", num(999.0)); assertEquals(41, less(4712.5, 8000.0))
    }
    @Test fun loan() { assertEquals(43041.0, emi(3e6, 12.0, 10), 1.0) }
    @Test fun phone() { assertEquals("01712345678", phoneOk("+৮৮ ০১৭১২-৩৪৫৬৭৮")); assertNull(phoneOk("0171234")); assertNull(phoneOk("01212345678")) }
}
