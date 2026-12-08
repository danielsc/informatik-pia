from machine import Pin, PWM
from time import sleep_ms

BUZZER_PIN = 14
TEST_DUTY = 32768

buzzer = PWM(Pin(BUZZER_PIN))
buzzer.freq(5000)
buzzer.duty_u16(0)


def beep(frequency_hz, duration_ms):
    buzzer.freq(frequency_hz)
    buzzer.duty_u16(TEST_DUTY)
    sleep_ms(duration_ms)
    buzzer.duty_u16(0)


print("Drei kurze Töne. Stoppt mit Ctrl+C.")

print("Achtung: 50 % Tastgrad. Buzzer von den Ohren fernhalten.")

try:
    for frequency in [4000, 5000, 6000]:
        print(frequency, "Hz")
        beep(frequency, 80)
        sleep_ms(350)
finally:
    buzzer.duty_u16(0)
    buzzer.deinit()
