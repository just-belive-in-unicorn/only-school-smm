// ONLY SCHOOL SMM — типи компонентів (документація). Усі розміри — пікселі полотна 1080px.
export type Subject = 'ukr' | 'eng' | 'osnova' | 'hist' | 'bio' | 'math' | 'brand';
export interface CanvasProps { format?: '4:5' | '9:16' | '1:1'; subject?: Subject; bg?: 'ink' | 'chalk' | 'chalk-green' | 'paper' | 'subject' | 'orange'; photo?: string; shade?: boolean; scale?: number; children?: any }
export interface HeadlineProps { children: string; size?: 'xl' | 'l' | 'm' | 's'; align?: 'left' | 'center'; color?: string; script?: string; scriptColor?: string }
export interface TagProps { children: string; highlight?: string; tone?: 'main' | 'accent' | 'paper' | 'orange'; shape?: 'pill' | 'rect'; dot?: boolean; rotate?: number }
export interface HookTitleProps { title: string; size?: 'xl' | 'l' | 'm' | 's'; tease?: string; bridge?: string; plashka?: string; highlight?: string; plashkaTone?: 'main' | 'accent'; color?: string; shadow?: boolean }
export interface ColorCloudProps { x?: number; y?: number; w?: number; h?: number; tone?: 'accent' | 'main' }
export interface CtaButtonProps { children: string; tone?: 'main' | 'accent'; glow?: boolean; arrow?: boolean }
export interface InfoCardProps { subject?: Subject; icon?: string; text: string; highlight?: string; width?: number }
export interface ScheduleRowProps { subject: Subject; title: string; time: string; avatar?: string }
export interface ChatBubbleProps { children: string; time?: string; side?: 'out' | 'in' }
export interface TickerProps { items?: string[]; tone?: 'orange' | 'main'; bottom?: number; repeat?: number }
export interface DateTabsProps { tabs: { label: string; active?: boolean }[] }
export interface PostAnnounceProps { subject?: Subject; title?: string; script?: string; lead?: string; tag?: string; date?: string; ticker?: string[]; scale?: number }
export interface StoryWebinarProps { subject?: Subject; title?: string; label?: string; cta?: string; scarcity?: string; scale?: number }
export interface SquarePromoProps { subject?: Subject; photo?: string; title?: string; tabs?: { label: string; active?: boolean }[]; scale?: number }
export declare function Canvas(props: CanvasProps): any;
export declare function Headline(props: HeadlineProps): any;
export declare function Tag(props: TagProps): any;
export declare function CtaButton(props: CtaButtonProps): any;
export declare function InfoCard(props: InfoCardProps): any;
export declare function ScheduleRow(props: ScheduleRowProps): any;
export declare function ChatBubble(props: ChatBubbleProps): any;
export declare function Ticker(props: TickerProps): any;
export declare function DateTabs(props: DateTabsProps): any;
export declare function PostAnnounce(props: PostAnnounceProps): any;
export declare function StoryWebinar(props: StoryWebinarProps): any;
export declare function SquarePromo(props: SquarePromoProps): any;
export declare function HookTitle(props: HookTitleProps): any;
export declare function ColorCloud(props: ColorCloudProps): any;
