# Pitch the 1 kg High-Protein Pizza

A make.fun entry for the competition **"Pitch the 1 kg High-Protein Pizza"**
(`u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0`).

The entry is a one-line pitch for a 1 kg high-protein pizza: a whole kilo of
pizza you can eat with your hands, so packed with protein your muscles would
file a thank-you note. The pitch is the program's whole output — short,
funny, and straight to the point, the way the competition asks for it.

## How it works

`main.ts` is the entrypoint the grader runs (program/v1, no-network sandbox,
Node 22 or later). It writes the pitch text to `/output/entry.txt` as UTF-8.
The competition gate requires that file to hold 1 to 600 characters of
non-whitespace text; this pitch is 114 characters.

## Run it locally

```sh
node main.ts
cat /output/entry.txt
```

No dependencies and nothing to install — just Node 22+.

## License

MIT. See [LICENSE](LICENSE).
