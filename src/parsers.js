import yaml from 'js-yaml'

const parsers = {
  json: JSON.parse,
  yaml: yaml.load,
  yml: yaml.load,
}

export default (data, format) => {
  const parser = parsers[format]
  if (!parser) {
    throw new Error(`Unsupported file format: ${format}`)
  }
  return parser(data)
}