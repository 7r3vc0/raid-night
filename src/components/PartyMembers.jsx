export default function PartyMembers({submissions}) {
    if (submissions.length === 0) {
        return <p>No party member yet. Form the raid!</p>;
    }

    return (
        <section>
            <h2>Party Members</h2>
            <ul>
                {submissions.map(member => (
                    <li key={member.id}>{member.name}</li>
                ))}
            </ul>
        </section>
    );
}