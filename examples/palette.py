from dataclasses import dataclass
from math import dist

RGB = tuple[int, int, int]


@dataclass(frozen=True)
class Swatch:
    name: str
    rgb: RGB


# Six accents from Will Stone's Plastic palette.
PALETTE = [
    Swatch("Sunglo", (224, 108, 117)),
    Swatch("Harvest Gold", (229, 192, 123)),
    Swatch("Olivine", (152, 195, 121)),
    Swatch("Fountain Blue", (86, 182, 194)),
    Swatch("Cornflower Blue", (97, 175, 239)),
    Swatch("Lavender", (181, 126, 220)),
]


def nearest_color(target: RGB) -> Swatch:
    return min(PALETTE, key=lambda color: dist(color.rgb, target))


if __name__ == "__main__":
    match = nearest_color((105, 168, 245))
    print(f"Closest color: {match.name}")
