
{/* importando css p. estilizar a página */}
import { useState } from "react"

function App() {
  
  {/* importando useState p. monitar o que os usuários estão digitando. */}
const [nome, setNome] = useState("");
const [telefone, setTelefone] = useState("");
const [endereco, setEndereco] = useState("");

{/* realiza verificação se os campos estão preenchidos */}
const [messagem, setMensagem] = useState("messagem");

{/* função p. gerar alerta em tela caso campos não estejam preenchidos */}
function verificaCampos(e){  {/* e = evento  serve para não cair na configuração 
  padrão e com isso apresentar a mensagem na tela*/}
  e.preventDefault()
  
  {/* verificando se os campos estão vazios */}
  if(nome ==""){
    setMensagem("Digite o Nome");
  }

  if(telefone ==""){
    setMensagem("Digite o Telefone");
  }

  if(endereco ==""){
    setMensagem("Digite o Endereço");
  }
}
  
  return (
    <div> {/* topo da página e adicionando imagem*/}
      <header className="nav">
        <img className="logo"src="/Autometrik-logo.png" alt="" />
        <img src="/shop-car.png" alt="" />
      </header> 

      {/* Formulário p. receber os campos */}
      <div className="ctx-principal">
        <form className="form-1">
          <h1>Pedidos</h1>

          {/* Nome campos e cx. de texto */}
          <div className="item-input">
            <label>Nome:</label>
            <input type="text" placeholder="Nome" 
            value={nome} onChange={e => setNome (e.target.value)}/>
          </div>

          <div className="item-input">
            <label>Telefone:</label>
            <input type="text" placeholder="Telefone" 
            value={telefone} onChange={e => setTelefone (e.target.value)}/>
          </div>

          <div className="item-input">
            <label>Endereco:</label>
            <input type="text" placeholder="Endereco" 
            value={endereco} onChange={e => setEndereco (e.target.value)}/>
          </div>

          {/* adicionando botão */}
          <button onClick={verificaCampos}>Enviar</button>

          <h3> {messagem} </h3>
                      

        </form>
        {/* adicionando imagem */}
        <img src="/pizza.png" className="img-principal" alt="" />
      </div>
    </div>

  )
}

export default App
