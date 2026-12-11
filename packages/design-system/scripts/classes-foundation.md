<!-- The foundation part of docs/CLASSES.md: written by hand, pasted in by build-classes-md.mjs. -->
## Foundation

### Container

Wraps the page content; fluid variants span the full width.

`f--container` `f--container--fluid`

### Row

A flex row of columns with a 32px gutter.

`f--row` `f--row--remove-gutter`

### Columns

12 columns, mobile-first: f--col-12 is the base and f--col-6@tabletl applies from 1024px up. f--offset-N@breakpoint works the same way.

`f--col-1` `f--col-2` `f--col-3` `f--col-4` `f--col-5` `f--col-6` `f--col-7` `f--col-8` `f--col-9` `f--col-10` `f--col-11` `f--col-12`

### Offset

Pushes a column right by N columns.

`f--offset-0` `f--offset-1` `f--offset-2` `f--offset-3` `f--offset-4` `f--offset-5` `f--offset-6` `f--offset-7` `f--offset-8` `f--offset-9` `f--offset-10` `f--offset-11`

### Text color

Only a (Noche) and b (white) are text colors for brand work.

`f--color-a` `f--color-b` `f--color-c` `f--color-d` `f--color-e` `f--color-f` `f--color-g` `f--color-h` `f--color-i` `f--color-j` `f--color-k` `f--color-l` `f--color-m` `f--color-n` `f--color-o` `f--color-p`

With states and breakpoints from the engine: `f--color-e:hover`, `f--color-e:group-hover` (inside a `u--group`), `f--color-e:hover@tablets`, `f--color-e@tabletm`.

### Background

Only a, b and c (Noche, white, Morning Haze) are backgrounds for brand work.

On a card (`c--card-wrapper-a`, `b`, `c`) the only two backgrounds are `c` (Morning Haze) and `m` (the light yellow, the sol tint). The card is white without one, and the utility wins because the card's fill has no weight (0.27.0).

`f--background-a` `f--background-b` `f--background-c` `f--background-d` `f--background-e` `f--background-j` `f--background-k` `f--background-l` `f--background-m` `f--background-n` `f--background-o` `f--background-p`

With states and breakpoints from the engine: `f--background-c:hover`, `f--background-c:group-hover`, `f--background-c:hover@tablets`, `f--background-c@tabletm`.

### Typography

Family, size, line height, weight and the responsive step. a, b and c are 700; d, e and f are 400.

`f--font-a` `f--font-b` `f--font-c` `f--font-d` `f--font-e` `f--font-f`

### Radius

Corners, named with letters.

`f--radius-a` `f--radius-b` `f--radius-c` `f--radius-d` `f--radius-full` `f--radius-round`

### Shadow

Elevation for things that float.

`f--shadow-a` `f--shadow-b` `f--shadow-c`

### Section

Vertical padding of a section.

`f--section-a` `f--section-b` `f--section-c` `f--section-d` `f--section-e` `f--section-f`

### Gap

Space between groups.

`f--gap-a` `f--gap-b` `f--gap-c` `f--gap-d`

### Stack

Space between stacked elements (bottom margin).

`f--sp-a` `f--sp-b` `f--sp-c` `f--sp-d`
