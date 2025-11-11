export default function Friend({ friend, friendStyle }) {
    const { name, username, email } = friend;
    return (
        <div style={{ ...friendStyle, backgroundColor: '#1E1E1E' }}>
            <h3>Name: {name} </h3>
            <p>Username: {username} </p>
            <p>Email: {email} </p>

        </div>
    )
}