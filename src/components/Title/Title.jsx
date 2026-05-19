import "./Title.css";

const Title = () => {
    let name = "Joaquim tapa pim";
  return (
    <div className="container">
        <h1 className="title-main">
            Aula 2 - Trabalhando com useState
        </h1>

        <h2 className="subtitle">
            Olá, eu sou {name}, e hoje vamos aprender um pouco sobre o Hook useState
        </h2>
        
        <p className="paragraph">
            o useState é um Hook que permite adicionar estado a componentes funcionais
        </p>

        <p className="paragraph">
            Ele retorna um array com a variável de estado (valor atual) e uma função para atualizá-la, forçando o componente a renderizar novamente quando o valor muda
        </p>

        <img src="./ReactHook.webp" alt="React Hook" className="image-title"/>
    </div>
  );
};

export default Title;