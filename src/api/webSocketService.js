// [수정된 코드]
import { Client } from '@stomp/stompjs'; // <--- Stomp.over 대신 Client 클래스 사용
import * as SockJS from 'sockjs-client';

const WEBSOCKET_URL = 'http://localhost:8081/ws'; // 백엔드 WebSocket 엔드포인트

let stompClient = null;

export const connect = (onMessageReceived) => {
    // 이미 연결 중이라면 중복 연결 방지
    if(stompClient && stompClient.active) { // stompClient.connected 대신 stompClient.active 사용
        console.log("Already connected");
        return;
    }

    // 1. Client 객체 생성
    stompClient = new Client({
        // WebSocket Factory 설정: SockJS 인스턴스를 반환하도록 설정
        webSocketFactory: () => {
            return new SockJS(WEBSOCKET_URL);
        },

        // 연결 시점 정의: 브로커(백엔드) 연결 성공 시 실행
        onConnect: (frame) => {
            console.log('Connected: ' + frame);

            // 2. /topic/logs 채널 구독
            // 구독 결과는 Disposable 인터페이스를 반환하며, 구독 취소 시 사용됩니다.
            stompClient.subscribe('/topic/logs', (message) => {
                // 메시지를 받으면 콜백 함수 실행
                onMessageReceived(message.body);
            });
        },

        // 연결 실패 또는 에러 발생 시 처리
        onStompError: (frame) => {
            console.error('Broker reported error: ' + frame.headers['message']);
            console.error('Additional details: ' + frame.body);
        },
        
        // 연결 끊김 처리 (재연결 로직 추가 가능)
        onWebSocketClose: (event) => {
            console.log('WebSocket connection closed.', event);
        },

        // 디버그 로깅 설정 (필요 없으면 제거 가능)
        // debug: (str) => {
        //     console.log(new Date(), str);
        // }
    });

    // 3. 클라이언트 활성화 (연결 시작)
    stompClient.activate();
};

export const disconnect = () => {
    if(stompClient && stompClient.active) {
        stompClient.deactivate().then(() => { // deactivate는 Promise를 반환
            console.log("Disconnected.");
        }).catch((error) => {
             console.error("Disconnection failed:", error);
        });
    }
};