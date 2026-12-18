import styled from "styled-components"

export const Main = styled.main`
    font-family: sans-serif;
`
export const Titulo = styled.div`
    text-align: center;
    color: #2b69db;
`
export const Cabecalho = styled.header`
    background-color: #2b69db;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
`
export const ListaProdutos = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0 auto;
`
export const Produto = styled.li`
    display: flex;
    flex-direction: column;
    width: 30rem;
    align-items: center;
    margin-right: 30px;
    margin-bottom: 10px;
    border: 2px solid black;
`
export const DivisaoInferior = styled.div`
    display: flex;
    flex-direction: row;
    gap: 10px;
`

export const BotaoCarrinho = styled.button`
 padding: 10px 16px;
 border: none;
 background-color: ${({$adicionado}) => ($adicionado ? "#198754" : "#6c757d")};
 color: white;
 border-radius: 4px;
 cursor: pointer;
 margin-bottom: 10px;
`




