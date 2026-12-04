export default function Avatar({prenom, avatar}) {
const contenu = avatar || prenom?.charAt(0).toUpperCase() || 'pas de prenom'; /* mettre le ? comme ça, ça marche que si y'a un prenom*/

    return (
        <div className={"avatar"}>
            {contenu}
        </div>
    );
}