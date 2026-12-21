export function render(ctx) {
  return `button {
  background-color: @vl_bg_soft;
  color: @vl_fg;
  /* border.default is identical to bg_soft on Midnight (1.00:1), so the
     derived control boundary is what gives a button an edge at all. */
  border: 1px solid @vl_control_border;
  border-radius: ${ctx.radius.sm};
  padding: ${ctx.space["1"]} ${ctx.space["3"]};
  margin: ${ctx.space.px};
}

button:hover {
  background-color: @vl_border;
}

button:active,
button:checked {
  background-color: @vl_accent;
  color: @vl_accent_on;
}

button:disabled {
  color: @vl_fg_disabled;
}

/* Without this a checked, disabled button keeps the accent fill under the
   disabled grey, down to 1.09:1. The sunk surface still reads as pressed. */
button:checked:disabled {
  background-color: @vl_bg_sunk;
}

button.suggested-action {
  background-color: @vl_accent;
  color: @vl_accent_on;
  border-color: @vl_accent;
}

button.destructive-action {
  background-color: @vl_danger;
  color: @vl_accent_on;
  border-color: @vl_danger;
}

/* Both action rules are (0,1,1), exactly like \`button:disabled\` above, and
   they come later — so source order handed a disabled suggested or
   destructive button its full accent fill and accent-on text, and it
   rendered indistinguishable from an enabled one. Restate the disabled form
   at (0,1,2) so it wins regardless of order, and return the button to the
   neutral surface rather than merely muting the text on an accent fill. */
button.suggested-action:disabled,
button.destructive-action:disabled {
  background-color: @vl_bg_soft;
  color: @vl_fg_disabled;
  border-color: @vl_control_border;
}

/* A linked group is one control drawn as several: square the interior
   corners and collapse the shared edges so three buttons read as a
   segmented control rather than three adjacent controls. */
.linked > button {
  border-radius: 0;
  margin: 0;
}

.linked > button:first-child {
  border-top-left-radius: ${ctx.radius.sm};
  border-bottom-left-radius: ${ctx.radius.sm};
}

.linked > button:last-child {
  border-top-right-radius: ${ctx.radius.sm};
  border-bottom-right-radius: ${ctx.radius.sm};
}

.linked > button + button {
  border-left-width: 0;
}`;
}

export function contrastPairs(ctx) {
  return [
    {
      label: "button label",
      fg: ctx.text.fg,
      bg: ctx.surface.bg_soft,
      rule: "text",
    },
    {
      label: "button boundary",
      fg: ctx.control.border,
      bg: ctx.surface.bg,
      rule: "nontext",
    },
    {
      label: "button hover label",
      fg: ctx.text.fg,
      bg: ctx.border.default,
      rule: "text",
    },
    {
      label: "active button label",
      fg: ctx.accentOn,
      bg: ctx.accent,
      rule: "text",
    },
    {
      label: "suggested button label",
      fg: ctx.accentOn,
      bg: ctx.accent,
      rule: "text",
    },
    {
      label: "destructive button label",
      fg: ctx.accentOn,
      bg: ctx.semantic.danger,
      rule: "text",
    },
    {
      label: "disabled checked button label",
      fg: ctx.text.fg_disabled,
      bg: ctx.surface.bg_sunk,
      rule: "text",
      exempt: "WCAG 1.4.3 — text in an inactive user-interface component",
    },
    {
      label: "disabled button label",
      fg: ctx.text.fg_disabled,
      bg: ctx.surface.bg_soft,
      rule: "text",
      exempt: "WCAG 1.4.3 — text in an inactive user-interface component",
    },
  ];
}
