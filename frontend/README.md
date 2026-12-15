V02 2026-12-15일 작성
V01 2026-11-22일 작성
작성자 : 홍민정

카멜 케이스 우선(camelCase)

이미지
public -> images -> 각 페이지 이름 폴더로 관리

프론트엔드 코드 작성
src 폴더
    layout : 모든 페이지 공통 서식
        - App.css / common.css : 공통 서식용 css
    
    pages : 각 페이지 jsx및 css 관리
        - css : 각 jsx 에 적용할 css
        - 페이지별 들어갈 콤포넌트는 폴더로 만들고 넣어서 작업
    
    components : 여러 페이지에서 쓰이는 콤포넌트


관리자 페이지
- src -> admin 폴더
- 로그인시 : admin / 1234

접속링크
http://localhost:3000/admin

첫 화면 (상품 리스트)
http://localhost:3000/admin/products



