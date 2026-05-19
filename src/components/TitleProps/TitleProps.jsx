import "./TitleProps.css";

const TitleProps = ({ descricao, cor }) => {
    return (
        <div>
            <h2 style={{ color: cor }}>
                A disciplina de {descricao} você vai aprender o Framework React
            </h2>
        </div>
    );
}

export default TitleProps;