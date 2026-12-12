#!/bin/sh
# Use the terminal's ANSI palette so the preview follows the active theme.

logo_row() {
    printf '  \033[31m%-7s\033[33m%-7s\033[32m%-7s\033[36m%-7s\033[34m%-7s\033[35m%-7s\033[37m%s\033[0m\n' "$@"
}

printf '\n'
logo_row '####'  '#'     ' ###'  ' ####' '#####' '#####' ' ####'
logo_row '#   #' '#'     '#   #' '#'     '  #'   '  #'   '#'
logo_row '####'  '#'     '#####' ' ###'  '  #'   '  #'   '#'
logo_row '#'     '#'     '#   #' '    #' '  #'   '  #'   '#'
logo_row '#'     '#####' '#   #' '####'  '  #'   '#####' ' ####'
printf '\n  %-18s%s\n\n' 'for Orca' 'Theme & palette by Will Stone'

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

printf '\n  Plastic uses the same colors for both sets.\n\n'
