from machine import ADC
from time import sleep_ms

POTENTIOMETER_PIN = 26

knob = ADC(POTENTIOMETER_PIN)

print("Dreht das Potentiometer an GP26 / ADC0.")
print("Stoppt mit Ctrl+C.")

try:
    while True:
        value = knob.read_u16()
        percent = value * 100 // 65535
        print("Rohwert:", value, "Position:", percent, "%")
        sleep_ms(150)
except KeyboardInterrupt:
    print("Gestoppt")
