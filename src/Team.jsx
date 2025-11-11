import { useState } from "react"

export default function Team() {
    const [team, setTeam] = useState(11);
    const handleAdd = () => {
        const newPlayer = team + 1;
        setTeam(newPlayer);
    }
    const handleRemove = () => {
        const newPlayer = team - 1;
        setTeam(newPlayer);
    }
    const TeamStyle = {
        border: '2px solid purple',
        margin: '15px',
        padding: '15px',
        borderRadius: '15px'
    }
    return (
        <div style={TeamStyle}>
            <h3>Players: {team}</h3>
            <button onClick={handleAdd}>Add Player</button>
            <button onClick={handleRemove}>Remove Player</button>
        </div>
    )
}