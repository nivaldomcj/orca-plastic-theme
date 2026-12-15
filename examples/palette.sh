#!/bin/sh
# The terminal supplies the colors. Arguments choose the caption and comparison.
case "${1:-plastic}" in
    plastic)
        title='for Orca'
        credit='Theme & palette by Will Stone'
        note='Plastic uses the same colors for both sets.'
        ;;
    bright)
        title='Bright for Orca'
        credit='Theme & palette by Will Stone'
        note='Plastic Bright keeps the same ANSI colors as Plastic.'
        ;;
    soft)
        title='Soft for Orca'
        credit='Theme & palette by Will Stone'
        note='Plastic Soft matches the terminal foreground to ANSI white.'
        ;;
    legacy)
        title='Legacy for Orca'
        credit='Will Stone & Hadi Alqattan'
        note='Legacy has eight distinct bright colors.'
        ;;
    *)
        printf 'Usage: %s [plastic|bright|soft|legacy]\n' "$0" >&2
        exit 2
        ;;
esac

logo_row() {
    printf '  \033[31m%-7s\033[33m%-7s\033[32m%-7s\033[36m%-7s\033[34m%-7s\033[35m%-7s\033[37m%s\033[0m\n' "$@"
}

printf '\n'
logo_row '####'  '#'     ' ###'  ' ####' '#####' '#####' ' ####'
logo_row '#   #' '#'     '#   #' '#'     '  #'   '  #'   '#'
logo_row '####'  '#'     '#####' ' ###'  '  #'   '  #'   '#'
logo_row '#'     '#'     '#   #' '    #' '  #'   '  #'   '#'
logo_row '#'     '#####' '#   #' '####'  '  #'   '#####' ' ####'
printf '\n  %-18s%s\n\n' "$title" "$credit"

swatch() {
    printf '%d  \033[%dm        \033[0m  \033[%dmAa\033[0m' "$1" "$(($1 + 10))" "$1"
}

printf '  %-11s %-18s %s\n' 'Color' 'Standard' 'Bright'
printf '  \033[90m-----------------------------------------------\033[0m\n'

code=30
for color in Black Red Green Yellow Blue Magenta Cyan White; do
    printf '  %-12s' "$color"
    swatch "$code"
    printf '   '
    swatch "$((code + 60))"
    printf '\n'
    code=$((code + 1))
done

printf '\n  %s\n\n' "$note"

if [ "${1:-}" = bright ] || [ "${1:-}" = soft ]; then
    # ANSI white stays #A9B2C3 in Bright and Soft, so it serves as a reference.
    sample='The quick brown fox jumps over the lazy dog.'
    printf '  \033[37mPlastic reference  %s\033[0m\n' "$sample"
    printf '  Active foreground  %s\n\n' "$sample"
fi
