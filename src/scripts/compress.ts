import path from "node:path"
import url from "node:url"

import sharp from "sharp"

const relativePathInput = "../../public/images/lagos.jpg"
const relativePathOutput = "../../public/images/lagos-compressed.webp"

const directory = path.dirname(url.fileURLToPath(import.meta.url))
const filePathInput = path.resolve(directory, relativePathInput)
const filePathOutput = path.resolve(directory, relativePathOutput)

await sharp(filePathInput).webp({ quality: 60 }).toFile(filePathOutput)
