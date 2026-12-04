import Salut from "./components/Salut.jsx";

export default function App({}) {
    return (
        <div>
            <Salut prenom={"John"} nom={"Doe"} />
            <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} /> {/* Il faut mettre des <div> pour que cette ligne marche | et faut faire comme ça pour les commentaires */}
        </div>
    )
}