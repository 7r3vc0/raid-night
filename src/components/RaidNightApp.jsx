import { useState } from "react";
import RaidForm from "./RaidForm";
import PartyMembers from "./PartyMembers";

const initialClasses = ["Fighter", "Wizard", "Rouge", "Cleric", "Bard", "Barbarian"];

export default function RaidNightApp() {
    const [availableClasses, setAvailableClasses] = useState(initialClasses);
    const [submissions, setSubmissions] = useState([]);

    function handleAddSubmission(newSubmission) {
        setSubmissions(prevSubs => 
            [...prevSubs, 
                {...newSubmission,
                     id: crypto.randomUUID(), //unique id for keys}])
                },
        ]);

        //remove picked class from availability
        setAvailableClasses(prevClasses => 
            prevClasses.filter(cls => cls !== newSubmission.class)
        );
    } 

    return (
        <main>
            <h1>Raid Night RSVP</h1>
            <RaidForm
                availableClasses={availableClasses}
                onAddSubmission={handleAddSubmission}             
            />
            <PartyMembers submissions={submissions} />
        </main>
    );
}