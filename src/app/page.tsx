"use client";

import { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layouts";
import { Button, Badge, Input, Card } from "@/components/primitives";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = () => {
    setIsLoading(true);
    setTimeout(() => {
      alert(`구독 신청: ${email}`);
      setIsLoading(false);
      setEmail("");
    }, 1500);
  };

  return (
    <AppLayout
      header={
        <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            ICHMS2 Boilerplate
          </h1>
          <nav className="flex gap-2">
            <Link href="http://localhost:6006" target="_blank">
              <Button variant="ghost" size="sm">
                Storybook
              </Button>
            </Link>
            
          </nav>
        </div>
      }
      footer={
        <div className="container mx-auto px-4 md:px-6 py-8 text-center text-[var(--text-secondary)] text-sm">
          © 2026 ICHMS2 Boilerplate. Built with Next.js 16+ & Tailwind CSS v4+
        </div>
      }
    >
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto text-center mb-20">
        

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
            Figma 디자인 시스템 기반
            <br />
            <span className="text-[var(--color-primary)]">Next.js 보일러플레이트</span>
          </h1>


         
        </section>

        {/* Component Showcase Cards */}
        <section className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-4">
              컴포넌트
            </h2>
          
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Button Card */}
            <Card variant="elevated" padding="lg">
              <Card.Header>
                <Card.Title>Button</Card.Title>
                <Card.Description>다양한 스타일과 상태를 지원하는 버튼</Card.Description>
              </Card.Header>
              <Card.Body className="mt-4 space-y-3">
                <Button variant="primary" fullWidth>
                  Primary Button
                </Button>
                <Button variant="outline" fullWidth>
                  Outline Button
                </Button>
                <Button variant="ghost" fullWidth size="sm">
                  Ghost Button
                </Button>
              </Card.Body>
              
            </Card>

            {/* Input Card */}
            <Card variant="elevated" padding="lg">
              <Card.Header>
                <Card.Title>Input</Card.Title>
                <Card.Description>폼 입력을 위한 다양한 인풋 컴포넌트</Card.Description>
              </Card.Header>
              <Card.Body className="mt-4 space-y-3">
                <Input
                  type="text"
                  placeholder="기본 입력"
                />
                <Input
                  type="email"
                  placeholder="이메일 입력"
                  label="이메일"
                />
                <Input
                  type="text"
                  placeholder="비활성 상태"
                  disabled
                />
              </Card.Body>
             
            </Card>

            {/* Badge Card */}
            <Card variant="elevated" padding="lg">
              <Card.Header>
                <Card.Title>Badge</Card.Title>
                <Card.Description>상태 표시 및 레이블용 뱃지</Card.Description>
              </Card.Header>
              <Card.Body className="mt-4 flex flex-wrap gap-2">
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
              </Card.Body>
             
            </Card>
          </div>
        </section>

        {/* Interactive Card Examples */}
        <section className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-4">
              카드 컴포넌트 예제
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Image Card */}
            <Card variant="elevated" padding="none">
              <Card.Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop"
                alt="Team collaboration"
                aspectRatio="video"
              />
              <div className="p-6">
                <Card.Header>
                  <div className="flex items-center justify-between">
                    <Card.Title>팀 협업</Card.Title>
                    <Badge variant="success">활성</Badge>
                  </div>
                  <Card.Description>5명의 멤버</Card.Description>
                </Card.Header>
                <Card.Body className="mt-4">
                  <p className="text-sm text-[var(--text-secondary)]">
                    새로운 프로젝트를 함께 진행하고 있습니다.
                  </p>
                </Card.Body>
                <Card.Footer>
                  <Button variant="primary" size="sm" fullWidth>
                    자세히 보기
                  </Button>
                </Card.Footer>
              </div>
            </Card>

            {/* Stats Card */}
            <Card variant="filled" padding="lg">
              <Card.Header>
                <Card.Title>프로젝트 통계</Card.Title>
                <Card.Description>실시간 업데이트</Card.Description>
              </Card.Header>
              <Card.Body className="mt-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">총 사용자</span>
                    <span className="text-2xl font-bold text-[var(--color-primary)]">1,234</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">활성 사용자</span>
                    <span className="text-2xl font-bold text-[var(--color-success)]">567</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)]">만족도</span>
                    <span className="text-2xl font-bold text-[var(--color-warning)]">89%</span>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Interactive Card */}
            <Card
              variant="outlined"
              padding="lg"
              interactive
              onCardClick={() => alert("카드를 클릭했습니다!")}
            >
              <Card.Header>
                <Card.Title>인터랙티브 카드</Card.Title>
                <Card.Description>클릭해보세요</Card.Description>
              </Card.Header>
              <Card.Body className="mt-4">
                <p className="text-[var(--text-secondary)]">
                  이 카드는 클릭 가능합니다. 호버 효과와 클릭 이벤트를 지원합니다.
                </p>
              </Card.Body>
              <Card.Footer>
                <Badge variant="warning">Interactive</Badge>
              </Card.Footer>
            </Card>
          </div>
        </section>

        
      </div>
    </AppLayout>
  );
}
