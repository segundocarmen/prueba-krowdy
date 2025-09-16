const path = require('path')
import { mergeTypeDefs } from '@graphql-tools/merge';
const { loadFilesSync } = require('@graphql-tools/load-files')

const typesArray = loadFilesSync(path.join(__dirname, './types'), { extensions: ['graphql'] })

export default mergeTypeDefs(typesArray)