import { Tag } from 'antd';
import styles from './index.less';

interface Props {
  tags: {
    id: number;
    name: string;
    count: number;
  }[];
}

export default function TagCloud({ tags }: Props) {
  return (
    <div className={styles.container}>
      {tags.map((tag) => (
        <Tag key={tag.id} className={styles.tag}>
          #{tag.name}
          <span className={styles.count}>
            {tag.count}
          </span>
        </Tag>
      ))}
    </div>
  );
}