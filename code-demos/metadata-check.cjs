// Run with Node.js and sharp 0.35.6. No uploads. All test copies stay in memory.
const sharp = require('sharp')
const path = require('node:path')
const assert = require('node:assert/strict')

async function checkExport() {
  const cover = path.join(__dirname, '..', 'media-assets', 'fictional-dean.jpg')
  // An unsigned text field is an easy-to-follow stand-in for metadata.
  const marker = 'CEP146 synthetic image test'
  const original = await sharp(cover)
    .withExif({ IFD0: { ImageDescription: marker } })
    .jpeg().toBuffer()

  const plain = await sharp(original).resize(420).jpeg().toBuffer()
  const retained = await sharp(original).resize(420).keepExif().jpeg().toBuffer()
  const flags = []
  for (const [label, bytes] of [['Tagged', original], ['Default', plain], ['Keep EXIF', retained]]) {
    const { exif, width } = await sharp(bytes).metadata()
    const found = Boolean(exif?.includes(Buffer.from(marker)))
    flags.push(found)
    console.log(label, width + 'px', found ? 'marker present' : 'marker absent')
  }
  assert.deepEqual(flags, [true, false, true])
}

checkExport().catch(error => {
  console.error(error)
  process.exitCode = 1
})
