import fs from 'node:fs' 
import path from 'node:path' 
import parse from './parsers.js' 
import buildTree from './buildTree.js' 
import getFormatter from './formatters/index.js' 

const getFileFormat = (filepath) => path.extname(filepath).slice(1) 

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath) 
  return fs.readFileSync(fullPath, 'utf-8') 
} 

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = parse(readFile(filepath1), getFileFormat(filepath1)) 
  const data2 = parse(readFile(filepath2), getFileFormat(filepath2)) 
  const tree = buildTree(data1, data2) 
  const formatter = getFormatter(formatName) 
  return formatter(tree) 
} 

export default genDiff 