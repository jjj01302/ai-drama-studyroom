# Creed AI Studio
AI로 영화와 앱드라마를 만들고, 만든 과정과 실수까지 기록하는 홈페이지입니다.
- index.html: 홈 · works.html + works.json: 작품 · shorts.html + shorts.json + media/: 쇼츠(한국어·영어 선택) · storybook.html + stories.json: 제작일지 · scripts.html + spares.json: 시나리오(제작 중 작품은 목록만, 예비 시나리오는 전문) · studyroom.html: 공부방
- 공통 스타일: site.css · nav.css / 이미지: img/
- 새 제작일지: stories.json 의 stories 배열에 {id,title,tag,status,date,summary,chapters:[{h,t}],lessons:[]} 한 개 추가 후 push
