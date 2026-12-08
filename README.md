# 조교 서류 안내 사이트

서류 이름이나 키워드로 검색하면 제출처, 마감, 절차, 양식 다운로드를 한 번에 볼 수 있는 사이트입니다.
GitHub Pages로 무료로 올릴 수 있고, 텔레그램에는 링크만 공유하면 됩니다.

## 폴더 구성

| 파일 | 하는 일 | 고칠 일 |
|---|---|---|
| `data.js` | 서류 내용 전부 | **여기만 고치면 됨** |
| `files/` | 양식 첨부파일 | 양식 파일을 여기에 올림 |
| `index.html`, `style.css`, `app.js` | 화면과 검색 기능 | 건드릴 필요 없음 |

## 처음 올리기 (10분 정도)

1. github.com에서 계정을 만들고 로그인합니다.
2. 오른쪽 위 **+ → New repository**를 누릅니다.
   - Repository name: 예) `ta-docs`
   - **Public** 선택 (무료 GitHub Pages는 Public 저장소에서 작동)
   - **Create repository**
3. 새로 만든 저장소 화면에서 **uploading an existing file**을 누르고,
   이 폴더 안의 파일 전부(`index.html`, `style.css`, `app.js`, `data.js`, `files` 폴더)를 끌어다 놓은 뒤 **Commit changes**를 누릅니다.
4. 저장소 위쪽 **Settings → Pages**로 갑니다.
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)** → **Save**
5. 1~2분 뒤 같은 화면 위쪽에 주소가 뜹니다.
   예) `https://아이디.github.io/ta-docs/`
   이 주소를 텔레그램에 공유하면 끝입니다.

> 저장소가 Public이면 주소를 아는 사람은 누구나 볼 수 있습니다.
> 개인정보, 내부 연락처, 비공개 문서는 올리지 마세요.

## 내용 고치기

- **서류 추가/수정:** 저장소에서 `data.js` 클릭 → 연필 아이콘(Edit) → 수정 → **Commit changes**.
  1분쯤 뒤 사이트에 반영됩니다.
- **양식 파일 추가:** `files` 폴더로 들어가서 **Add file → Upload files**.
  그다음 `data.js`에서 해당 서류의 `files`에 `{ name: "보일 이름", path: "files/파일이름.hwp" }`를 적습니다.
  파일 이름은 영어·숫자로 짓는 것을 권장합니다(한글 파일명은 링크가 깨질 수 있음).
- **예시 지우기:** 실제 내용으로 바꾼 서류는 `example: true,` 줄을 지우세요.

## 텔레그램에서 쓰는 팁

- 각 서류를 펼치면 **"이 서류 링크 복사"** 버튼이 있습니다.
  이 링크를 보내면 상대방 화면에서 그 서류가 바로 펼쳐진 채로 열립니다.
- 채널이나 단톡방 고정 메시지에 사이트 주소를 올려두면 편합니다.

## 인수인계

다음 조교에게 저장소를 넘기려면 **Settings → Collaborators**에서 상대 GitHub 계정을 추가하거나,
**Settings → Transfer ownership**으로 저장소를 통째로 넘기면 됩니다.
