"use client"
// components/InputForm.js
import styles from '../css/InputForm.module.css';

export default function InputForm({ newItem, setNewItem, onAdd }) {
  
  // 入力値が変わった時に実行される関数
  const handleChange = (e) => {
    const { name, value } = e.target;
    // ...newItem で今の状態をコピーしつつ、変わった場所だけ書き換える
    setNewItem({
      ...newItem,
      [name]: name === "amount" ? Number(value) : value
    });
  };

  return (
    <div className={styles.formWrapper}>
      <h3 className={styles.title}>新規入力</h3>
      <div className={styles.inputGroup}>
        
        <div className={styles.field}>
          <label className={styles.label}>カテゴリ</label>
          <select 
            name="category" 
            value={newItem.category} 
            onChange={handleChange}
            className={styles.select}
          >
            <option value="変動費">変動費</option>
            <option value="固定費">固定費</option>
            <option value="教育費">教育費</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>内容</label>
          <input 
            type="text" 
            name="item"
            placeholder="例：食費、習い事など"
            value={newItem.item} 
            onChange={handleChange}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>金額</label>
          <input 
            type="number" 
            name="amount"
            placeholder="0"
            value={newItem.amount} 
            onChange={handleChange}
            className={styles.input}
          />
        </div>

        <button className={styles.addButton} onClick={onAdd}>
          追加する
        </button>
      </div>
    </div>
  );
}