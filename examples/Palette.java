import java.util.Comparator;
import java.util.List;

public class Palette {
    record Swatch(String name, int r, int g, int b) {
        double distanceTo(int x, int y, int z) {
            int dr = r - x, dg = g - y, db = b - z;
            return Math.sqrt(dr * dr + dg * dg + db * db);
        }
    }

    // Six accents from Will Stone's Plastic palette.
    static final List<Swatch> COLORS = List.of(
        new Swatch("Sunglo", 224, 108, 117),
        new Swatch("Harvest Gold", 229, 192, 123),
        new Swatch("Olivine", 152, 195, 121),
        new Swatch("Fountain Blue", 86, 182, 194),
        new Swatch("Cornflower Blue", 97, 175, 239),
        new Swatch("Lavender", 181, 126, 220)
    );

    public static void main(String[] args) {
        Swatch match = COLORS.stream()
            .min(Comparator.comparingDouble(c -> c.distanceTo(105, 168, 245)))
            .orElseThrow();

        System.out.println("Closest color: " + match.name());
    }
}
