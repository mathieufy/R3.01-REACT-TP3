export default function Salut({prenom, nom, ville}) {

     if(ville === undefined)
        return (
            <p>Bonjour {prenom} {nom}. Bienvenue au ReactCamp !</p>
        )
    return(
        <p>Bonjour {prenom} {nom} en direct de {ville}. Bienvenue au ReactCamp !</p>
    )

}