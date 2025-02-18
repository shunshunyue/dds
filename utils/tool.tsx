export function parseCookies(cookieString: string): any {
  if (!cookieString) return {}
  return cookieString.split('; ').reduce((acc, cookie) => {
    const [key, value] = cookie?.split('=');
    acc[key] = decodeURIComponent(value);
    return acc;
  }, {});
}


export function enumToArray(enumObj: Record<string, string>): { label: string; value: string }[] {
  return Object.entries(enumObj).map(([value, label]) => ({
    label,
    value
  }));
}


export function flattenTree(treeArray) {
  let result: any = [];

  function traverse(node: any) {
    // 将当前节点加入结果数组
    result.push(node);

    // 如果有子节点，递归遍历子节点
    if (node.children && Array.isArray(node.children)) {
      node.children.forEach(child => traverse(child));
    }

    // 删除子节点引用，避免深层嵌套
    delete node.children;
  }

  // 遍历根数组中的每棵树
  treeArray.forEach(rootNode => traverse(rootNode));

  return result;
}