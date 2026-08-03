document.addEventListener("DOMContentLoaded", () => {
    // 로그인 이벤트
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("로그인 성공!");
        });
    }

    // 학생 등록 이벤트
    const studentForm = document.getElementById("studentForm");
    if (studentForm) {
        studentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("studentName").value;
            const id = document.getElementById("studentId").value;
            alert(`학생 등록 완료: ${name} (${id})`);
        });
    }

    // 게시판 등록 이벤트 추가
    const boardForm = document.getElementById("boardForm");
    if (boardForm) {
        boardForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = document.getElementById("boardTitle").value;
            alert(`게시글이 등록되었습니다: ${title}`);
        });
    }
});