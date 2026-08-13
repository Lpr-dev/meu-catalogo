function ProdutoCard({nome,preco,imagem,descricao}){
    return (
        <div>
            <h2>{nome}</h2>
            <p>  Preço: R$ {preco}</p>
            <img src={imagem} alt="foto da camisa"/>
            <p>Descrição:{descricao}</p>

        </div>
        
    );
 }

  

export default ProdutoCard;