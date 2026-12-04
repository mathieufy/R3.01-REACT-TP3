export default function Avatar({prenom}) {
const contenu = prenom?.charAt(0).toUpperCase() || 'pas de prenom'; /* mettre le ? comme ça, ça marche que si y'a un prenom*/

    return (
        <div className={"avatar"}>
            {contenu}
        </div>
    );
}