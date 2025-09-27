import React from 'react'
import Cabecalho from '../../components/cabecalho/cabecalho';

export default function Index() {
    return (
        <>
            <Cabecalho />
            <div>
                <h1>Bem-vindo ao site!</h1>
            </div>
            <div>
                <span>No cabeçalho estão as outras páginas do site!</span>
            </div>
        </>
    );
}