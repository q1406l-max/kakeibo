"use client";

import { useState, useRef } from 'react';
import styles from './css/kakeibo.module.css'; // appフォルダ内の「css」フォルダを見に行く
import InputForm from './components/InputForm';// appフォルダ内の「components」フォルダを見に行く
import HistoryTable from './components/HistoryTable';

export default function Home() {
  const [history, setHistory] = useState([]);
  const [newItem, setNewItem] = useState({ category: '変動費', item: '', amount: '' });

  // --- useRefによるID管理 ---
  // 初期値を0に設定。この値は画面が更新されてもリセットされません。
  const nextId = useRef(1);

  const handleAdd = () => {
    if (!newItem.item || !newItem.amount) return;

    const record = { 
      id: nextId.current, // 現在のIDを割り当てる
      date: new Date().toLocaleDateString(), 
      ...newItem 
    };

    // IDをインクリメント（次に備える）
    // nextId.currentを書き換えても、画面の再描画は起きないので効率的！
    nextId.current += 1; 

    setHistory([record, ...history]);
    setNewItem({ category: '変動費', item: '', amount: '' });
  };

  return (
    <main>
      <InputForm 
        newItem={newItem} 
        setNewItem={setNewItem} 
        onAdd={handleAdd} 
        styles={styles} 
      />

      <HistoryTable 
        history={history} 
        styles={styles} 
      />
    </main>
  );
}