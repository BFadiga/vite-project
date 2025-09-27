import Cabecalho from "../../components/cabecalho/cabecalho";
import React from 'react'
import styles from './sobre.module.css';



export default function Sobre (){
    return (
        <>
        <Cabecalho />
        <div className={styles.sobre}>
        <h1>Sobre</h1>
        <span>Página teste dedicada para listar alguns arcos de Dragon Ball. A arte é feita por uma misteriosa artista comissionada nos anos 70-90 que trabalhava na empresa de animação que cuidava de Dragon Ball, cuja identidade nunca foi revelada, mas seu talento fala por si próprio.</span>
        </div>
        <div className={styles.second}>
        <span>Feito por Bruno Martins Fadiga!</span>
        </div>
        </>
    );
}