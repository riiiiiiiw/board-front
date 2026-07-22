import axios from "axios";
import { ENDPOINTS, axiosConfig } from "../config";

// axios 인스턴스 생성
const api = axios.create(axiosConfig);

// axios를 사용하려면 npm install axios로 라이브러리 설치

// 전체 게시글 조회
export const getAllBoards = async () => {
    try {
        const response = await api.get(ENDPOINTS.BOARD.LIST);
        // await : 응답이 오기 전까지 코드 실행을 기다리는 키워드
        return response.data;
    } catch (error) {
        console.error("게시글 리스트 조회 오류:", error);
        throw error;
    }
};

// 게시글 등록
export const createBoard = async (boardData) => {
    try {
        // post(ENDPOINT, json) : ENDPOINT로 json 데이터 전송
        const response = await api.post(ENDPOINTS.BOARD.ADD, boardData);
        return response.data;
    } catch (error) {
        console.error("게시글 작성 오류:", error);
        throw error;
    }
};

// 단일 게시글 조회
export const getBoard = async (boardId) => {
    try {
        const response = await api.get(ENDPOINTS.BOARD.GET(boardId));
        return response.data;
    } catch (error) {
        console.error(`게시글 ${boardId} 조회 오류`, error);
        throw error;
    }
};

// 게시글 수정
export const updateBoard = async (boardId, boardData) => {
    try {
        const response = await api.put(ENDPOINTS.BOARD.MODIFY(boardId), boardData);
        return response.data;
    } catch (error) {
        console.error(`게시글 ${boardId} 수정 오류`, error);
        throw error;
    }
};

// 게시글 삭제
export const deleteBoard = async (boardId) => {
    try {
        const response = await api.delete(ENDPOINTS.BOARD.DELETE(boardId));
        return response.data;
    } catch (error) {
        console.error(`게시글 ${boardId} 삭제 오류`, error);
        throw error;
    }
};
