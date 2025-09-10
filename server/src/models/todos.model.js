// mongoose 모듈 불러오기
const mongoose = require('mongoose');

// 할 일(Todo) 스키마 정의
const TodoSchema = new mongoose.Schema({
    // 할 일 내용 (필수 값)
    text: {
        type: String, // 문자열 타입
        required: true, // 반드시 있어야 함 (필수 필드)
    },
    // 체크 여부 (완료/미완료)
    isChk: {
        type: Boolean, // true / false 값
        default: false, // 기본값은 false (미완료 상태)
    },
    // 생성 날짜
    createdAt: {
        type: Date, // 날짜 타입
        default: Date.now, // 현재 시간 자동 저장
    },
});

// 'Todo'라는 이름으로 모델을 만들어 내보내기
// => 실제 MongoDB 컬렉션 이름은 'todos'로 자동 변환됨
module.exports = mongoose.model('Todo', TodoSchema);
