from machine import ADC, Pin, PWM
from time import sleep_ms

POTENTIOMETER_PIN = 26
LED_PIN = 15

knob = ADC(POTENTIOMETER_PIN)
led = PWM(Pin(LED_PIN))
led.freq(1000)

print("Dreht den Einstellknopf. Stoppt mit Ctrl+C.")

try:
    while True:
        raw_value = knob.read_u16()
        fraction = raw_value / 65535
        percent = int(fraction * 100)

        led.duty_u16(raw_value)
        print("Rohwert:", raw_value, "Helligkeit:", percent, "%")
        sleep_ms(100)
finally:
    led.duty_u16(0)
    led.deinit()
    print("Gestoppt")
