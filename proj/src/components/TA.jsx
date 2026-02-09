import {useRef} from 'react'
import * as XLSX from 'xlsx';
import { useTranslation } from 'react-i18next';

const TA = () => {
  const {t} = useTranslation();

   const fileRef = useRef();

  const handleUpload = async (e) => {
  const file = e.target.files[0];
  
  if (file.name.endsWith('.csv')) {
    const text = await file.text();
    console.log('CSV текст:', text.substring(0, 200));
    
    const lines = text.split('\n');
    const headers = lines[0].split(',');
    const json = lines.slice(1)
      .filter(line => line.trim())
      .map(line => {
        const values = line.split(',');
        const obj = {};
        headers.forEach((header, i) => {
          obj[header.trim()] = values[i] ? values[i].trim() : '';
        });
        return obj;
      });
    alert(`CSV загружен: ${json.length} записей`);
    const has6Fields = Object.keys(json[0] || {}).length >= 6;
  const hasRequired = ['IdVendingMachine', 'Status', 'SerialNumber']
    .every(field => field in json[0]);
  const allValid = json.every(row => row.IdVendingMachine && row.Status && row.SerialNumber);
  
  if (has6Fields && hasRequired && allValid) {
    alert(`Валидный файл, ${json.length} записей`);
    console.log(json);
    json.map((item)=> {
      console.log(item);
      postMachine(item)
    });
  } else {
    alert('Файл не соответствует требованиям');
  }
  } else {
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    
    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      alert('Файл не содержит данных');
      return;
    }
    
    const json = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
    console.log('Excel/ODS как JSON:', json);

    const has6Fields = Object.keys(json[0] || {}).length >= 6;
  const hasRequired = ['IdVendingMachine', 'Status', 'SerialNumber', 'email', 'name']
    .every(field => field in json[0]);
  const allValid = json.every(row => row.IdVendingMachine && row.Status && row.SerialNumber);
  
  if (has6Fields && hasRequired && allValid) {
    alert(`Валидный файл, ${json.length} записей`);
    console.log(json);
    json.map((item)=> {
      console.log(item);
      postMachine(item)
    });
  } else {
    alert('Файл не соответствует требованиям');
  }
  }
};

const postMachine = async (json) => {
  try{
    const response = await fetch('http://localhost:5299/api/machines/post', {
      method: 'POST', 
        headers: {
          'Content-Type': 'application/json', 
        },
        body: JSON.stringify(json)
    });
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      alert(`Success!`);
    } catch (err) {
      console.log(err.message);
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