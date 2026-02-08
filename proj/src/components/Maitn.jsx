import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const localizer = momentLocalizer(moment);

const Maitn = () => {
  const {t} = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState('week'); 

  const myEventsList = [
  {
    id: 0,
    title: 'Не работает модем',
    allDay: true,
    start: new Date(2026, 1, 0),
    end: new Date(2026, 1, 1),
  },
  {
    id: 1,
    title: 'Зависла сессия оплаты',
    start: new Date(2026, 1, 7),
    end: new Date(2026, 1, 10),
  },
  {
    id: 2,
    title: 'Протечка в отсеке с напитками',
    start: new Date(2026, 1, 15, 10, 0, 0),
    end: new Date(2026, 1, 15, 12, 0, 0),
  },
];

  return (
    <div style={{height: 'auto', width: '50vw'}}>
      <div style={{ marginTop: '2vh', marginLeft: '2vh', display: 'flex', gap: '3vw'}}>
        <button 
        style={{backgroundColor: 'white', 
        borderRadius: '6px', 
        border: '2px grey solid',
        padding: '10px 20px',
        cursor: 'pointer'}}>
          {t("allUsers")}
        </button>
        <button 
        style={{backgroundColor: 'white', 
        borderRadius: '6px', 
        border: '2px grey solid',
        padding: '10px 20px',
        cursor: 'pointer'}}>
          {t("singleUser")}
        </button>
      </div>
      <div style={{ height: '68vh', width: '50vw', marginTop: '3vh' }}> 
        <Calendar
          localizer={localizer}
          events={myEventsList}
          startAccessor="start" 
          endAccessor="end"
          date={currentDate}
          onNavigate={setCurrentDate}
          view={currentView} 
          onView={setCurrentView}
          defaultDate={new Date()}
          views={['week', 'day']} 
        />
      </div>
      <button
      style={{backgroundColor: 'white', 
        borderRadius: '6px', 
        border: '2px grey solid',
        padding: '10px 20px',
        cursor: 'pointer',
        marginTop: '2vh', 
        marginLeft: '2vh'}}
      >Сформировать расписание</button>
    </div>
    
  );
}

export default Maitn