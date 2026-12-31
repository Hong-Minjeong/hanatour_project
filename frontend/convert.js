const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = './public/images/productlist'; // ★ webp로 변경할 이미지 경로

async function run() {
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const { name } = path.parse(file);
    const src = path.join(dir, file);

    // 원래 크기 그대로 WebP로 변환
    await sharp(src).webp({ quality: 80 }).toFile(path.join(dir, `${name}.webp`));

    // 메인 슬라이드만 모바일용(_m) 추가
    if (/^slideImg\d+$/.test(name)) {
      await sharp(src).resize({ width: 828 }).webp({ quality: 80 })
        .toFile(path.join(dir, `${name}_m.webp`));
    }

    // 상품 이미지만 목록용 썸네일(_thumb) 추가
    if (/^osaka\d+$/.test(name)) {
      await sharp(src)
        .resize({ height: 400, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(dir, `${name}_thumb.webp`));
    }

    console.log(`${file} 변환 완료`);
  }
  console.log('전체 완료');
}
run();