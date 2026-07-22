import axios from "axios";
import { ENDPOINTS, axiosConfig } from "../config";

// axios 인스턴스 생성
const api = axios.create(axiosConfig);

// 게시글의 댓글 목록 조회
export const getComments = async (boardId) => {
    try {
        const response = await api.get(ENDPOINTS.COMMENT.LIST(boardId));
        return response.data;
    } catch (error) {
        console.error(`게시글 ${boardId} 댓글 조회 오류:`, error);
        throw error;
    }
};

// 댓글 등록
export const createComment = async (commentData) => {
    try {
        const response = await api.post(ENDPOINTS.COMMENT.ADD, commentData);
        return response.data;
    } catch (error) {
        console.error("댓글 등록 오류:", error);
        throw error;
    }
};

// 댓글 수정
export const updateComment = async (commentId, commentData) => {
    try {
        const response = await api.put(
            ENDPOINTS.COMMENT.MODIFY(commentId),
            commentData
        );
        return response.data;
    } catch (error) {
        console.error(`댓글 ${commentId} 수정 오류:`, error);
        throw error;
    }
};

// 댓글 삭제
export const deleteComment = async (commentId) => {
    try {
        const response = await api.delete(
            ENDPOINTS.COMMENT.DELETE(commentId)
        );
        return response.data;
    } catch (error) {
        console.error(`댓글 ${commentId} 삭제 오류:`, error);
        throw error;
    }
};