import { useTranslation } from 'react-i18next'

const Home = () => {
    const {t} = useTranslation();
  return (
    <div
    style={{
        width: '100%',
        height: '80vh',
        textAlign: 'center',
        fontSize: '30px',
        marginTop: '20vh'
    }}
    ><h1>{t("welcome")}</h1></div>
  )
}

export default Home