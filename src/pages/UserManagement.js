import React, {useState, useEffect, useCallback} from 'react';
import * as userApi from '../api/userApi' // 이전에 만들어 둔 api 함수
import UserTable from '../components/UserTable';

const initialFormState = {nfcQrId: '', name: '', position: ''};

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState(initialFormState);
    const [isEditing, setIsEditing] = useState(false);
    const [currentUserId, setCurrentUserId] = useState(null);

    // READ: 사용자 목록 불러오기
    const fetchUsers = useCallback(async () => {
        try {
            const response = await userApi.getAllUsers(); // GET /api/users 호출
            setUsers(response.data);
        } catch (error) {
            console.error('사용자 로딩 실패: ', error);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // CREATE / UPDATE: 사용자 등록 및 수정 처리
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if(isEditing) {
                // UPDATE: 수정 api 호출 (PUT /api/users/{id})
                await userApi.updateUser(currentUserId, formData);
                alert('사용자 정보가 수정되었습니다.');
            } else {
                await userApi.createUser(formData);
                alert('사용자가 등록되었습니다.');
            }

            setFormData(initialFormState);
            setIsEditing(false);
            setCurrentUserId(null);
            fetchUsers();

        } catch (error) {
            console.error('데이터 처리 실패: ', error);
            alert(`오류 발생: ${error.response?.data||error.message}}`);
        }
    };

    // DELETE: 사용자 삭제 처리
    const handleDelete = async (id) => {
        if(window.confirm('정말 삭제 하시겠습니까?')) {
            try {
                await userApi.deleteUser(id); // DELETE /api/users/{id} 호출
                alert('사용자가 삭제 되었습니다.');
                fetchUsers();
            } catch (error) {
                console.error('삭제 실패: ', error);
            }
        }
    };

    // EDIT: 수정 모드 활성화
    const handleEdit = (user) => {
        setIsEditing(true);
        setCurrentUserId(user.id);
        setFormData({
            nfcQrId: user.nfcQrId,
            name: user.name,
            position: user.position,
        });
    };

    // 폼 입력값 변경 처리
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    return (
        <div style={{padding: '20px'}}>
            <h2>사용자 관리</h2>
            
            {/* 등록/수정 폼 */}
            <form onSubmit={handleSubmit} style={{marginBottom: '30px', border: '1px solid #ccc', padding: '20px'}}>
                <h3>{isEditing ? '사용자 정보 수정' : '새 사용자 등록'}</h3>
                <input name='name' value={formData.name} onChange={handleChange} placeholder='이름' required />
                <input name='nfcQrId' value={formData.nfcQrId} onChange={handleChange} placeholder='NFC/QR ID (인증키)' required />
                <input name='position' value={formData.position} onChange={handleChange} placeholder='직책 (예: 개발팀)' />
                <button type='submit'>{isEditing ? '수정 완료' : '등록'}</button>
                {isEditing && (<button type='button' onClick={() => {
                    setIsEditing(false); setFormData(initialFormState);
                }}>취소</button>)}
            </form>

            {/* 사용자 목록 테이블 */}
            <h3>등록된 사용자 목록</h3>
            <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
    );
};

export default UserManagement;