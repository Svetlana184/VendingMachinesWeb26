import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const localizer = momentLocalizer(moment);

const Working = () => {
  const {t} = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState('week');
  const [myEventsList, setMyEventList] = useState([]);

  useEffect(() => {
  fetch('http://localhost:5299/api/machines')
    .then((response) => response.json()) 
    .then((json) => {
      console.log('Полученные данные с сервера:', json); 
      
      const evs = json.map((item, index) => ({
        id: index,
        title: "плановая работа",
        allDay: true,
        start: item.NextMaintenanceDate, 
        end: item.NextMaintenanceDate
      }));
      
      console.log('Созданные события:', evs); 
      setMyEventList(evs);
    })
    .catch((error) => console.error('Ошибка:', error));
}, []);
const CustomEvent = ({ event }) => {
  return (
    <div style={{
      backgroundColor: 'red',
      padding: '2px 5px',
      borderRadius: '3px',
      color: 'white',
      fontSize: '12px',
      height: '100%',
      overflow: 'hidden'
    }}>
      <strong>{event.title}</strong>
      {event.description && (
        <div style={{ fontSize: '10px' }}>{event.description}</div>
      )}
    </div>
  );
};

    return (
      <div style={{maxWidth:'100vw'}}>
        <div style={{ marginTop: '6vh', marginLeft: '2vh', display: 'flex', gap: '3vw'}}>
          <button 
          style={{backgroundColor: 'white', 
          borderRadius: '6px', 
          border: '2px grey solid',
          padding: '10px 20px',
          cursor: 'pointer'}}>
            {t("allMachines")}
          </button>
          <button 
          style={{backgroundColor: 'white', 
          borderRadius: '6px', 
          border: '2px grey solid',
          padding: '10px 20px',
          cursor: 'pointer'}}>
            {t("singleMachine")}
          </button>
        </div>
        <div style={{ height: '80vh', marginTop: '6vh' }}> 
          <Calendar
            localizer={localizer}
            events={myEventsList}
            startAccessor="start"
            endAccessor="end"
            defaultDate={new Date()}
            date={currentDate}
            onNavigate={setCurrentDate}
            view={currentView}
            onView={setCurrentView}
            views={['month', 'week']}
            components={{
              event:CustomEvent
            }}
          />
        </div>
      </div>
      
    );
}

export default Working