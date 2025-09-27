import Cabecalho from "../../components/cabecalho/cabecalho";   
import React from 'react'
import Sagas from '../../components/Sagas/sagas';
import styles from './jogos.module.css';

export default function Jogos(){
    return(
        <>
        <Cabecalho />
        <div>
        <Sagas />
        </div>
        </>
    );
}