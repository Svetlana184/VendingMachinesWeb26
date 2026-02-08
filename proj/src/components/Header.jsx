import { Link } from 'react-router-dom';
import logo from "../assets/Logo.png";
import { useTranslation } from 'react-i18next';

const Header = () => {
  const {t, i18n} = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };


  return (
    <header 
    style={{
      width: '100vw',
      height: '10vh',
      display: 'flex', 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      boxShadow: '0px 0px 10px rgba(0,0,0,0.5)'}}>
        <Link to="/" id='my-logo'>
         <img style={{width: '200px'}} src={logo} alt=""></img>
        </Link>
      <ul
      style={{
      height: '100%',
      width: '50%',
      display: 'flex', 
      flexDirection: 'row', 
      alignItems: 'center', 
      listStyle: 'none',
      justifyContent: 'space-around'}}>
        <li>
          <Link id='my-machines' style={{ color: 'black', textDecoration: 'none' }} to="/ta">
            {t("vendingMachines")}
          </Link>
        </li>
        <li>
          <Link id='my-maintenances' style={{ color: 'black', textDecoration: 'none' }} to="/working">
            {t("maintenanceCalendar")}
          </Link>
        </li>
        <li>
          <Link id='my-schedule' style={{ color: 'black', textDecoration: 'none' }} to="/maintenances">
            {t("workSchedule")}
          </Link>
        </li>
         <li>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button id='ru-btn'
              onClick={() => changeLanguage('ru')}
              style={{
                padding: '5px 10px',
                border: i18n.language === 'ru' ? '2px solid #007bff' : '1px solid #ccc',
                background: i18n.language === 'ru' ? '#007bff' : 'white',
                color: i18n.language === 'ru' ? 'white' : 'black',
                cursor: 'pointer',
                borderRadius: '4px'
              }}
            >
              RU
            </button>
            <button id='en-btn'
              onClick={() => changeLanguage('en')}
              style={{
                padding: '5px 10px',
                border: i18n.language === 'en' ? '2px solid #007bff' : '1px solid #ccc',
                background: i18n.language === 'en' ? '#007bff' : 'white',
                color: i18n.language === 'en' ? 'white' : 'black',
                cursor: 'pointer',
                borderRadius: '4px'
              }}
            >
              EN
            </button>
          </div>
        </li>
      </ul>
    </header>
  )
}

export default Header