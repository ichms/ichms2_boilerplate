"use client";

import Link from "next/link";
import { AppLayout } from "@/components/layouts";
import {
  Button,
  Badge,
  Input,
  Card,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/primitives";
import {
  Plus,
  Download,
  ChevronRight,
  Check,
  Star,
  AlertCircle,
  Search,
  Mail,
  Eye,
  Settings,
  User,
  LogOut,
} from "lucide-react";

export default function Home() {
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
          <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8">
            shadcn/ui와 디자인 토큰을 결합한 완성도 높은 컴포넌트 시스템
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Badge variant="primary" leftElement={<Check size={12} />}>
              디자인 토큰
            </Badge>
            <Badge variant="success" leftElement={<Star size={12} />}>
              shadcn/ui
            </Badge>
            <Badge variant="secondary">Next.js 16+</Badge>
            <Badge variant="outline">Tailwind v4+</Badge>
          </div>
        </section>

        {/* Components Showcase */}
        <section className="max-w-6xl mx-auto space-y-16">
          {/* Button Component */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Button
              </h2>
              <p className="text-[var(--text-secondary)]">
                다양한 variant와 size를 지원하는 버튼 컴포넌트. asChild, 로딩 상태, 아이콘 지원
              </p>
            </div>
            
            <div className="space-y-6">
              {/* Variants */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="default">Default</Button>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="md">Medium</Button>
                  <Button variant="primary" size="lg">Large</Button>
                  <Button variant="outline" size="icon">
                    <Settings size={18} />
                  </Button>
                </div>
              </div>

              {/* With Icons */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  With Icons & Loading
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary" leftIcon={<Plus size={16} />}>
                    Add Item
                  </Button>
                  <Button variant="outline" rightIcon={<ChevronRight size={16} />}>
                    Next
                  </Button>
                  <Button variant="secondary" leftIcon={<Download size={16} />}>
                    Download
                  </Button>
                  <Button variant="primary" isLoading>
                    Loading...
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Badge Component */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Badge
              </h2>
              <p className="text-[var(--text-secondary)]">
                상태 표시 및 레이블용 배지. dot, 아이콘, size variants 지원
              </p>
            </div>
            
            <div className="space-y-6">
              {/* Variants */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="primary">Primary</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="error">Error</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                  <Badge variant="outline">Outline</Badge>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="primary" size="sm">Small</Badge>
                  <Badge variant="primary" size="md">Medium</Badge>
                  <Badge variant="primary" size="lg">Large</Badge>
                </div>
              </div>

              {/* With Features */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  With Dot & Icons
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="success" dot>Online</Badge>
                  <Badge variant="warning" dot>Away</Badge>
                  <Badge variant="primary" leftElement={<Star size={12} />}>
                    Featured
                  </Badge>
                  <Badge variant="success" leftElement={<Check size={12} />}>
                    Verified
                  </Badge>
                  <Badge variant="error" leftElement={<AlertCircle size={12} />}>
                    Critical
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Input Component */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Input
              </h2>
              <p className="text-[var(--text-secondary)]">
                텍스트 입력 필드. label, error, helperText, 아이콘 지원
              </p>
            </div>
            
            <div className="space-y-6">
              {/* Sizes */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  Sizes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input size="sm" placeholder="Small input" />
                  <Input size="md" placeholder="Medium input" />
                  <Input size="lg" placeholder="Large input" />
                </div>
              </div>

              {/* With Label & Error */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  With Label, Error & Helper Text
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    placeholder="email@example.com"
                    required
                  />
                  <Input
                    label="Password"
                    type="password"
                    placeholder="Enter password"
                    helperText="At least 8 characters"
                  />
                  <Input
                    label="Username"
                    placeholder="Enter username"
                    error="This username is taken"
                  />
                </div>
              </div>

              {/* With Icons */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-secondary)] mb-3">
                  With Icons
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    placeholder="Search..."
                    leftElement={<Search size={16} />}
                  />
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    leftElement={<Mail size={16} />}
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                    leftElement={<Eye size={16} />}
                    rightElement={
                      <button className="hover:text-[var(--text-primary)]">
                        <Eye size={16} />
                      </button>
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card Component */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Card
              </h2>
              <p className="text-[var(--text-secondary)]">
                Compound Component 패턴. variants, interactive, image 지원
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Elevated */}
              <Card variant="elevated" padding="lg">
                <Card.Header>
                  <Card.Title>Elevated Card</Card.Title>
                  <Card.Description>그림자가 있는 기본 카드</Card.Description>
                </Card.Header>
                <Card.Body className="mt-4">
                  <p className="text-sm text-[var(--text-secondary)]">
                    기본 스타일의 카드입니다.
                  </p>
                </Card.Body>
                <Card.Footer>
                  <Button variant="primary" size="sm">Action</Button>
                </Card.Footer>
              </Card>

              {/* Outlined */}
              <Card variant="outlined" padding="lg">
                <Card.Header>
                  <Card.Title>Outlined Card</Card.Title>
                  <Card.Description>테두리가 있는 카드</Card.Description>
                </Card.Header>
                <Card.Body className="mt-4">
                  <p className="text-sm text-[var(--text-secondary)]">
                    테두리로 구분된 카드입니다.
                  </p>
                </Card.Body>
                <Card.Footer>
                  <Button variant="outline" size="sm">Action</Button>
                </Card.Footer>
              </Card>

              {/* Interactive */}
              <Card
                variant="filled"
                padding="lg"
                interactive
                onCardClick={() => alert("카드 클릭!")}
              >
                <Card.Header>
                  <div className="flex items-center justify-between">
                    <Card.Title>Interactive</Card.Title>
                    <Badge variant="warning">Click me</Badge>
                  </div>
                  <Card.Description>클릭 가능한 카드</Card.Description>
                </Card.Header>
                <Card.Body className="mt-4">
                  <p className="text-sm text-[var(--text-secondary)]">
                    이 카드를 클릭해보세요!
                  </p>
                </Card.Body>
              </Card>
            </div>
          </div>

          {/* DropdownMenu Component */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                DropdownMenu
              </h2>
              <p className="text-[var(--text-secondary)]">
                Radix UI 기반 드롭다운 메뉴. 체크박스, 라디오, 서브메뉴 지원
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Open Menu</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <User className="mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="primary">Actions</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <Download className="mr-2" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Plus className="mr-2" />
                    Create New
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-[var(--color-error)]">
                    <AlertCircle className="mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center py-12 border-t border-[var(--border-default)]">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
              더 많은 예제를 확인하세요
            </h2>
            <p className="text-[var(--text-secondary)] mb-6">
              Storybook에서 모든 컴포넌트의 상세한 예제와 문서를 확인할 수 있습니다.
            </p>
            <Link href="http://localhost:6006" target="_blank">
              <Button variant="primary" size="lg" rightIcon={<ChevronRight size={20} />}>
                Storybook 열기
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
