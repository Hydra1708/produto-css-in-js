import { useState } from 'react';
import imagemPadrao from '../assets/imagem-padrao.png';
import { Produto, DivisaoInferior, BotaoCarrinho } from "./styles"

function ProdutoCard() {

    const [adicionado, setAdicionado] = useState(false)

    function handleAdicionar(){
        setAdicionado(!adicionado);
    }

    return (
            <Produto>
                <h1>Nome: Camisa Branca</h1>
                <p>Descrição: Uma camisa branca para você</p>
                <img 
                src="https://images.tcdn.com.br/img/img_prod/275189/180_camisa_branca_100_poliester_30_1_tamanho_m_unidade_414_1_20191216172157.jpg"
                alt='Camisa Branca'
             ></img>
                <DivisaoInferior>
                    <p>Preço: R$10,00</p>
                    <BotaoCarrinho onClick={handleAdicionar} $adicionado={adicionado}>Adicionar ao Carrinho</BotaoCarrinho>
                </DivisaoInferior>
            </Produto>
    )
}

export default ProdutoCard;