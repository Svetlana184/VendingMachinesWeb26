import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          "vendingMachines": "Vending machines",
          "maintenanceCalendar": "Maintenance calendar",
          "workSchedule": "Work schedule",
          "welcome": "Welcome to our service",
          "taInfo": "Upload information about vending machine",
          "allUsers": "Browse all employees",
          "singleUser": "Browse for one employee",
          "allMachines": "Browse all machines",
          "singleMachine": "Browse for one machine"
        }
      },
      ru: {
        translation: {
          "vendingMachines": "Торговые автоматы",
          "maintenanceCalendar": "Календарь обслуживания",
          "workSchedule": "График работ",
          "welcome": "Добро пожаловать в наш сервис",
          "taInfo": "Загрузите информацию о торговом автомате",
          "allUsers": "Отобразить для всех сотрудников",
          "singleUser": "Отобразить для одного сотрудника",
          "allMachines": "Отобразить для всех аппаратов",
          "singleMachine": "Отобразить для одного аппарата"
        }
      }
    },
    fallbackLng: 'en',
  });

export default i18n;