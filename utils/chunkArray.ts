export function chunkArray(arr: any[], size: number) {
  const result: any = [];

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }

  return result;
}