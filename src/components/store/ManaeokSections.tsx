'use client';

import React, { useState } from 'react';
import {
  Gift,
  Building2,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Youtube,
  MapPin,
  CalendarCheck,
  QrCode,
  Sparkles,
  X,
  ZoomIn,
  Fish,
  ThermometerSnowflake,
  Flame,
  Send,
} from 'lucide-react';

interface ManaeokSectionProps {
  primaryColor: string;
}

const CARD_PRESETS = [
  {
    label: '부모님 감사',
    to: '사랑하는 부모님께',
    message: '늘 따뜻한 밥상 차려주신 마음에 감사드립니다.\n오늘은 밥만 지으시고, 만애옥 화덕생선구이로 편하고 든든한 한 끼 드세요.',
    from: '사랑하는 자녀 올림',
  },
  {
    label: '명절 인사',
    to: '감사한 분께',
    message: '세월이 맛을 기르듯, 함께한 시간에 깊이 감사드립니다.\n가족과 함께 따뜻한 첫술 나누시는 풍성한 명절 되시길 바랍니다.',
    from: '감사의 마음을 담아',
  },
  {
    label: '응원·안부',
    to: '소중한 당신께',
    message: '바쁜 하루 끝에 따뜻한 밥과 노릇한 생선 한 점이\n작은 위로가 되었으면 합니다. 건강 잘 챙기세요.',
    from: '마음을 전합니다',
  },
];

const OFFICIAL_CHANNELS = [
  {
    id: 'instagram',
    badge: 'SNS · 매장 분위기',
    title: '한남점 인스타그램',
    desc: '제품 사진과 한남점 매장의 따뜻한 분위기, 제철 소식을 만나보세요.',
    handle: '@manaeok.hannam',
    href: 'https://www.instagram.com/manaeok.hannam/',
    icon: Instagram,
  },
  {
    id: 'youtube',
    badge: '영상 · 세월양미',
    title: '만애옥 유튜브',
    desc: '450℃ 화덕 조리 영상과 어머니에서 딸·사위로 이어진 브랜드 이야기를 담았습니다.',
    handle: '@manaeok',
    href: 'https://www.youtube.com/@manaeok',
    icon: Youtube,
  },
  {
    id: 'naver',
    badge: '위치 · 메뉴 · 후기',
    title: '가락본점 네이버 플레이스',
    desc: '가락본점의 메뉴 구성, 운영시간, 오시는 길과 실제 방문 후기를 확인하세요.',
    handle: '네이버 플레이스 열기',
    href: 'https://m.place.naver.com/restaurant/2050476555/home',
    icon: MapPin,
  },
  {
    id: 'catchtable',
    badge: '실시간 매장 예약',
    title: '가락본점 캐치테이블',
    desc: '매장에서 갓 구운 숙성화덕생선구이를 드시고 싶다면 간편하게 예약해 주세요.',
    handle: '예약 페이지 바로가기',
    href: 'https://app.catchtable.co.kr/ct/shop/ManaeokSongpa',
    icon: CalendarCheck,
  },
];

const MONTHLY_FISH_SPECS = [
  {
    name: '대왕촉촉 고등어',
    origin: '원산지: 판매 전 확정 안내',
    texture: '도톰한 살결과 고소한 기름, 겉은 노릇하고 속은 촉촉',
    packInfo: '한 팩 중량 · 뼈 유무: 완제품 기준 확정 후 표기',
    note: '가정용 3팩 / 모둠 6팩 / 선물세트 9팩 포함',
  },
  {
    name: '이달의 제철 생선 ①',
    origin: '원산지: 계절 어종별 확정 안내',
    texture: '완도 40년 반건조 기준에 맞춘 담백하고 탄력 있는 살결',
    packInfo: '한 팩 중량 · 뼈 유무: 완제품 기준 확정 후 표기',
    note: '모둠 6팩(2팩) / 선물세트 9팩(3팩) 포함',
  },
  {
    name: '이달의 제철 생선 ②',
    origin: '원산지: 계절 어종별 확정 안내',
    texture: '0~2℃ 숙성고에서 수분을 조절해 깊어진 감칠맛',
    packInfo: '한 팩 중량 · 뼈 유무: 완제품 기준 확정 후 표기',
    note: '모둠 6팩(2팩) / 선물세트 9팩(3팩) 포함',
  },
];

/**
 * 1) 이달의 생선 정보 스트립 (어종 · 산지 · 살의 식감 · 중량/뼈 유무 안내)
 */
export function ManaeokMonthlyFishSection({ primaryColor }: ManaeokSectionProps) {
  return (
    <section
      id="monthly-fish"
      className="border-t border-stone-300/80 bg-[#FAF8F4] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: primaryColor }}
            >
              FISH OF THE MONTH · 이달의 생선 기준표
            </span>
            <h3 className="font-serif-kr mt-1.5 text-xl font-bold text-stone-900 sm:text-2xl">
              어종과 산지, 살의 식감까지 꼼꼼하게 담았습니다
            </h3>
          </div>
          <p className="text-[11px] text-stone-500">
            ※ 팩당 중량·뼈 유무·원산지·보관/조리 시간은 완제품 테스트 후 최종 확정 안내됩니다.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {MONTHLY_FISH_SPECS.map((fish, idx) => (
            <div
              key={fish.name}
              className="rounded-2xl border border-stone-300/90 bg-[#F6F3EC] p-5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-serif-kr italic text-stone-500">0{idx + 1}</span>
                <span
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold"
                  style={{ color: primaryColor }}
                >
                  <Fish className="h-3 w-3" />
                  이달의 생선
                </span>
              </div>
              <h4 className="font-serif-kr mt-2.5 text-base font-bold text-stone-900">
                {fish.name}
              </h4>
              <dl className="mt-3 space-y-1.5 border-t border-stone-300/70 pt-3 text-xs leading-relaxed text-stone-600">
                <div>
                  <dt className="inline font-semibold text-stone-800">산지 · </dt>
                  <dd className="inline">{fish.origin}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-stone-800">식감 · </dt>
                  <dd className="inline">{fish.texture}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-stone-800">규격 · </dt>
                  <dd className="inline">{fish.packInfo}</dd>
                </div>
              </dl>
              <p className="mt-3 rounded-xl bg-white/80 px-3 py-1.5 text-[11px] font-medium text-stone-600">
                {fish.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * 2) 세월양미 공정 · 사업 철학 · 매거진 인터뷰 섹션
 */
export function ManaeokHeritageSection({ primaryColor }: ManaeokSectionProps) {
  const [articleOpen, setArticleOpen] = useState(false);

  return (
    <section
      id="heritage-craft"
      className="border-t border-stone-300/80 bg-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* 사업 철학 인용구 + 세로 캘리그라피 로고 */}
        <div className="grid items-center gap-8 rounded-3xl border border-stone-300 bg-[#F6F3EC] p-7 sm:p-10 md:grid-cols-[150px_1fr]">
          <div className="mx-auto w-28 sm:w-32 md:mx-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/manaeok/logo-vertical.png"
              alt="만애옥 滿愛屋 SINCE 1978 세로 로고"
              className="mx-auto h-auto w-full object-contain"
            />
          </div>

          <div className="text-center md:text-left">
            <span
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.25em]"
              style={{ color: primaryColor }}
            >
              BRAND PHILOSOPHY · 사업 철학
            </span>
            <blockquote className="font-serif-kr mt-3 text-xl font-bold leading-snug text-stone-900 sm:text-2xl lg:text-[1.75rem]">
              &ldquo;우리 가족 밥상에 올릴 생선만
              <br className="hidden sm:inline" /> 손님께 내겠습니다.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              장모님 박만애 여사의 이름을 걸고 생선을 고릅니다. 생선을 손질하고 굽는 일은
              저희가 맡겠습니다. 그만큼 식사를 준비한 분도 가족과 함께 자리에 앉아
              따뜻한 첫술을 뜨셨으면 합니다.
            </p>
            <p className="mt-4 text-xs font-semibold tracking-wide text-stone-800">
              ㈜아이엠글로벌 대표 박정남 · 가족의 시간이 깊어지는 집, 만애옥
            </p>
          </div>
        </div>

        {/* 3단계 세월양미 공정 + 화덕 조리 장면 */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_240px]">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-300/90 bg-white/80 p-5">
              <div
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">
                STEP 01
              </p>
              <h4 className="font-serif-kr mt-1 text-base font-bold text-stone-900">
                누룩미역소금 염지
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                미력옹기에서 발효한 특허받은 누룩미역소금으로 생선의 두께와 수분에 따라
                간을 섬세하게 달리합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-300/90 bg-white/80 p-5">
              <div
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <ThermometerSnowflake className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">
                STEP 02
              </p>
              <h4 className="font-serif-kr mt-1 text-base font-bold text-stone-900">
                0~2℃ 전용 숙성고
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                완도 옥상 덕장에서 쌓은 40여 년 반건조 노하우를 현대적으로 구현해
                수분과 감칠맛을 조절합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-300/90 bg-white/80 p-5">
              <div
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <Flame className="h-5 w-5" />
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">
                STEP 03
              </p>
              <h4 className="font-serif-kr mt-1 text-base font-bold text-stone-900">
                450℃ 화산석 화덕
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                고온 화덕에서 겉은 노릇하게, 속살은 촉촉하게 구워 집에서도
                매장 그대로의 깊은 풍미를 전합니다.
              </p>
            </div>
          </div>

          {/* 원본 해상도에 맞춘 단정한 크기의 화덕 조리 장면 */}
          <figure className="mx-auto w-full max-w-[230px] overflow-hidden rounded-2xl border border-stone-300 bg-stone-100 shadow-sm">
            <div className="aspect-[260/372] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/manaeok/oven-chef.jpg"
                alt="만애옥 450℃ 화덕 앞 최현미 이사 조리 장면"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="bg-white px-3 py-2 text-center text-[11px] font-medium text-stone-600">
              歲月養味 · 450℃ 화덕 조리 장면
            </figcaption>
          </figure>
        </div>

        {/* 언론 보도 · 월간 외식경영 인터뷰 카드 */}
        <div className="mt-14 grid items-center gap-8 rounded-3xl border border-stone-300 bg-[#EFECE4] p-6 sm:p-9 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
              style={{ backgroundColor: primaryColor }}
            >
              PRESS & INTERVIEW · 월간 외식경영
            </span>
            <h3 className="font-serif-kr mt-3 text-xl font-bold leading-snug text-stone-900 sm:text-2xl">
              해풍에 생선 말리던 어머니의 시간,
              <br />대 이어 현대적으로 풀어내다
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              1978년 완도중앙시장에 문을 연 &lsquo;현미상회&rsquo;에서 시작해
              딸 최현미 이사와 사위 박정남 대표가 어머니 박만애 여사의 손맛과 기준을
              발효 누룩미역소금, 건식 숙성, 450℃ 화산석 화덕이라는 현대적 공정으로
              발전시킨 이야기를 확인해 보세요.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setArticleOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
                style={{ backgroundColor: primaryColor }}
              >
                <ZoomIn className="h-3.5 w-3.5" />
                인터뷰 지면 크게 보기
              </button>
              <a
                href="https://www.youtube.com/@manaeok"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-400 bg-white/80 px-5 py-2.5 text-xs font-semibold text-stone-800 hover:bg-white"
              >
                만애옥 유튜브 영상 보기
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-4 text-[11px] text-stone-500">
              ※ 사진 자료는 월간 외식경영 2026년 9월호·12월호 및 보유 사진에서 발췌했습니다.
              공개 전 게재 허용 범위를 확인해 주세요.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setArticleOpen(true)}
            className="group relative mx-auto block w-full max-w-[340px] overflow-hidden rounded-2xl border border-stone-300 bg-white shadow-md transition hover:shadow-xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/manaeok/magazine-story.jpg"
              alt="월간 외식경영 만애옥 인터뷰 - 박만애 여사와 최현미 이사"
              className="aspect-[1607/2000] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-stone-900/80 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs">
              <ZoomIn className="h-3 w-3" />
              확대 보기
            </span>
          </button>
        </div>
      </div>

      {/* 매거진 인터뷰 확대 라이트박스 */}
      {articleOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 p-4 backdrop-blur-xs"
          onClick={() => setArticleOpen(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-2xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setArticleOpen(false)}
              aria-label="닫기"
              className="absolute right-4 top-4 z-10 rounded-full bg-stone-900/80 p-2 text-white hover:bg-stone-900"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/manaeok/magazine-story.jpg"
              alt="월간 외식경영 만애옥 인터뷰 원본"
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * 3) 선물 감사 카드 문구 작성 & 기업·단체 주문 견적 요청 섹션
 */
export function ManaeokGiftCorporateSection({ primaryColor }: ManaeokSectionProps) {
  const [cardTo, setCardTo] = useState(CARD_PRESETS[0].to);
  const [cardMessage, setCardMessage] = useState(CARD_PRESETS[0].message);
  const [cardFrom, setCardFrom] = useState(CARD_PRESETS[0].from);

  // 기업/단체 견적 요청 폼 상태 (실제 /api/board 문의 접수 연동)
  const [corpName, setCorpName] = useState('');
  const [corpPhone, setCorpPhone] = useState('');
  const [quantity, setQuantity] = useState('30세트');
  const [budget, setBudget] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [destinationCount, setDestinationCount] = useState('1곳 (일괄 배송)');
  const [memo, setMemo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpName.trim() || !corpPhone.trim()) {
      setSubmitError('담당자 성함(또는 기업명)과 연락처를 입력해 주세요.');
      return;
    }
    setSubmitError('');
    setSubmitting(true);
    try {
      const content = [
        `[기업·단체 선물 견적 요청]`,
        `- 희망 수량: ${quantity || '미정'}`,
        `- 예산: ${budget || '상담 후 결정'}`,
        `- 수령 희망일: ${deliveryDate || '미정'}`,
        `- 배송지 수: ${destinationCount || '미정'}`,
        `- 감사 카드 문구 예시: ${cardTo} / ${cardMessage.replace(/\n/g, ' ')} / ${cardFrom}`,
        memo.trim() ? `- 추가 요청: ${memo.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const res = await fetch('/api/board', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'inquiry',
          title: `[단체 견적] ${corpName.trim()} - ${quantity || '수량 협의'}`,
          content,
          author_name: corpName.trim(),
          author_phone: corpPhone.trim(),
        }),
      });

      if (!res.ok) {
        setSubmitError('접수 중 잠시 오류가 발생했습니다. 다시 시도해 주세요.');
        return;
      }

      setSubmitted(true);
      window.dispatchEvent(new Event('gadoory:board-updated'));
      setCorpName('');
      setCorpPhone('');
      setBudget('');
      setDeliveryDate('');
      setMemo('');
    } catch {
      setSubmitError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="gift-corporate"
      className="border-t border-stone-300 bg-[#F6F3EC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.25em]"
            style={{ color: primaryColor }}
          >
            GIFT CARD & CORPORATE ORDER
          </span>
          <h2 className="font-serif-kr mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">
            선물과 단체 주문
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">
            선물 상자에 보내는 분의 마음을 적은 감사 카드를 함께 넣습니다.
            기업·단체 고객님은 희망 수량과 일정에 맞춰 견적을 요청하실 수 있습니다.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* 왼쪽: 감사 카드 문구 작성 & 실시간 미리보기 */}
          <div className="flex flex-col rounded-3xl border border-stone-300 bg-[#FAF8F4] p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <Gift className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-serif-kr text-base font-bold text-stone-900">
                  감사 카드 문구 미리 써보기
                </h3>
                <p className="text-[11px] text-stone-500">
                  만애옥 감사 선물세트(총 9팩 · 99,000원) 동봉 카드 시안
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {CARD_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setCardTo(preset.to);
                    setCardMessage(preset.message);
                    setCardFrom(preset.from);
                  }}
                  className="rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-medium text-stone-700 transition hover:border-stone-500 hover:bg-stone-50"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* 실제 한지 느낌 감사 카드 미리보기 */}
            <div className="mt-5 rounded-2xl border border-[#D4B886] bg-[#FFFDF8] p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-stone-200/80 pb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/manaeok/logo-horizontal.png"
                  alt="만애옥 로고"
                  className="h-6 w-auto object-contain"
                />
                <span className="font-serif-kr text-[11px] tracking-[0.18em] text-[#8B6229]">
                  歲月養味
                </span>
              </div>
              <p className="font-serif-kr mt-4 text-sm font-bold text-stone-900">
                {cardTo || '받는 분께'}
              </p>
              <p className="mt-2.5 min-h-[58px] whitespace-pre-line text-xs leading-relaxed text-stone-700">
                {cardMessage || '전하고 싶은 따뜻한 마음을 적어보세요.'}
              </p>
              <p className="font-serif-kr mt-4 text-right text-xs font-semibold text-stone-800">
                {cardFrom || '보내는 분 올림'}
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={cardTo}
                  onChange={(e) => setCardTo(e.target.value)}
                  placeholder="받는 분"
                  className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={cardFrom}
                  onChange={(e) => setCardFrom(e.target.value)}
                  placeholder="보내는 분"
                  className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <textarea
                rows={2}
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="감사 카드 문구를 입력해 주세요"
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <a
              href="#products"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-3 text-xs font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              <Gift className="h-3.5 w-3.5" />
              감사 선물세트(9팩) 보러가기
            </a>
          </div>

          {/* 오른쪽: 기업 · 단체 견적 요청 폼 */}
          <form
            onSubmit={handleSubmitQuote}
            className="flex flex-col rounded-3xl border border-stone-300 bg-[#FAF8F4] p-6 sm:p-7"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-[#F6F3EC]">
                <Building2 className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-serif-kr text-base font-bold text-stone-900">
                  기업 · 단체 선물 견적 요청
                </h3>
                <p className="text-[11px] text-stone-500">
                  요청 내용은 관리자실 문의함으로 바로 전달됩니다.
                </p>
              </div>
            </div>

            {submitted && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>단체 견적 요청이 정상 접수되었습니다. 아래 문의 게시판에서도 확인하실 수 있습니다.</span>
              </div>
            )}

            {submitError && (
              <div className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {submitError}
              </div>
            )}

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                  기업명 · 담당자명 *
                </label>
                <input
                  type="text"
                  required
                  value={corpName}
                  onChange={(e) => setCorpName(e.target.value)}
                  placeholder="예: ㈜OO기업 김담당"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                  연락처 *
                </label>
                <input
                  type="tel"
                  required
                  value={corpPhone}
                  onChange={(e) => setCorpPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                  희망 수량
                </label>
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="예: 30세트 / 50세트"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                  예산 (총액 또는 세트당)
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="예: 세트당 10만원 내외"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                  수령 희망일
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                  배송지 수
                </label>
                <input
                  type="text"
                  value={destinationCount}
                  onChange={(e) => setDestinationCount(e.target.value)}
                  placeholder="예: 개별 30곳 / 본사 1곳"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-[11px] font-semibold text-stone-700">
                추가 요청 사항
              </label>
              <textarea
                rows={3}
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="감사 카드 문구 인쇄 여부, 원하는 생선 구성 등을 자유롭게 남겨주세요."
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-stone-900 py-3 text-xs font-semibold text-[#F6F3EC] transition hover:bg-stone-800 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? '견적 요청 접수 중...' : '기업·단체 견적 요청하기'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/**
 * 4) 매장 예약 · 공식 채널 연결 & QR 단골 CRM 안내 섹션
 */
export function ManaeokChannelsSection({ primaryColor }: ManaeokSectionProps) {
  return (
    <section
      id="channels"
      className="border-t border-stone-300 bg-[#EFECE4] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.25em]"
            style={{ color: primaryColor }}
          >
            VISIT & OFFICIAL CHANNELS
          </span>
          <h2 className="font-serif-kr mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">
            매장에서 만나고, 집에서도 이어갑니다
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600">
            가락본점 예약부터 한남점 소식, 450℃ 화덕 조리 영상까지 만애옥 공식 채널에서 확인하세요.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_CHANNELS.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.id}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-stone-300 bg-[#FAF8F4] p-5 transition hover:-translate-y-0.5 hover:border-[#8B6229] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-stone-400 transition group-hover:text-stone-900" />
                  </div>
                  <p className="mt-3 text-[10px] font-semibold tracking-wider text-stone-400">
                    {ch.badge}
                  </p>
                  <h3 className="font-serif-kr mt-1 text-base font-bold text-stone-900">
                    {ch.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{ch.desc}</p>
                </div>
                <p
                  className="mt-4 text-xs font-semibold"
                  style={{ color: primaryColor }}
                >
                  {ch.handle}
                </p>
              </a>
            );
          })}
        </div>

        {/* QR 연결 단골 CRM 안내 스트립 */}
        <div className="mt-8 grid items-center gap-5 rounded-3xl border border-stone-300 bg-[#FAF8F4] p-6 md:grid-cols-[auto_1fr_1fr]">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
            style={{ backgroundColor: primaryColor }}
          >
            <QrCode className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
              가정용 고객 맞춤 안내
            </p>
            <p className="font-serif-kr mt-1 text-sm font-bold text-stone-900">
              &ldquo;지난번 드신 고등어 세 팩, 장바구니에 다시 담아 드릴까요?&rdquo;
            </p>
          </div>
          <div className="border-t border-stone-200 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
              선물 고객 맞춤 안내
            </p>
            <p className="font-serif-kr mt-1 text-sm font-bold text-stone-900">
              &ldquo;올해 설 선물 예약을 시작했습니다. 이번에 담은 생선을 만나 보세요.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
