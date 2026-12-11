// 정적 내보내기(out/)는 세그먼트 프리페치 파일을 `__next.mc/$d$id/__PAGE__.txt`처럼 폴더로 쓰지만,
// 브라우저는 `__next.mc.$d$id.__PAGE__.txt`(평평한 이름)로 요청한다. 정적 호스팅에서 404가 나지 않도록
// 같은 내용을 평평한 이름으로도 복사한다. (`npm run build` 뒤에 자동 실행)
import { readdir, copyFile, stat } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
let n = 0;

async function filesUnder(dir, rel = []) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...(await filesUnder(path.join(dir, e.name), [...rel, e.name])));
    else out.push([...rel, e.name]);
  }
  return out;
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const parts of await filesUnder(full)) {
        const flat = path.join(dir, [e.name, ...parts].join("."));
        await copyFile(path.join(full, ...parts), flat);
        n++;
      }
    } else if (e.name !== "_next") {
      await walk(full);
    }
  }
}

await stat(OUT);
await walk(OUT);
console.log(`flatten-segments: ${n} files`);
