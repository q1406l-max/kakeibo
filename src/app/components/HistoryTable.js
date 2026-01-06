"use client"
import styles from '../css/HistoryTabule.module.css'; // 自分専用のCSSを読み込む

export default function HistoryTable({ history, onDelete }) {
  if (history.length === 0) {
    return <p style={{textAlign: 'center', color: '#9ca3af', marginTop: '2rem'}}>履歴がありません</p>;
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>日付</th>
            <th>費目</th>
            <th>内容</th>
            <th>金額</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>
                <span className={`${styles.badge} ${
                  item.category === '固定費' ? styles.badgeFixed :
                  item.category === '教育費' ? styles.badgeEdu : styles.badgeVariable
                }`}>
                  {item.category}
                </span>
              </td>
              <td>{item.item}</td>
              <td style={{fontWeight: 'bold'}}>¥{Number(item.amount).toLocaleString()}</td>
              <td>
                <button className={styles.deleteButton} onClick={() => onDelete(item.id)}>
                  ×
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}