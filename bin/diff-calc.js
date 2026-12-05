#!/usr/bin/env node

import { parseArgs } from 'node:util' 
import genDiff from '../src/index.js' 

const options = {
  format: {
    type: 'string',
    short: 'f',
    default: 'stylish',
  },
  help: {
    type: 'boolean',
    short: 'h',
  },
  version: {
    type: 'boolean',
    short: 'V',
  },
} 

try {
  const { values, positionals } = parseArgs({
    options,
    allowPositionals: true,
  }) 

  if (values.help) {
    console.log(`
Usage: diff-calc [options] <filepath1> <filepath2>

Options:
  -V, --version        output the version number
  -f, --format <type>  output format (default: "stylish")
  -h, --help           display help for command
    `) 
    process.exit(0) 
  }

  if (values.version) {
    console.log('1.0.0') 
    process.exit(0) 
  }

  if (positionals.length < 2) {
    console.error('Error: Two file paths are required.') 
    process.exit(1) 
  }

  const [filepath1, filepath2] = positionals 
  const diff = genDiff(filepath1, filepath2, values.format) 
  console.log(diff) 
} catch (error) {
  console.error(`Error: ${error.message}`) 
  process.exit(1) 
}