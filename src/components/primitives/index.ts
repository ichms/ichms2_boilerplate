/**
 * Primitives (Atoms)
 * 
 * 가장 기본적인 UI 요소들입니다.
 * - Button, Input, Badge, Icon 등
 * - 단일 책임 원칙 (Single Responsibility Principle)
 * - 재사용 가능하고 독립적인 컴포넌트
 */

export { Button, type ButtonProps } from "./Button";
export { Input, type InputProps } from "./Input";
export { Badge, type BadgeProps } from "./Badge";
export {
  Card,
  type CardProps,
  type CardHeaderProps,
  type CardTitleProps,
  type CardDescriptionProps,
  type CardBodyProps,
  type CardFooterProps,
  type CardImageProps,
} from "./Card";
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
  type DropdownMenuContentProps,
} from "./DropdownMenu";
