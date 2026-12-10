import type { ProjectPageContent } from '../data.ts'

export const niimbotCli: ProjectPageContent = {
  tagline: 'Print text labels to a NiiMBOT D110 over Bluetooth from the terminal.',
  summary: [
    'Printing a quick parts label on a NiiMBOT D110 usually means picking up a phone, opening the vendor app, and tapping through a canvas editor. niimbot-cli sends text straight from the shell over Bluetooth Low Energy with no CUPS queue, AirPrint bridge, or mobile app.',
    'It renders text to a 1-bit bitmap sized for the 203 dpi printhead, wraps long strings into balanced lines automatically, and talks to the printer through @mmote/niimblue-node.',
  ],
  status: 'v0.1.0',
  note: 'A personal project tested against a NiiMBOT D110_M on macOS. Homebrew installs a prebuilt release archive for Apple Silicon and Intel Macs and uses Homebrew Node.',
  license: 'MIT',
  install: 'brew install gstark/tap/niimbot',
  example: {
    file: 'terminal',
    code: `niimbot scan                                        # find nearby NiiMBOT printers
niimbot config --printer D110_M-I827162693          # save default printer
niimbot "USB-C Cable" --bold                        # print a single-line label
niimbot "5V Buck Converter 3A DC-DC 5-30V to 5V Fixed Output"
niimbot "Kitchen\\nCoffee Beans" --dry-run --preview label.png`,
  },
  features: [
    {
      title: 'Balanced auto-wrapping',
      body: 'Short phrases stay on one line. Long strings split into balanced lines that maximize font size inside the label bounds, while explicit `\\n` breaks stay untouched.',
    },
    {
      title: 'Sized for the thermal head',
      body: 'Defaults to 12x40 mm (`96x320` pixels at 203 dpi), rotates text along the tape length, keeps margins clear of rounded corners, and supports custom sizes with `--size`.',
    },
    {
      title: 'Filtered BLE discovery',
      body: '`niimbot scan` filters advertisements against the NiiMBOT model list so TVs, headphones, and beacons stay out of the output. Pass `--all` for a raw scan.',
    },
    {
      title: 'Dry-run previews',
      body: '`--dry-run` prints the wrapped lines and bitmap dimensions without touching Bluetooth. Add `--preview file.png` to inspect the exact 1-bit raster before printing.',
    },
    {
      title: 'Printer status and defaults',
      body: '`niimbot info` reports model, serial number, firmware version, print task, cover state, and paper status. `niimbot config --printer` saves your printer in `~/.config/niimbot-cli/config.json`.',
    },
    {
      title: 'Stdin and print controls',
      body: 'Read label text from standard input with `-`, set copies with `-c`, adjust thermal density with `-d`, or flip colors with `--invert`.',
    },
  ],
  steps: [
    {
      title: 'Install',
      body: 'Grant Bluetooth permission to your terminal in System Settings under Privacy & Security > Bluetooth.',
      code: 'brew install gstark/tap/niimbot',
    },
    {
      title: 'Find and save your printer',
      body: 'Power on the D110 and make sure it is not still connected to a phone. Scan for its BLE name and save it as the default.',
      code: `niimbot scan
niimbot config --printer D110_M-XXXXXXXXXX`,
    },
    {
      title: 'Print a label',
      body: 'Pass any string to print immediately, or add `--dry-run` first to check how it wraps.',
      code: 'niimbot "5V Buck Converter 3A DC-DC 5-30V to 5V Fixed Output"',
    },
  ],
}
