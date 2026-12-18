import ProdutoCard from "./components/ProdutoCard.jsx"
import { Cabecalho, ListaProdutos, Titulo, Main } from './components/styles.jsx';
function App() {

  return (
    <Main>
      <Cabecalho>
        <h1>Loja de Exemplo</h1>
      </Cabecalho>

      <ListaProdutos>
        <Titulo>
        <h3>
          Lista de Produtos
        </h3>
        </Titulo>
        <div>
        <ul>
          <ProdutoCard>
            
          </ProdutoCard>
        </ul>
        </div>
      </ListaProdutos>
    </Main>
  )
}

export default App
