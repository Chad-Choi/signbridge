import React from "react";

const UserTable = ({users, onEdit, onDelete}) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NFC/QR ID</th>
                    <th>이름</th>
                    <th>직책</th>
                    <th>관리</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.nfcQrId}</td>
                        <td>{user.name}</td>
                        <td>{user.position}</td>
                        <td>
                            {/* onEdit, onDelete 함수는 부모 컴포넌트(UserManagement)에서 처리*/}
                            <button onClick={() => onEdit(user)}>수정</button>
                            <button onClick={() => onDelete(user.id)}>삭제</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default UserTable;