import Salut from "./components/Salut.jsx";
import Carte from "./components/Carte.jsx"

export default function App({}) {
    return (
        <div>
            <Salut prenom={"John"} nom={"Doe"} />
            <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} /> {/* Il faut mettre des <div> pour que cette ligne marche | et faut faire comme ça pour les commentaires */}

            <Carte className={'carte-sombre'}>
                <Salut prenom={"John"} nom={"Doe"} />
                <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} />
            </Carte>

        </div>
    )
}