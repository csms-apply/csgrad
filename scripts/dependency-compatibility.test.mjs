import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {runInNewContext} from 'node:vm';
import test from 'node:test';

const require = createRequire(import.meta.url);
const serialize = require('serialize-javascript');

// These values are serialized into executable worker code by the CSS minimizer.
test('worker serialization preserves ordinary options, functions, dates and regexes', () => {
  const options = {enabled: true, match: /\.css$/i, date: new Date('2026-01-01'), transform: function (x) { return x + 1; }};
  const restored = runInNewContext(`(${serialize(options)})`);
  assert.equal(restored.enabled, true);
  assert.equal(restored.match.test('main.CSS'), true);
  assert.equal(restored.date.toISOString(), '2026-01-01T00:00:00.000Z');
  assert.equal(restored.transform(2), 3);
});

test('spoofed RegExp flags and Date strings cannot inject worker code', () => {
  const regex = Object.create(RegExp.prototype);
  Object.defineProperties(regex, {
    source: {get: () => 'x'},
    flags: {get: () => '\"+(globalThis.injected=true)+\"'},
  });
  regex.toJSON = () => 'placeholder';
  const date = Object.create(Date.prototype);
  date.toISOString = () => '\"+(globalThis.injected=true)+\"';
  date.toJSON = () => '2026-01-01';
  for (const value of [regex, date]) {
    const context = {injected: false};
    try {
      runInNewContext(`(${serialize({value})})`, context, {timeout: 1000});
    } catch (error) {
      // Rejecting the forged object or invalid flags is safe; executing it is not.
      assert.ok(['TypeError', 'SyntaxError', 'RangeError'].includes(error.name));
    }
    assert.equal(context.injected, false);
  }
});

test('博客内容可以解析、筛选并重新输出嵌套的 HTML', () => {
  const $ = require('cheerio').load('<article><p>Yale <b>MSCS</b></p></article>');
  assert.equal($('article > p').text(), 'Yale MSCS');
  $('article b').remove();
  assert.equal($('article').html(), '<p>Yale </p>');
});

test('构建错误信息仍可通过 RenderKid 渲染', () => {
  const RenderKid = require('renderkid');
  assert.match(new RenderKid().render('<b>Yale</b>'), /Yale/);
});

test('文档中的原始 HTML 可转换为节点', async () => {
  const {raw} = await import('hast-util-raw');
  const tree = raw({type: 'root', children: [{type: 'raw', value: '<p>耶鲁</p>'}]});
  assert.equal(tree.children[0].tagName, 'p');
  assert.equal(tree.children[0].children[0].value, '耶鲁');
});

test('两条 HTML 压缩路径均保留搜索元数据及 React 文本分隔符', async () => {
  for (const consumer of ['@docusaurus/bundler', 'html-webpack-plugin']) {
    const load = createRequire(require.resolve(consumer));
    const {minify} = load('html-minifier-terser');
    const html = await minify('<meta name="robots" content="index"><p>甲<!-- -->乙</p><script type="text/javascript">const word = "测试";</script>', {
      removeComments: false,
      minifyJS: true,
      removeScriptTypeAttributes: true,
      removeStyleLinkTypeAttributes: true,
    });
    assert.match(html, /name="robots"/);
    assert.match(html, /甲<!-- -->乙/);
    assert.match(html, /<script>const word=/);
  }
});
