import Carte from "./Carte.jsx";
import {members} from "../data/members.js"
import Avatar from "./Avatar.jsx";

export default function ListeMembres({membres} = members) {

    return (
        <div className={"liste-membres"}>
            {
                membres.map((membre) =>{
                    return(
                        <Carte key={membre.id}>
                            <div className={"membre-header"}>
                                <Avatar {...membre}/>
                            </div>
                            <div className={"membre-info"}>
                                <Salut {...membre}/>
                            </div>
                        </Carte>
                    )
                })
            }
        </div>
    )
}