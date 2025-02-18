import React, { useEffect, useState } from "react"

interface BaseProps {
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
  onClick?:(e?:any)=>void
}

// 定义 ImageComponent 类型，确保至少有一个 src 或 httpSrc 属性
type ImageComponent = (BaseProps & { src: string; httpSrc?: never }) | (BaseProps & { httpSrc: string; src?: never });

const ImageComponent: React.FC<ImageComponent> = ({ src, httpSrc, width, height, className, style, onClick }) => {
  
  const [imageSrc, setImageSrc] = useState(httpSrc || `${process.env.NEXT_PUBLIC_BASE_PATH}/${src}`);
  const [imageError, setImageError] = useState(false)

  if (typeof width === 'number') {
    width = width + 'px'
  }
  if (typeof height === 'number') {
    height = height + 'px'
  }

  const handleError = () => {
    // 当图片加载失败时，设置回退图片
    setImageSrc("/app/nodata.png");
    setImageError(true)
  };

  useEffect(()=>{
    setImageSrc(httpSrc || `${process.env.NEXT_PUBLIC_BASE_PATH}/${src}`)
  }, [httpSrc, src])

  return <img src={imageSrc} className={className} onClick={onClick} style={{ 
    width: width, 
    height: height, 
    objectFit: "cover", 
    border: imageError ? '1px solid #eee' : '',
    ...style 
  }} onError={handleError} />
}

export default ImageComponent