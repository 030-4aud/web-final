# 영화 보드 + 그날의 영화표
<!-- TODO README: 맨 위 제목(사이트 이름), 아래 목록과 표를 내 사이트에 맞게 채우기 -->
- 한 줄 소개 : 영화를 본 사람이 포스터, 관람 날짜, 한 줄 감상을 담은 SNS 인증용 영화표를 만드는 페이지
- 만든 사람 : 허은서(030-4aud)
- 사이트 주소 : https://030-4aud.github.io/web-final/
- 저장소 주소 : https://github.com/030-4aud/web-final
- Velog 글 : https://velog.io/@0sam0chu/...
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | TMDB의 국내 상영작을 카드로 보여 준다. 영화 제목을 검색하고, 평점순·최신 개봉순·제목 가나다순으로 정렬할 수 있다. 찜 추가·해제와 전체 삭제를 지원한다. |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | KOBIS의 전날 국내 박스오피스 순위를 보여 준다. 영화별 개봉일, 당일·누적 관객 수, 순위 변동을 확인할 수 있다. |
| 상세 | detail.html, detail.js, detail.css | 보드에서 선택한 영화의 포스터, 개봉일, 평점, 장르, 상영시간, 줄거리를 보여 준다. |
| 플러스원 | pages/030-4aud/ | TMDB에서 영화를 검색하고, 포스터에 관람 날짜·별점·한 줄 감상을 담아 SNS 인증용 영화표를 만든다. 영화표를 미리 보고 PNG 이미지로 저장할 수 있다. |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | The Movie DataBase | KEY | TMDB_KEY | 보드, 상세, 박스오피스(포스터), 플러스원 |
| KOBIS | 영화진흥위원회 | KEY | KOBIS_KEY | 박스오피스 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 보드에서 ‘지금 상영 중’을 열어 TMDB의 국내 상영작 목록과 영화 카드의 제목, 평점, 포스터를 확인한다. |
| 2 요청을 바꾸는 검색 | 완성 |	보드 검색창에 ‘기생충’을 입력하고 Enter를 눌러 검색 결과를 확인한다. 검색어를 지운 뒤 Enter를 누르면 현재 상영작 목록으로 돌아간다. |
| 3 정렬 2가지 | 완성 | 보드에서 ‘평점순’, ‘최신 개봉순’, ‘제목 가나다순’을 차례로 선택해 카드 순서가 바뀌는지 확인한다. 검색 결과에도 같은 정렬을 적용할 수 있다. |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 보드에서 영화 카드를 눌러 상세 페이지로 이동한 뒤, 영화 ID로 별도 조회한 장르와 상영시간을 확인한다. |
| 5 찜과 찜 모두 지우기 | 완성 | 영화 카드의 하트를 눌러 찜 개수가 늘어나는지 확인한다. 새로고침 후에도 찜이 유지되는지 본 뒤, ‘찜 모두 지우기’를 눌러 0개가 되는지 확인한다. |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | ‘어제 박스오피스’에서 순위, 관객 수, 순위 변동을 확인한다. |
| 7 플러스원 페이지 | 완성 | ‘내 플러스원’에서 영화 제목을 검색하고 영화를 선택한다. 관람 날짜와 한 줄 감상을 입력한 뒤 미리보기와 ‘영화표 이미지 저장’으로 PNG를 확인한다. |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| binbin-ai | https://github.com/binbin-ai/web-final/pull/5 |
| 03hyunseok04-crypto | https://github.com/03hyunseok04-crypto/web-final/pull/3 |
| quangkhai030215 | https://github.com/quangkhai030215/web-final/pull/5 |
| 2651017 | https://github.com/2651017/web-final/pull/1 |
| bowmouse | https://github.com/bowmouse/web-final/pull/6 |
| rij6514 | https://github.com/rij6514/web-final/pull/1 |
| imzero281 | https://github.com/imzero281/web-final/pull/3 |
| kimss07 | https://github.com/kimss07/web-final/pull/1 |
| YeirmKim | https://github.com/YeirmKim/web-final/pull/3 |
| hagg0707 | https://github.com/hagg0707/web-final/pull/1 |
| ijoite | https://github.com/ijoite/web-final/pull/2 |
| hywoo325 | https://github.com/hywoo325/web-final/pull/1 |
| nan041768-ui | https://github.com/nan041768-ui/web-final/pull/3 |
| sso1126 | https://github.com/sso1126/web-final/pull/4 |
| nazign | https://github.com/nazign/web-final/pull/5 |
| junwoo7420-tech | https://github.com/junwoo7420-tech/web-final/pull/14 |
| iyun31013-crypto | https://github.com/iyun31013-crypto/web-final/pull/11 |


받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| 03hyunseok04-crypto | 일석이조 | https://github.com/030-4aud/web-final/pull/8 |
| binbin-ai | 개봉일에 어떤 사건이? | https://github.com/030-4aud/web-final/pull/11 |
| bowmouse | 무비 앤 북 | https://github.com/030-4aud/web-final/pull/2 |
| hywoo325 | 대전 탐방 | https://github.com/030-4aud/web-final/pull/3 |
| imzero281 | 옷씨 | https://github.com/030-4aud/web-final/pull/1 |
| kimss07 | 자전거 위치 찾기 | https://github.com/030-4aud/web-final/pull/6 |
| ktw6678 | 스파이더맨 시네마 보드 | https://github.com/030-4aud/web-final/pull/7 |
| nan041768-ui | 과몰입보드 | https://github.com/030-4aud/web-final/pull/5 |
| sso1126 | ChromaCel | https://github.com/030-4aud/web-final/pull/10 |
| junwoo7420-tech | 랜덤 영화 추천 | https://github.com/030-4aud/web-final/pull/12 |
| iyun31013-crypto | BOX:Best | https://github.com/030-4aud/web-final/pull/13 |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 : 영화 제목 입력 칸에 영화 제목을 입력했을 때 key를 입력하라는 문구가 나옵니다.
                 핸드폰으로 페이지를 볼 때는 용이하지만, 컴퓨터나 노트북으로 볼 때는 한쪽으로 치우쳐져있는 걸 가운데로 움직이도록 할 수 있다면 좋을 것 같습니다.
- 고친 것 1개 : 테스팅 중 파일로 확인하셔서 key값이 적용되지 않았을 때 입니다. 현재는 플러스원 키 값을 적용시킨 후입니다. 
                핸드폰은 티켓 미리보기가 아래에 생기지만, 노트북이나 컴퓨터를 이용했을 때는 오른쪽에 생깁니다. 처음 접속 시 영화를 정하지 않아 미리보기가 없는 화면에서 치우쳤다고 생각하신 것 같습니다.
                나머지는 피드백에 수정사항이 없어, 사용자의 의견에 따라 변경된 건 없습니다.

## 생성형 AI 사용 내역

| 날짜 | 질문 요지 | 답변 요약 | 채택 여부 | 관련 파일 |
|---|---|---|---|---|
| Dec 7, 2026 | 긴 영화 제목과 한 줄 감상이 영화표 밖으로 넘어갈 때 어떻게 줄을 나누는 방법 | `measureText()`로 글자의 너비를 재서 줄을 나누고, 제목이 너무 길면 글자 크기를 줄인 뒤 말줄임표를 붙이는 방법을 안내받았다. | 채택 | `pages/030-4aud/app.js` |
| Dec 7, 2026 | TMDB 포스터는 미리보기에 보이는데, 영화표를 PNG로 저장할 때 오류가 나는 이유 | 외부 이미지의 CORS 설정 때문에 캔버스를 내보낼 수 없는 문제를 확인했다. 이미지 주소를 설정하기 전에 `crossOrigin = "anonymous"`를 지정하고, 로딩에 실패하면 기본 표지를 표시하는 방법을 안내받았다. | 채택 | `pages/030-4aud/app.js` |
| Dec 7, 2026 | 영화를 빠르게 바꿔 선택하면 이전 영화의 포스터가 표시됨 | 포스터 로딩이 끝났을 때 현재 선택한 영화와 일치하는지 확인하고, 이전 선택에서 시작한 요청의 결과는 무시하는 방법을 안내받았다. | 채택 | `pages/030-4aud/app.js` |
| Dec 7, 2026 | 빈 영화표가 저장되는 것을 막고, 완성된 영화표만 PNG로 저장하는 법 | 영화 선택 여부, 관람 날짜의 유효성, 포스터 로딩 상태, 저장 진행 상태에 따라 버튼을 제어하는 방법을 안내받았다. `toBlob()`으로 PNG를 만들고 임시 URL을 사용해 다운로드하도록 했다. | 채택 | `pages/030-4aud/index.html`, `pages/030-4aud/app.js` |
