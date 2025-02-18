export function getObjectsByField(data, targetValue, field) {
  let result: any = [];

  function recursiveSearch(dataList) {
    dataList.forEach(item => {
      // 如果当前对象的字段匹配目标值，则添加到结果
      if (item[field] === targetValue) {
        result.push(item);
      }
      // 如果存在子节点，继续递归搜索
      if (item.pdata && item.pdata.length > 0) {
        recursiveSearch(item.pdata);
      }
    });
  }

  // 开始递归搜索
  recursiveSearch(data);

  return result;
}


