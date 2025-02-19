import React, { useEffect, useState } from "react";
import { FormattedMessage } from "react-intl";
import { Pagination, ConfigProvider, Empty } from "antd";
import { useGetLanguage, IsMobile } from "common/api-lib";

/**
 * 分页组件
 * @param total 总数量
 * @param current 当前页码
 * @param style 样式
 * @param onChange 页码变化的回调
 */
export const PaginationComp: React.FC<{
  total: number;
  current?: number;
  style?: React.CSSProperties;
  onChange?: (current: number, size: number) => void;
  hideNoData?: boolean
}> = ({ total, current = 1, style, onChange, hideNoData }) => {
  const lang = useGetLanguage();
  const [locale, setLocale] = useState<any>();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(IsMobile());
  }, []);

  useEffect(() => {
    const loadLocale = async () => {
      const en_US = (await import("antd/lib/locale/en_US")).default;
      const zh_CN = (await import("antd/lib/locale/zh_CN")).default;
      setLocale(lang === "en" ? en_US : zh_CN);
    };
    loadLocale();
  }, [lang]);

  return (
    <>
      {!hideNoData && total == 0 && <Empty />}
      <div
        style={{
          width: "100%",
          background: "#ffffff",
          zIndex: 3,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          // borderTop: "1px solid #E4E4E4",
          marginTop: 20,
          ...style,
        }}
      >
        <ConfigProvider locale={locale}>
          <Pagination
            total={total}
            showTotal={(totalItems) =>
              !isMobile && (
                <div style={{ display: "flex" }}>
                  <FormattedMessage id="pagination_totals" values={{ totals: totalItems }} />
                </div>
              )
            }
            showSizeChanger
            showQuickJumper
            defaultPageSize={10}
            current={current}
            onChange={onChange}
          />
        </ConfigProvider>
      </div>
    </>
  );
};
