import { useEffect, useState } from "react"
import Friend from "./Friend";

export default function Friends() {
    const [friends, setFriends] = useState([]);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setFriends(data))
    }, [])
    const friendsStyle = {
        border: '2px solid green',
        padding: '10px',
        margin: '10px',
        borderRadius: '10px'
    }
    return (
        <div style={friendsStyle}>
            <h3>Friends: {friends.length} </h3>
            {
                friends.map(friend =>
                    <Friend
                        friend={friend}
                        friendStyle={friendsStyle}>
                    </Friend>)
            }
        </div>
    )
}