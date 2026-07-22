// * Router : 페이지 경로와 페이지 컴포넌트를 매칭하는 역할
import { Children } from "react";
import BoardList from "../pages/board/BoardList";
import BoardCreate from "../pages/board/BoardCreate";
import BoardDetail from "../pages/board/BoardDetail";
import BoardEdit from "../pages/board/BoardEdit";

const BoardRouter = [
    {
        path: "boards",         // /boards : 시작 경로
        children: [
            {
                index: true,        // index : true -> /boards 경로로 매칭
                element: <BoardList /> // 위 경로에 BoardList 컴포넌트 매칭
            },
            {
                path: "create",  // /boards/create 경로로 매칭
                element: <BoardCreate /> // 위 경로에 BoardCreate 컴포넌트 매칭
            },
            {
                path: ":boardId", // /boards/:boardId : 글 상세 조회. :boardId -> url로 전송된 데이터
                element: <BoardDetail />,
            },
            {
                path: ":boardId/edit", // /boards/:boardId/edit : 글 수정
                element: <BoardEdit />
            }
        ]
    },
];

export default BoardRouter;
