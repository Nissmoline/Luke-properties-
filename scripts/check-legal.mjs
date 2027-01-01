import { missing } from '../src/company.js'
const list = missing()
if (list.length) {
  console.error('\nNOT READY TO PUBLISH. Fill in src/company.js:\n' + list.map((m) => '  - ' + m).join('\n') + '\n')
  process.exit(1)
}
console.log('All required company details are filled in.')
