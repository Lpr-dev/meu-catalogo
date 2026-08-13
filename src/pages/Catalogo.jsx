import "../App.css";
import ProdutoCard from "../components/ProdutoCard";
import camisaImg from "../assets/camisa.jpg";
import calçaImg from "../assets/calça.jpeg";
import boneImg from "../assets/bone.webp";
import { useState, useEffect } from "react";


function Catalogo() {
  const [produtos, setProdutos] = useState([
    {
      nome: "Camisa",
      preco: 25.99,
      imagem: camisaImg,
      descricao: " Algodão Peruano",
    },
    {
      nome: "Calça",
      preco: 49.9,
      imagem: calçaImg,
      descricao: "  Calça com elastano",
    },
    { nome: "Boné", preco: 79.9, imagem: boneImg, descricao: "  Boné" },
  ]);

  const [novoProduto, setNovoProduto] = useState({
    nome: "",
    preco: "",
    descricao: "",
  });

    const [buscando,setBuscando] = useState(true);
    
    useEffect (() =>{
      setTimeout(()=>{
        setBuscando(false);
      },2000);
    },[]);

  function handleSubmit(e) {
    e.preventDefault();

    setProdutos([...produtos, novoProduto]);
    setNovoProduto({ nome: "", preco: "", descricao: "" });
  }

  return (
    <div>
      <h1>Catálogo de Produtos</h1>
      <form onSubmit ={handleSubmit}>
     
     <input
        type="text"
        value={novoProduto.nome}
        onChange={(e) =>
          setNovoProduto({ ...novoProduto, nome: e.target.value })
        }
      />

      <input
        type="number"
        value={novoProduto.preco}
        onChange={(e) =>
          setNovoProduto({ ...novoProduto, preco: e.target.value })
        }
      />
      <input
        type="text"
        value={novoProduto.descricao}
        onChange={(e) =>
          setNovoProduto({ ...novoProduto, descricao: e.target.value })
        }
      />

      <button type="submit">Adicionar Produto</button>
    </form>





    {buscando ? (
  <p>Carregando...</p>
) : (
  produtos.map((produto, index) => (
    <ProdutoCard 
      key={index}
      nome={produto.nome}
      preco={produto.preco}
      imagem={produto.imagem}
      descricao={produto.descricao}
    />
  ))
)}
    </div >
  );
}

 export default Catalogo;
 