import { Link } from "react-router-dom";
import styles from "./cabecalho.module.css";


export default function Cabecalho() {
    return (
        <>
        <div className={styles.banner}>
        <Link to='/' className={styles.link}>Página Inicial</Link>
        <Link to='/sobre' className={styles.link}>Sobre</Link>
        <Link to='/jogos' className={styles.link}>Jogos</Link>
        </div>
        </>
    );
}