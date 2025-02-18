
import { Empty } from "antd";
import useTranslation from "utils/useTranslation";

const NoData = (props: {isShow:boolean}) => {
    const { t } = useTranslation();
    return props?.isShow ? <Empty style={{margin: '50px auto'}} image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('nodata')} /> : <></>
}

export default NoData