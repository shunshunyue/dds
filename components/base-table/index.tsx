import { Table, TableProps } from 'antd'
import styles from './index.module.less'
import BaseForm, { baseFormOption } from 'components/base-form'
import { PaginationComp } from 'components/pagination'
import { useEffect, useState } from 'react'
// 定义自定义的属性类型
interface BaseTableProps<T> extends TableProps<T> {
  filterSubmit?: (val: any) => void,
  formData?: baseFormOption,
  loading?: boolean
  pagination?: {
    total: number,
    current: number,
    pageSize: number,
    onChange: (e?: any, e2?: any) => void
  }
}
const BaseTable = <T,>(props: BaseTableProps<T>) => {
  const { columns, dataSource, pagination, filterSubmit, formData, loading } = props

  const [total, setTotal] = useState(pagination?.total)
  const [current, setCurrent] = useState(pagination?.current)

  useEffect(() => {
    setCurrent(pagination?.current ?? current)

    if (pagination?.total) {
      setTotal(pagination?.total ?? total)
    } else {
      setTotal(0)
    }
  }, [pagination?.total, pagination?.current])

  return (
    <div className={styles['root']}>
      <div className={styles['form-box']}>
        {!!formData && <BaseForm option={formData} submit={filterSubmit} />}
      </div>
      <Table scroll={{ x: "max-content" }} bordered={true} loading={loading} pagination={false} columns={columns} dataSource={dataSource} size='small' onRow={(_, i) => {
        return {
          // 判断i是不是偶数
          style: {
            background: isEven(i || 0) ? 'rgba(217, 223, 234, 0.3)' : '#fff',
          }
        }
      }}
      />
      {!!pagination && <PaginationComp hideNoData={true} total={total || 0} current={current} onChange={(_page, _page_size) => {
        pagination?.onChange(_page, _page_size)
      }}
      />}

    </div>
  )

}
export default BaseTable

function isEven(i: number): boolean {
  return i % 2 === 0;
}