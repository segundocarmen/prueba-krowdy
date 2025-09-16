const path = require('path')
import { mergeResolvers } from '@graphql-tools/merge';
const { loadFilesSync } = require('@graphql-tools/load-files')
 
const resolversArray = loadFilesSync(path.join(__dirname, './resolvers'))

export default mergeResolvers(resolversArray)