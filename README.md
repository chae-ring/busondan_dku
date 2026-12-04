<div align="center">

<img src="./FE/web/public/icons/busondan.svg" width="220" alt="버스온단">

# 버스온단 (BusOnDan)

**우리 학교 버스, 언제 오는지 한눈에**

단국대학교 죽전캠퍼스의 셔틀버스, 시내버스, 수인분당선 도착 정보를 한 화면에서 보여 주는 서비스예요.

[웹](https://github.com/chae-ring/busondan_dku/tree/main/FE/web) &nbsp;·&nbsp; [앱](https://github.com/chae-ring/busondan_dku/tree/main/FE/app) &nbsp;·&nbsp; [API 서버](https://github.com/chae-ring/busondan_dku/tree/main/BE) &nbsp;·&nbsp; [데이터 가공](https://github.com/chae-ring/busondan_dku/tree/main/utils)

<br>

<img src="./assets/app.webp" width="100%" alt="버스온단 화면 세 장. 파란 시작 화면, 상행과 하행 정류장별로 셔틀버스와 24번 · 720-3번 버스의 남은 시간이 보이는 버스 화면, 죽전역 수인분당선 오리 방면과 보정 방면 도착 시간이 보이는 지하철 화면">

<br>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Native](https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare%20R2-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

</div>

<br>

## 왜 만들었나요

캠퍼스에서 집에 가려면 셔틀버스는 학교 공지에서, 시내버스는 지도 앱에서, 지하철은 또 다른 앱에서 확인해야 했어요. 게다가 셔틀버스나 아직 차고지에서 출발하지 않은 버스는 어느 앱에서도 언제 오는지 알 수 없었어요.

| 불편한 점 | 버스온단의 방법 |
| --- | --- |
| 교통수단마다 다른 앱을 열어야 함 | 셔틀버스, 시내버스 10개 노선, 수인분당선을 한 화면에 모았어요 |
| 출발 전인 버스는 도착 정보가 없음 | 쌓아 둔 실제 도착 기록으로 요일별 예상 시간을 계산해 보여 줘요 |
| 실시간인지 시간표인지 알 수 없음 | 모든 도착 시간에 실시간 또는 시간표 기준 표시를 붙였어요 |

<br>

## 정류장마다 버스 도착 정보

상행(캠퍼스 방면)과 하행(죽전역 방면) 정류장 여섯 곳을 탭으로 오가며 곧 올 버스를 순서대로 볼 수 있어요. 노선을 누르면 그 정류장에 요일별로 몇 시쯤 버스가 오는지 예상 시간표가 나와요.

<div align="center">
<img src="./assets/bus.webp" width="420" alt="버스 화면에서 치과병원 정류장 탭을 누르자 셔틀버스와 1101번 도착 시간이 나오고, 예상시간표를 펼치면 8100번과 7007-1번이 시간표 기준으로 추가된다. 1101번을 누르면 치과병원 정류장의 요일별 예상 시간표가 열리고 토요일 탭으로 바뀐다">
</div>

## 죽전역 수인분당선

죽전역에 오는 열차를 오리 방면과 보정 방면으로 나눠 보여 줘요. 방면을 누르면 요일별 시간표가 열리고, 지금 시각에 가장 가까운 열차로 바로 이동해요.

<div align="center">
<img src="./assets/subway.webp" width="420" alt="버스 화면에서 아래 지하철 탭을 누르자 죽전역 수인분당선 화면이 나오고 오리 방면과 보정 방면 열차가 3분 후, 2분 후처럼 표시된다. 오리 방면을 누르면 시간표가 열려 지금 시각에 가까운 열차가 강조되어 있다">
</div>

<br>

## 도착 시간을 만드는 방법

공공 API가 주는 실시간 정보만으로는 빈칸이 많아서, 서버가 직접 기록을 모으고 예측해요.

| 대상 | 방법 |
| --- | --- |
| 시내버스 실시간 | 경기도 버스 도착 API를 10초마다 불러 정류장별 결과를 Redis에 캐시해요 |
| 시내버스 예측 | 10초마다 버스 위치를 Redis에 기록하고, 새벽 3시에 그날의 기록을 정리해 요일 · 노선 · 정류장 · 회차별 도착 시각으로 MySQL에 쌓아요. 실시간 정보가 없으면 같은 요일 같은 회차의 평균 도착 시각(평균에서 5분 넘게 벗어난 기록은 제외)으로 남은 시간을 계산해요 |
| 셔틀버스 | 요일별 정류장 시간표로 다음 두 대까지 남은 시간을 계산하고, 평일 등교 시간(8:15~10:15)에는 수시 운행 중으로 보여 줘요 |
| 수인분당선 | 서울시 실시간 열차 위치 API로 열차가 지금 어느 역에 있는지 받고, 역 사이 소요 시간 표로 죽전역까지 남은 시간을 계산해요. 중간에 종착하는 열차는 걸러내요 |

<br>

## 시스템 구성

```mermaid
flowchart LR
    W["웹 (React)"] -->|REST| API["API 서버<br/>Spring Boot"]
    A["앱 (React Native)"] -->|REST| API
    API --> R[("Redis<br/>실시간 캐시 · 위치 기록")]
    API --> DB[("MySQL<br/>도착 기록 · 시간표")]
    API -->|"10초마다"| G["경기도 버스 API"]
    API -->|"70초마다"| S["서울시 지하철 API"]
```

- 화면은 5초마다 Redis에 미리 합쳐 둔 결과만 받아 가서, 사용자가 늘어도 공공 API 호출 수는 그대로예요.
- 운행하지 않는 새벽 1시~5시에는 수집을 멈춰요.
- 공지는 Thymeleaf로 만든 관리자 페이지에서 올리고, 새 공지가 있으면 화면에 알림 점이 떠요.
- 초기 시간표 데이터는 Python(pandas)으로 엑셀 시간표를 정리해 MySQL에 넣었어요.
- main 브랜치에 푸시하면 GitHub Actions가 웹을 빌드해 Cloudflare R2에 올리고, 셀프 호스티드 러너가 Oracle Cloud 서버에서 docker compose로 API 서버 · MySQL · Redis를 다시 띄워요.

<br>

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Web | React 19, Vite, Tailwind CSS 4 |
| App | React Native 0.82, React Navigation |
| Backend | Java 21, Spring Boot 3.3, Spring Data JPA, Spring JDBC, Thymeleaf |
| Database · Cache | MySQL 8, Redis |
| Data | Python, pandas, openpyxl |
| Infra | Docker, docker-compose, GitHub Actions (셀프 호스티드 러너), Oracle Cloud, Cloudflare R2 |

<br>

## 폴더 구조

| 폴더 | 내용 |
| --- | --- |
| [BE](./BE) | 도착 정보 수집 · 예측 API 서버 |
| [FE/web](./FE/web) | 모바일 웹 |
| [FE/app](./FE/app) | 모바일 앱 |
| [utils](./utils) | 시간표 엑셀 정리, DB 적재 스크립트 |
| [dataset](./dataset) | 노선별 시간표, 수인분당선 시간표, 역 정보 |
