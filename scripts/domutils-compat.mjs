import {appendFileSync, readFileSync} from 'node:fs';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const entry = require.resolve('domutils');
// 旧版 css-select 仍从 domutils 读取节点类型判断函数。等 Cheerio 和
// RenderKid 都升级到支持 domutils 4 的版本后，删除此兼容处理。
const exportsLine = 'export {isTag, isCDATA, isText, isComment, isDocument, hasChildren} from "domhandler";';
const manifest = new URL('../package.json', import.meta.resolve('domutils'));
if (JSON.parse(readFileSync(manifest, 'utf8')).version !== '4.1.2') {
  throw new Error('domutils 版本已变化，请重新验证旧版选择器是否还需要兼容处理');
}
if (!readFileSync(entry, 'utf8').includes(exportsLine)) {
  appendFileSync(entry, '\n' + exportsLine + '\n');
}
