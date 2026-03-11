// src/pages/AccessMonitor.js

import React, { useState, useEffect } from 'react';
import * as webSocketService from '../api/webSocketService'; // WebSocket 서비스
import * as userApi from '../api/userApi'; // 인증 API

const AccessMonitor = () => {
    const [logs, setLogs] = useState([]);
    const [nfcId, setNfcId] = useState('');
    const [status, setStatus] = useState('대기 중...');

    // 1. WebSocket 연결 및 로그 수신
    useEffect(() => {
        // 백엔드로부터 메시지를 수신했을 때 실행되는 콜백 함수
        const onMessageReceived = (messageBody) => {
            const newLog = JSON.parse(messageBody);
            
            // 새 로그를 상태의 가장 앞에 추가 (최신 로그가 위에 오도록)
            setLogs(prevLogs => [newLog, ...prevLogs]); 
        };

        // WebSocket 연결 시도
        webSocketService.connect(onMessageReceived); 

        // 컴포넌트가 언마운트될 때 WebSocket 연결 해제
        return () => {
            webSocketService.disconnect();
        };
    }, []);

    // 2. 인증 Mocking 요청 처리
    const handleVerify = async (e) => {
        e.preventDefault();
        setStatus('인증 요청 중...');
        try {
            const response = await userApi.mockVerifyAccess(nfcId); // POST /api/auth/verify 호출
            const result = response.data.message; // 백엔드에서 전달받은 메시지 (SUCCESS / DENIED)
            
            setStatus(`인증 완료: ${result}`);
            
            // 인증 결과가 성공/실패이든, 로그는 WebSocket으로 수신될 것임
        } catch (error) {
            console.error('인증 요청 오류:', error);
            setStatus(`인증 실패: ${error.message}`);
        }
    };

    return (
        <div style={{ padding: '20px', display: 'flex' }}>
            {/* 왼쪽: 인증 테스트 패널 */}
            <div style={{ flex: 1, paddingRight: '20px', borderRight: '1px solid #ccc' }}>
                <h2>인증 시연 (NFC/QR Mock)</h2>
                <form onSubmit={handleVerify} style={{ marginBottom: '20px' }}>
                    <input 
                        type="text"
                        value={nfcId}
                        onChange={(e) => setNfcId(e.target.value)}
                        placeholder="NFC/QR ID 입력 (예: 111)"
                        required
                    />
                    <button type="submit">인증 요청</button>
                </form>
                <p><strong>상태:</strong> <span style={{ color: status.includes('SUCCESS') ? 'green' : 'red' }}>{status}</span></p>

                {/* 팁: 성공 케이스를 위해 방금 등록한 NFC ID를 사용하세요! */}
                <p style={{ marginTop: '30px', fontSize: '14px', color: '#666' }}>
                    💡 **팁:** 사용자 관리에서 등록한 NFC/QR ID를 입력하면 'SUCCESS' 로그가, <br/>
                    등록되지 않은 ID를 입력하면 'DENIED' 로그가 수신됩니다.
                </p>
            </div>

            {/* 오른쪽: 실시간 로그 모니터링 */}
            <div style={{ flex: 2, paddingLeft: '20px' }}>
                <h2>실시간 출입 로그</h2>
                <div style={{ height: '500px', overflowY: 'scroll', border: '1px solid #eee', padding: '10px' }}>
                    {logs.length === 0 ? (
                        <p>로그를 기다리는 중...</p>
                    ) : (
                        logs.map((log, index) => (
                            <div key={index} style={{ marginBottom: '10px', padding: '5px', borderBottom: '1px dotted #ddd', backgroundColor: log.isSuccess ? '#e8ffe8' : '#ffe8e8' }}>
                                <strong>[{log.timestamp}]</strong><br/>
                                사용자: {log.userName} ({log.nfcQrId})<br/>
                                결과: <span style={{ color: log.isSuccess ? 'green' : 'red' }}>{log.isSuccess ? 'SUCCESS (승인)' : 'DENIED (거부)'}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AccessMonitor;