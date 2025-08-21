export const UserCard = ({ username }: { username?: string }) => {
    return (
        <div style={{ border: "1px solid red", padding: 20 }}>
            <div>username: {username ?? "anonymous"}</div>
        </div>
    );
};
