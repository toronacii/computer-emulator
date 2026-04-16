const pwd = decodeURIComponent(new URL(".", import.meta.url).pathname);

export function getCases<T extends Function>(fn: T, file: string, opts = {}, customParse = toNumber as Function) {
  const source = Deno.readTextFileSync(pwd + file);
  const data = parse(source, customParse);

  return data.map((tCase) => apply(fn, tCase, opts));
}

function apply<T extends Function>(fn: T, tCase: any, opts: any) {
  const lArgs =
    fn
      .toString()
      .match(/\(([^)]+)\)/)?.[1]
      .split(",")
      .map((l) => l.trim())
      .map((l) => opts?.[l] || l) || [];

  const args = lArgs.map((a) => tCase[a]);
  const value = fn(...args);
  const expected = Object.entries(tCase)
    .filter(([k]) => !lArgs.includes(k))
    .map(([_, v]) => v);

  return [value, expected.length === 1 ? expected[0] : expected];
}

function parse(content: string, customParse: Function) {
  let headers: any[] = [];

  const _lines = content.split("\n");
  const lastIndex = _lines.findIndex(l => l.trim() === '');

  const lines = lastIndex > -1 ? _lines.slice(0, lastIndex) : _lines;

  return lines
    .filter((l) => l.trim())
    .reduce<any[]>((r, l, i) => {
      const line = l
        .split("|")
        .filter(Boolean)
        .map((l) => l.trim());

      if (i === 0) {
        headers = line;
        return r;
      }

      const o: any = headers.reduce((o, header, i) => {
        const value = line[i];
        o[header] = customParse(header, value, toNumber);
        return o;
      }, {});

      r.push(o);

      return r;
    }, []);
}

function toNumber(name: string, value: string) {
  return value.length === 1 ? +value : value.split("").map((n) => +n);
}
