from machine import Pin, PWM
from time import sleep_ms

BUZZER_PIN = 14
TEST_DUTY = 32768

buzzer = PWM(Pin(BUZZER_PIN))
buzzer.duty_u16(0)

print("The passive buzzer should play three short, quiet pitches.")
print("Frequency changes pitch. Duty switches the sound on and off.")
print("Stop with Ctrl+C.")

print("Warning: 50% duty. Keep the buzzer away from ears.")

try:
    while True:
        for frequency_hz in [4000, 5000, 6000]:
            print("Pitch:", frequency_hz, "Hz")
            buzzer.freq(frequency_hz)
            buzzer.duty_u16(TEST_DUTY)
            sleep_ms(80)
            buzzer.duty_u16(0)
            sleep_ms(500)
except KeyboardInterrupt:
    print("Stopped")
finally:
    buzzer.duty_u16(0)
    buzzer.deinit()
