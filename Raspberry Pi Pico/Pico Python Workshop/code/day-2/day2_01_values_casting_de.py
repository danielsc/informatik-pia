raw_value = 32768
fraction = raw_value / 65535
percent = int(fraction * 100)

print(type(raw_value))
print(type(fraction))
print(fraction)
print(percent)
print(type(percent))
