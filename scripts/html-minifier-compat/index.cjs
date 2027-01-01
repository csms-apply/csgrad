// Docusaurus 和 html-webpack-plugin 均通过 CommonJS 调用异步的 minify。
// 两者都同时开启脚本和样式的默认类型清理，新版将这两项合并为一个选项。
exports.minify = async (html, options = {}) => {
  const {minify} = await import('html-minifier');
  const {removeScriptTypeAttributes, removeStyleLinkTypeAttributes, sortClassName, ...rest} = options;
  return minify(html, {
    removeDefaultTypeAttributes: Boolean(removeScriptTypeAttributes && removeStyleLinkTypeAttributes),
    sortClassNames: sortClassName ?? false,
    ...rest,
  });
};
