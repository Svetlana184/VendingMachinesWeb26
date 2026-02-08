import React, {useRef} from 'react'
import * as XLSX from 'xlsx';
import { useTranslation } from 'react-i18next';

const TA = () => {
  const {t} = useTranslation();

   const fileRef = useRef();

  const handleUpload = async (e) => {
  const file = e.target.files[0];
  const data = await file.arrayBuffer();
  const json = XLSX.utils.sheet_to_json(XLSX.read(data).Sheets[0]);
  console.log(json);
  
  // Проверки
  const has6Fields = Object.keys(json[0] || {}).length >= 6;
  const hasRequired = ['IdVendingMachine', 'Status', 'SerialNumber', 'email', 'name']
    .every(field => field in json[0]);
  const allValid = json.every(row => row.IdVendingMachine && row.Status && row.SerialNumber);
  
  if (has6Fields && hasRequired && allValid) {
    alert(`Валидный файл, ${json.length} записей`);
    console.log(json);
  } else {
    alert('Файл не соответствует требованиям');
  }
};

  return (
    <div
    style={{
        width: '100%',
        height: '80vh',
        textAlign: 'center',
        fontSize: '20px',
        marginTop: '20vh'
    }}
    >
      <h1>{t("taInfo")}</h1>
      <input 
        type="file" 
        ref={fileRef}
        accept=".xlsx,.csv" 
        onChange={handleUpload}
      />
    </div>
  );
}

export default TA