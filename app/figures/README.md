Drawings for one unit go in a file named after the unit, e.g. `gi.js`. The build inserts every file here into the app.
A file registers its figures like this:

    function figGiStomach() { let s = `<svg viewBox="0 0 520 300" class="figsvg">`; /* ... */ return s + `</svg>`; }
    FIGS.img_gi_stomach = [figGiStomach, 'Stomach and its blood supply'];
    FIGUNIT.img_gi_stomach = 'gi';

Follow the drawing rules in CLAUDE.md (labels with lbl(), hotspots with class "hs" and data-target).
