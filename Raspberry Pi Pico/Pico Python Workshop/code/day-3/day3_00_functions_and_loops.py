def cheer():
    print("Go, Pico!")


cheer()
cheer()

GREEN = (0, 30, 0)


def show_colour(colour):
    print("Colour:", colour)


show_colour(GREEN)


def doubled(number):
    return number * 2


print(doubled(4))
answer = doubled(4)
print(answer)


def make_blue():
    intensity = 25
    return (0, 0, intensity)


print(make_blue())

for index in range(8):
    print(index)

for lap in range(2):
    for colour in ["red", "green"]:
        print(lap, colour)
