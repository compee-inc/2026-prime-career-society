/* ============================================================
   sessions.js — 세션 모집현황 데이터 & 렌더링
   새 세션 추가 시 SESSION_DATA 배열에만 추가하면 됩니다.
   ============================================================ */

/* 2기(10.30) — 장소 사정으로 취소 (2026-10-28)
const SESSION_DATA = [
  {
    "id": "2026-11-19",
    "date": "11.19",
    "day": "THU",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "RECRUITING",
    "targetMen": 8,
    "targetWomen": 8,
    "men": [
      {
        "occupation": "파일럿",
        "age": 93
      },
      {
        "occupation": "회계사",
        "age": 89
      },
      {
        "occupation": "★ 공무원",
        "age": 93
      },
      {
        "occupation": "의사",
        "age": 96
      },
      {
        "occupation": "5급 공무원",
        "age": 92
      },
      {
        "occupation": "금융투자업",
        "age": 93
      }
    ],
    "women": [
      {
        "occupation": "공공기관",
        "age": 96
      },
      {
        "occupation": "세무사",
        "age": 91
      },
      {
        "occupation": "약사",
        "age": 99
      },
      {
        "occupation": "무용강사",
        "age": 98
      },
      {
        "occupation": "음악강사",
        "age": 93
      },
      {
        "occupation": "스타트업",
        "age": 95
      }
    ]
  },
  {
    "id": "2026-11-20",
    "date": "11.20",
    "day": "FRI",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "RECRUITING",
    "targetMen": 8,
    "targetWomen": 8,
    "men": [
      {
        "occupation": "금융 전문직",
        "age": 91
      },
      {
        "occupation": "대기업",
        "age": 89
      },
      {
        "occupation": "회계사",
        "age": 91
      }
    ],
    "women": [
      {
        "occupation": "사업",
        "age": 93
      },
      {
        "occupation": "중견기업",
        "age": 95
      },
      {
        "occupation": "컨설턴트",
        "age": 92
      },
      {
        "occupation": "공무원",
        "age": 94
      },
      {
        "occupation": "약사",
        "age": 93
      },
      {
        "occupation": "외국계 기업",
        "age": 94
      },
      {
        "occupation": "중견기업",
        "age": 95
      }
    ]
  },
  {
    "id": "2026-11-27",
    "date": "11.27",
    "day": "FRI",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "RECRUITING",
    "targetMen": 8,
    "targetWomen": 8,
    "men": [],
    "women": []
  }
];
*/
const SESSION_DATA = [
  {
    "id": "2026-12-26",
    "date": "12.26",
    "day": "SAT",
    "time": "19:00",
    "location": "강남 인근 · 카페 전체 대관",
    "status": "CLOSED",
    "targetMen": 7,
    "targetWomen": 7,
    "note": "9기 · 7:7 마감 · 2027년 회차는 준비 중이에요",
    "badge": "남 89년생 이하 · 여 92년생 이하<br>참가비 50,000원<br><span style=\"color:#B08A3E\">★ 자산 인증 완료 회원</span>",
    "men": [
      {
        "occupation": "한의사",
        "age": 91
      },
      {
        "occupation": "은행원",
        "age": 90
      },
      {
        "occupation": "금융업",
        "age": 90
      },
      {
        "occupation": "공무원",
        "age": 95
      },
      {
        "occupation": "변리사",
        "age": 93
      },
      {
        "occupation": "★ 바이오회사",
        "age": 93
      },
      {
        "occupation": "공기업",
        "age": 92
      }
    ],
    "women": [
      {
        "occupation": "대기업",
        "age": 92
      },
      {
        "occupation": "대기업",
        "age": 95
      },
      {
        "occupation": "경영지원",
        "age": 92
      },
      {
        "occupation": "금융권",
        "age": 95
      },
      {
        "occupation": "증권사",
        "age": 94
      },
      {
        "occupation": "대기업",
        "age": 96
      },
      {
        "occupation": "간호사",
        "age": 92
      }
    ]
  },
  {
    "id": "2027",
    "date": "2027",
    "day": "",
    "time": "",
    "location": "일정 미정",
    "status": "SOON",
    "brand": "2027 PRIVATE DATING",
    "targetMen": 7,
    "targetWomen": 7,
    "note": "2027년 회차 준비 중",
    "men": [],
    "women": []
  }
];

/* 지난 회차 기록 (화면에는 표시하지 않음)
[
  {
    "id": "2026-12-17",
    "date": "12.17",
    "day": "THU",
    "time": "19:30",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "CLOSED",
    "targetMen": 6,
    "targetWomen": 6,
    "seatMen": "잔여 1석",
    "seatWomen": "잔여 1석",
    "note": "6:6 모이면 진행 · 최대 10:10 · 프로필 검토로 구성",
    "badge": "남 89년생 이하 · 여 92년생 이하<br>참가비 50,000원<br><span style=\"color:#B08A3E\">★ 자산 2억 이상 인증 완료 회원</span>",
    "men": [
      {
        "occupation": "AI 연구원",
        "age": 89
      },
      {
        "occupation": "은행원",
        "age": 93
      },
      {
        "occupation": "대기업",
        "age": 94
      },
      {
        "occupation": "대기업",
        "age": 96
      },
      {
        "occupation": "공무원",
        "age": 92
      },
      {
        "occupation": "★ 기자",
        "age": 89
      },
      {
        "occupation": "은행원",
        "age": 90
      },
      {
        "occupation": "공공기관",
        "age": 89
      },
      {
        "occupation": "공기업",
        "age": 89
      }
    ],
    "women": [
      {
        "occupation": "경찰직 공무원",
        "age": 94
      },
      {
        "occupation": "중견기업",
        "age": 96
      },
      {
        "occupation": "간호사",
        "age": 95
      },
      {
        "occupation": "법무법인",
        "age": "00"
      },
      {
        "occupation": "IT 스타트업",
        "age": 96
      },
      {
        "occupation": "글로벌 브랜드",
        "age": 94
      },
      {
        "occupation": "교사",
        "age": 95
      },
      {
        "occupation": "IT 개발자",
        "age": 93
      },
      {
        "occupation": "대기업",
        "age": 98
      }
    ]
  },
  {
    "id": "2026-12-11",
    "date": "12.11",
    "day": "FRI",
    "time": "19:30",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "CLOSED",
    "targetMen": 8,
    "targetWomen": 8,
    "note": "남녀 8:8 모집 마감",
    "badge": "남 89년생 이하 · 여 92년생 이하<br>참가비 50,000원<br><span style=\"color:#B08A3E\">★ 자산 2억 이상 인증 완료 회원</span>",
    "men": [
      {
        "occupation": "변호사",
        "age": 89
      },
      {
        "occupation": "★ 중견기업",
        "age": 90
      },
      {
        "occupation": "★ 공무원",
        "age": 93
      },
      {
        "occupation": "공기업",
        "age": 94
      },
      {
        "occupation": "대기업",
        "age": 94
      },
      {
        "occupation": "노무사",
        "age": 96
      },
      {
        "occupation": "공공기관",
        "age": 89
      },
      {
        "occupation": "★ 중견기업",
        "age": 94
      }
    ],
    "women": [
      {
        "occupation": "공무원",
        "age": 96
      },
      {
        "occupation": "공무원",
        "age": 99
      },
      {
        "occupation": "금융권",
        "age": "00"
      },
      {
        "occupation": "글로벌 브랜드",
        "age": 96
      },
      {
        "occupation": "건축사",
        "age": 97
      },
      {
        "occupation": "간호사",
        "age": 97
      },
      {
        "occupation": "교사",
        "age": 98
      },
      {
        "occupation": "IT회사",
        "age": 92
      }
    ]
  },
    {
    "id": "2026-12-03",
    "date": "12.03",
    "day": "THU",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "CLOSED",
    "targetMen": 10,
    "targetWomen": 10,
    "note": "PRIME 2030 Edition · 모임 종료 · 13쌍 매칭",
    "badge": "PRIME 2030 Edition (2030 특집)<br>남녀 10:10 모집 마감",
    "men": [
      {
        "occupation": "대기업",
        "age": 93
      },
      {
        "occupation": "중견기업",
        "age": 93
      },
      {
        "occupation": "대기업",
        "age": 95
      },
      {
        "occupation": "공무원",
        "age": 96
      },
      {
        "occupation": "경찰",
        "age": 96
      },
      {
        "occupation": "자영업",
        "age": 94
      },
      {
        "occupation": "개발자",
        "age": 97
      },
      {
        "occupation": "중견기업",
        "age": 97
      },
      {
        "occupation": "공공기관",
        "age": 98
      },
      {
        "occupation": "직장인",
        "age": 99
      }
    ],
    "women": [
      {
        "occupation": "대기업",
        "age": 97
      },
      {
        "occupation": "중견기업",
        "age": 97
      },
      {
        "occupation": "대학원생",
        "age": "01"
      },
      {
        "occupation": "공공기관",
        "age": 97
      },
      {
        "occupation": "공무원",
        "age": 98
      },
      {
        "occupation": "은행원",
        "age": 97
      },
      {
        "occupation": "영어강사",
        "age": 98
      },
      {
        "occupation": "간호사",
        "age": 99
      },
      {
        "occupation": "대기업",
        "age": 95
      },
      {
        "occupation": "금융유관기관",
        "age": 99
      }
    ]
  },
  {
    "id": "2026-11-27",
    "date": "11.27",
    "day": "FRI",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관<br>남녀 5:5 이상 모이면 진행 확정",
    "status": "CLOSED",
    "targetMen": 5,
    "targetWomen": 6,
    "note": "Prime Marriage Edition · 모임 종료 · 3쌍 매칭",
    "badge": "Prime Marriage Edition (5기 특집)<br>결혼을 진지하게 생각하는 분들만 · 미혼 증빙 필수<br>남 83~90년생 · 여 86~92년생 · 59,000원<br>11/23 개별 발표 후 승인된 분만 11/24(화)까지 입금",
    "men": [
      {
        "occupation": "대기업",
        "age": 85
      },
      {
        "occupation": "사업",
        "age": 83
      },
      {
        "occupation": "뷰티 사업",
        "age": 90
      },
      {
        "occupation": "바이오 기업",
        "age": 88
      },
      {
        "occupation": "파일럿",
        "age": 90
      }
    ],
    "women": [
      {
        "occupation": "대기업",
        "age": 92
      },
      {
        "occupation": "미국회계사",
        "age": 87
      },
      {
        "occupation": "대기업 연구원",
        "age": 89
      },
      {
        "occupation": "공무원",
        "age": 89
      },
      {
        "occupation": "간호사",
        "age": 87
      },
      {
        "occupation": "교사",
        "age": 92
      }
    ]
  },
  {
    "id": "2026-11-20",
    "date": "11.20",
    "day": "FRI",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "CLOSED",
    "targetMen": 8,
    "targetWomen": 8,
    "note": "6:6 모이면 진행 · 최대 8:8 · 선착순이 아닌 프로필 검토로 구성",
    "badge": "★ 표시는 연봉·자산 추가 인증을 완료한 분이에요",
    "men": [
      {
        "occupation": "금융 전문직",
        "age": 91
      },
      {
        "occupation": "대기업",
        "age": 89
      },
      {
        "occupation": "회계사",
        "age": 91
      },
      {
        "occupation": "공기업",
        "age": 92
      },
      {
        "occupation": "공무원",
        "age": 89
      },
      {
        "occupation": "금융공기업",
        "age": 93
      },
      {
        "occupation": "대기업",
        "age": 91
      },
      {
        "occupation": "삼성전자",
        "age": 92
      }
    ],
    "women": [
      {
        "occupation": "사업",
        "age": 93
      },
      {
        "occupation": "중견기업",
        "age": 95
      },
      {
        "occupation": "컨설턴트",
        "age": 92
      },
      {
        "occupation": "공무원",
        "age": 94
      },
      {
        "occupation": "약사",
        "age": 93
      },
      {
        "occupation": "외국계 기업",
        "age": 94
      },
      {
        "occupation": "중견기업",
        "age": 95
      },
      {
        "occupation": "중견기업",
        "age": 92
      }
    ]
  },
  {
    "id": "2026-11-12",
    "date": "11.12",
    "day": "THU",
    "time": "19:00",
    "location": "영등포구 양평동 인근 · 카페 전체 대관",
    "status": "CLOSED",
    "targetMen": 8,
    "targetWomen": 8,
    "note": "8:8 마감 · 현재 대기 신청만 받아요",
    "men": [
      {
        "occupation": "의사",
        "age": 91
      },
      {
        "occupation": "대기업",
        "age": 90
      },
      {
        "occupation": "증권사",
        "age": 94
      },
      {
        "occupation": "증권사",
        "age": 92
      },
      {
        "occupation": "금융유관기관",
        "age": 93
      },
      {
        "occupation": "공기업",
        "age": 95
      },
      {
        "occupation": "은행",
        "age": 96
      },
      {
        "occupation": "사업",
        "age": 93
      }
    ],
    "women": [
      {
        "occupation": "승무원",
        "age": 93
      },
      {
        "occupation": "SK하이닉스 계열사",
        "age": 94
      },
      {
        "occupation": "대기업",
        "age": 97
      },
      {
        "occupation": "외국계",
        "age": 95
      },
      {
        "occupation": "컨설턴트",
        "age": 97
      },
      {
        "occupation": "공공기관",
        "age": 93
      },
      {
        "occupation": "약사",
        "age": 91
      },
      {
        "occupation": "대기업",
        "age": 94
      }
    ]
  },
  {
    "id": "2026-10-16",
    "date": "10.16",
    "day": "FRI",
    "time": "19:00",
    "location": "공덕역 인근",
    "status": "CLOSED",
    "targetMen": 6,
    "targetWomen": 6,
    "men": [
      {
        "occupation": "파일럿",
        "age": 91
      },
      {
        "occupation": "치과의사",
        "age": 93
      },
      {
        "occupation": "증권",
        "age": 94
      },
      {
        "occupation": "중견기업",
        "age": 95
      },
      {
        "occupation": "보험",
        "age": 92
      },
      {
        "occupation": "은행",
        "age": 94
      }
    ],
    "women": [
      {
        "occupation": "금융유관기관",
        "age": 93
      },
      {
        "occupation": "간호사",
        "age": 96
      },
      {
        "occupation": "대기업",
        "age": 97
      },
      {
        "occupation": "대기업",
        "age": 97
      },
      {
        "occupation": "교사",
        "age": 93
      },
      {
        "occupation": "금융유관기관",
        "age": 92
      }
    ]
  }
];
*/

/* ── 내부 상수 ───────────────────────────────────────────── */
const STATUS_LABEL = {
  RECRUITING:  'NOW RECRUITING',
  ALMOST_FULL: 'ALMOST FULL',
  FULL:        'FULL',
  CLOSED:      'CLOSED',
  SOON:        '준비 중',
};

const TRANSITION_MS = 220;
let _currentIndex = -1;

/* ── 참가자 행 생성 ──────────────────────────────────────── */
function _participantRow(p) {
  const age = p.age === '' ? '' : (p.age != null ? `${p.age}년생` : '확인 중');
  return `<li class="sc-row"><span class="sc-occ">${p.occupation}</span><span class="sc-age">${age}</span></li>`;
}

/* ── 남/여 컬럼 생성 ─────────────────────────────────────── */
function _colHTML(label, participants, target, status, seatText) {
  const count     = participants.length;
  const remaining = target - count;
  const isFull    = remaining <= 0 || status === 'FULL' || status === 'CLOSED';
  const isEmpty   = count === 0;

  const rows = isEmpty
    ? `<li class="sc-row sc-row--empty"><span class="sc-occ-empty">${status === 'RECRUITING' ? '라인업 공개 준비 중' : '모집 준비 중'}</span></li>`
    : participants.map(_participantRow).join('');

  const seatLabel = seatText
    ? `<span class="sc-seat-remain">${seatText}</span>`
    : isFull
    ? `<span class="sc-seat-closed">마감</span>`
    : isEmpty
      ? `<span class="sc-seat-remain">모집 중</span>`
      : `<span class="sc-seat-remain">잔여 ${remaining}석</span>`;

  return `
<div class="sc-col">
  <h3 class="sc-col-title">${label}</h3>
  <div class="sc-col-labels" aria-hidden="true">
    <span>직업 / 직군</span><span>년생</span>
  </div>
  <ul class="sc-participants" aria-label="${label} 참가자 목록">${rows}</ul>
  <div class="sc-total">${seatLabel}</div>
</div>`;
}

/* ── 프리미엄 카드 HTML 생성 ─────────────────────────────── */
function _buildCard(s) {
  const isSoon = s.status === 'SOON';

  const columnsHTML = isSoon
    ? `<div class="sc-empty-state"><p>2027년 회차는 준비 중이에요.</p><p>일정이 정해지면 이 페이지에서 안내드릴게요.</p></div>`
    : `<div class="sc-columns">
        ${_colHTML('MEN',   s.men,   s.targetMen,   s.status, s.seatMen)}
        <div class="sc-col-sep" aria-hidden="true"></div>
        ${_colHTML('WOMEN', s.women, s.targetWomen, s.status, s.seatWomen)}
       </div>`;

  return `
<div class="sc-premium sc-status--${s.status.toLowerCase()}">
  <span class="sc-corner sc-corner--tl" aria-hidden="true"></span>
  <span class="sc-corner sc-corner--tr" aria-hidden="true"></span>
  <span class="sc-corner sc-corner--bl" aria-hidden="true"></span>
  <span class="sc-corner sc-corner--br" aria-hidden="true"></span>

  <div class="sc-body">
    <header class="sc-header">
      <p class="sc-brand-name">${s.brand || '2026 PRIVATE DATING'}</p>
      <div class="sc-gold-line" aria-hidden="true"></div>
      <p class="sc-datetime">${s.time ? `${s.date} (${s.day}) &nbsp;&middot;&nbsp; ${s.time}` : s.date}</p>
      <p class="sc-location">${s.location}</p>
      <p class="sc-status-text">${STATUS_LABEL[s.status] || s.status}</p>
    </header>

    ${s.badge ? `<p class="sc-badge" style="margin:0 0 14px;text-align:center;color:#111;font-size:14px;font-weight:600;line-height:1.5;">${s.badge}</p>` : ''}

    ${s.image ? `<img src="${s.image}" alt="Prime Marriage Edition 5기 특집 안내 포스터" style="display:block;width:100%;max-width:360px;margin:0 auto 18px;border-radius:4px">` : ''}${columnsHTML}

    <footer class="sc-footer">
      <div class="sc-gold-line" aria-hidden="true"></div>
      <p class="sc-footer-text">${s.note || 'SELECTED MEMBERS'}</p>
    </footer>
  </div>
</div>`;
}

/* ── 카드 렌더링 (트랜지션 포함) ─────────────────────────── */
function _renderCard(index, animate) {
  const wrap = document.getElementById('session-card');
  if (!wrap) return;

  const doRender = () => {
    wrap.innerHTML = _buildCard(SESSION_DATA[index]);
  };

  if (animate && wrap.innerHTML !== '') {
    wrap.classList.add('st-fading');
    setTimeout(() => {
      doRender();
      wrap.classList.remove('st-fading');
    }, TRANSITION_MS);
  } else {
    doRender();
  }
}

/* ── 탭 렌더링 ───────────────────────────────────────────── */
function _renderTabs() {
  const tabsEl = document.getElementById('session-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = SESSION_DATA.map((s, i) => `
    <button
      class="st-tab${i === _currentIndex ? ' is-active' : ''}"
      data-index="${i}"
      role="tab"
      aria-selected="${i === _currentIndex}"
      aria-label="${s.date} ${s.day} 세션"
    >${s.date} <span class="st-tab-day">${s.day}</span></button>
  `).join('');

  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.st-tab');
    if (!btn) return;
    const idx = parseInt(btn.dataset.index, 10);
    if (idx === _currentIndex) return;

    _currentIndex = idx;
    tabsEl.querySelectorAll('.st-tab').forEach((t, i) => {
      t.classList.toggle('is-active', i === idx);
      t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    _renderCard(idx, true);
  });
}

/* ── 초기화 ──────────────────────────────────────────────── */
(function initSessions() {
  if (!document.getElementById('session-tabs')) return;
  if (!SESSION_DATA || SESSION_DATA.length === 0) return;

  // 첫 화면: 라인업이 있는 모집 중 회차(가장 이른 날짜)를 먼저 보여줌
  const firstLive = SESSION_DATA.findIndex(s =>
    s.status !== 'FULL' && s.status !== 'CLOSED' && s.status !== 'SOON' &&
    ((s.men || []).length + (s.women || []).length) > 0);
  _currentIndex = firstLive >= 0 ? firstLive : 0;
  _renderTabs();
  _renderCard(_currentIndex, false);
})();
