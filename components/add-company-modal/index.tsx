
import { Col, Form, Input, message, Modal, Upload } from 'antd'
import { useEffect, useState } from 'react'
import { PlusOutlined } from '@ant-design/icons'
import { useRequest } from 'utils/request'
import useTranslation from 'utils/useTranslation'
import { RcFile } from 'antd/es/upload'
import dynamic from 'next/dynamic'
import VerificationButton from 'components/verificationButton'

const Captcha = dynamic(() => import("react-captcha-code"), { ssr: false });

const AddCompanyModal = (props: {
  isContact: boolean
  setIsContact: (e?: any) => void
}) => {
  const { isContact, setIsContact } = props
  const [captcha, setCaptcha] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0); // 用于强制重新渲染组件的 key

  // 生成验证码时调用的函数
  const handleCaptchaChange = (value) => {
    setCaptcha(value); // 保存生成的验证码
  };

  // 动态刷新验证码
  const refreshCaptcha = () => {
    setCaptchaKey(prevKey => prevKey + 1); // 每次调用时更改 key 值
  };

  const { t } = useTranslation()
  const [enterprisePhone, setEnterprisePhone] = useState("");
  const [formEnterprise] = Form.useForm()

  // 企业信息保存接口
  const saveEnterpriseApi = async () => {
    const qurey = await formEnterprise.validateFields()
    const data = {
      ...qurey,
      license: qurey?.license?.file?.response?.id
    }

    const res = await useRequest('/temp/register/enterprise', {
      method: "POST",
      data: data,
      type: 'sbt'
    }, true) as any;
    setIsContact(false);

    if (res.status === 'error') {
      message.error({
        content: res?.errorMsg,
        style: { marginTop: '20vh' }
      })
      formEnterprise.setFieldValue("code", null)
      formEnterprise.setFieldValue("captcha", null)
      refreshCaptcha()
    }
  }

  // 获取企业短信验证码
  const getEnterprisePhoneCode = async () => {
    await formEnterprise.validateFields(['phone', 'captcha'])

    if (!enterprisePhone) {
      message.error(t('请先填写手机号'))
      return false
    }
    const res = await useRequest('/temp/register/verification', {
      method: "POST",
      data: {
        phone: enterprisePhone
      },
      type: 'sbt'
    }, true) as any;
    if (res.status === 'error') {
      message.error({
        content: res?.errorMsg,
        style: { marginTop: '20vh' }
      })
    }
    return true
  }

  const uploadHandle = {
    beforeUpload: (file: RcFile) => {
      const isJpgOrPng =
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/jpg";
      if (!isJpgOrPng) {
        message.error('上传格式有误');
      }
      return isJpgOrPng;
    },
    action: "/app/blobs/fileupload",
    name: "file",
    multiple: false,
    data: {
      public: true,
    },
    onChange(info: any) {
      console.log(info);

    },
  };

  useEffect(() => {
    refreshCaptcha()
  }, [isContact])

  return <Modal width={640} centered title={t("添加企业")} open={isContact} onOk={() => { saveEnterpriseApi() }} onCancel={() => { setIsContact(false) }}>
    <Form labelCol={{ span: 5 }} form={formEnterprise}>
      <Col span={18}>
        <Form.Item label={t("单位名称")} name="name" rules={[{ required: true, message: t('请填写') }]}>
          <Input placeholder={t('请填写')} />
        </Form.Item>

        <div className='relative'>
          <Form.Item label={t("验证码")} name="captcha" rules={[
            { required: true, message: t('请填写') },
            {
              validator: (_, value) => {
                if (value === captcha) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error(t('验证码不正确')));
              },
            },
          ]}
          >
            <Input placeholder={t('请填写')} />
          </Form.Item>

          <div className='absolute top-[-5px] right-[-120px] items-center'>
            <Captcha onChange={handleCaptchaChange}
              key={captchaKey}
              charNum={4} // 字符数量 
              height={40} // 高度
              width={100} // 宽度 
            />
          </div>
        </div>
        <div className='relative'>
          <Form.Item label={t("手机号")} name="phone" rules={
            [
              { required: true, message: t('请填写') },
              { pattern: /^1[3-9]\d{9}$/, message: t('请填写正确的手机号'), },
            ]
          }>
            <Input placeholder={t('请填写')} onChange={(e) => setEnterprisePhone(e.target.value)} />
          </Form.Item>

          <div className='absolute flex gap-[20px] top-[0px] right-[-140px] items-center'>
            {/* <Button type='primary'  onClick={}> {t('发送验证码')} </Button> */}
            <VerificationButton onClick={getEnterprisePhoneCode} style={{ width: 120 }} />
          </div>
        </div>
        <Form.Item label={t("短信验证码")} name="code" rules={[{ required: true, message: t('请填写') }]}>
          <Input placeholder={t('请填写')} />
        </Form.Item>
        <Form.Item label={t("单位地址")} name="unit_address" >
          <Input placeholder={t('请填写')} />
        </Form.Item>
        <Form.Item label={t("识别号")} name="identification" rules={[{ required: true, message: t('请填写') }]}>
          <div>
            <Input placeholder={t('请填写')} />
            <div className='bg-[#feeeee] text-[#FA5555] text-[14px] py-[4px] px-[12px] mt-[8px]'>{t('纳税人识别号/税务登记号/统一社会信用代码三号一致')}</div>
          </div>
        </Form.Item>
        <Form.Item label={t("营业执照")} name="license" rules={[{ required: true, message: t('请上传') }]}>
          <Upload {...uploadHandle} listType="picture-card">
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>{t('上传')}</div>
            </div>
          </Upload>
        </Form.Item>
      </Col>
    </Form>
  </Modal>
}

export default AddCompanyModal