# Can an image lose its tag?

This is the experiment behind slide 5. It uses a copy of the fictional dean illustration. The script makes two equally sized exports entirely in memory.

## Run locally

From the repository root with Node.js and npm installed, run the following commands. The recorded test used Node.js 24.24.0 and sharp 0.35.6. Keep the installed dependencies out of your commits.

```sh
npm install --no-save --package-lock=false sharp@0.35.6
node code-demos/metadata-check.cjs
```

## Observed on 16 December 2026

```text
Tagged 840px marker present
Default 420px marker absent
Keep EXIF 420px marker present
```

The [script](metadata-check.cjs) inserts a known description in EXIF, a metadata format for images. It checks the field in both exports and asserts the three results shown above. The default encoder removes the field. Turning on `keepExif()` preserves it at the same width. The comparison isolates the export setting.

This ordinary unsigned field can be changed. It cannot establish that a file is authentic. This result says nothing about a particular social platform, a video watermark or compliance with Article 50. A real test would use the product’s own marking and detection tools on each supported format.

[Technical sources](../SOURCES.md#technical-references)
