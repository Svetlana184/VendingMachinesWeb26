import {useRef} from 'react'
import { useTranslation } from 'react-i18next';

const TA = () => {
  const {t} = useTranslation();

   const fileRef = useRef();

  const handleUpload = async (e) => {
    // const [headers, values] = (await e.target.files[0].text()).split('\n').filter(Boolean);
    // postMachine(Object.fromEntries(
    //   headers.split(';').map((h, i) => [h.trim(), values.split(';')[i]?.trim()])
    // ));
    const [headers, values] = (await e.target.files[0].text()).split('\n').filter(Boolean);
    postMachine(Object.fromEntries(headers.split(';').map((h, i)=>
      [h.trim(), values.split(';')[i]?.trim()])));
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