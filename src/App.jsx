import Salut from "./components/Salut.jsx";
import Carte from "./components/Carte.jsx"
import FicheMembre from "./components/FicheMembre.jsx";
import ListeMembres from "./components/ListeMembres.jsx";

export default function App({}) {
    return (
        <div>
            <Salut prenom={"John"} nom={"Doe"} />
            <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} /> {/* Il faut mettre des <div> pour que cette ligne marche | et faut faire comme ça pour les commentaires */}

            <Carte className={'carte-sombre'}>
                <Salut prenom={"John"} nom={"Doe"} />
                <Salut prenom={"Jane"} nom={"Doe"} ville={"Las Vegas"} />
            </Carte>

            <FicheMembre membre={
                             {
                                 prenom: "john",
                                 nom: "Doe",
                                 age: 33,
                                 ville: "Miami",
                                 email: "john@doe.com"
                             }
                         }/>

            <ListeMembres membres = {members} />

        </div>
    )
}