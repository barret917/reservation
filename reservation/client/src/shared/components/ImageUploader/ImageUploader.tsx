import { Button, Upload, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { uploadToCloudinary } from '@/shared/utils/uploadToCloadinary'; 
import { RcFile } from 'antd/es/upload';
import type { UploadRequestOption } from 'rc-upload/lib/interface';

type Props = {
  onUpload: (url: string) => void;
};

export const ImageUploader = ({ onUpload }: Props) => {

  const handleUpload = async (options: UploadRequestOption) => {
    const file = options.file as RcFile;

    try {
      const transformedUrl = (await uploadToCloudinary(file)).replace(
        '/upload/',
        '/upload/w_768,h_768,q_auto/'
      );
      onUpload(transformedUrl);
      message.success('Изображение загружено!');
      options.onSuccess?.(transformedUrl, options.file); 
    } catch (error) {
      console.error('Не удалось загрузить изображение', error);
      message.error('Ошибка загрузки');
      options.onError?.(new Error('Upload failed'));
    }
  };

  return (
    <StyledUpload
      customRequest={handleUpload}
      listType="picture"
      maxCount={1}
      
    >
      <Button icon={<UploadOutlined />}>Загрузить изображение</Button>
    </StyledUpload>
  );
};

const StyledUpload = styled(Upload)`
  .ant-upload {
    background-color: #2c2c2e;
    padding: 12px;
    border-radius: 8px;
    color: #fff;

    &:hover {
      border-color: #4096ff;
    }
  }

  .ant-upload-list-item-name {
    color: white;
  }
`;
