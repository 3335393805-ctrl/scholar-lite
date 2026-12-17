import {render} from './src/site.mjs'
import {writeFileSync} from 'node:fs'
writeFileSync('Lu-Lab-Preview.html',render('home',true))
