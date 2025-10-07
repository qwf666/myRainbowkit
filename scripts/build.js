const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 开始构建 My RainbowKit...');

try {
  // 清理 dist 目录
  if (fs.existsSync('dist')) {
    fs.rmSync('dist', { recursive: true });
    console.log('✅ 清理 dist 目录');
  }

  // 运行 TypeScript 编译
  console.log('📦 编译 TypeScript...');
  execSync('npx tsc', { stdio: 'inherit' });

  // 运行 Rollup 构建
  console.log('📦 运行 Rollup 构建...');
  execSync('npx rollup -c', { stdio: 'inherit' });

  // 复制样式文件
  console.log('📦 复制样式文件...');
  const stylesDir = path.join('dist', 'styles');
  if (!fs.existsSync(stylesDir)) {
    fs.mkdirSync(stylesDir, { recursive: true });
  }
  fs.copyFileSync('src/styles/index.css', 'dist/styles/index.css');

  // 生成 package.json 用于发布
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const publishPackageJson = {
    name: packageJson.name,
    version: packageJson.version,
    description: packageJson.description,
    main: packageJson.main,
    module: packageJson.module,
    types: packageJson.types,
    files: packageJson.files,
    keywords: packageJson.keywords,
    author: packageJson.author,
    license: packageJson.license,
    peerDependencies: packageJson.peerDependencies,
    dependencies: packageJson.dependencies,
  };

  fs.writeFileSync(
    'dist/package.json',
    JSON.stringify(publishPackageJson, null, 2)
  );

  console.log('✅ 构建完成！');
  console.log('📁 输出目录: dist/');
  console.log('📦 准备发布到 npm...');

} catch (error) {
  console.error('❌ 构建失败:', error.message);
  process.exit(1);
}
