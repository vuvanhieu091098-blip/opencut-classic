import type { ShortcutKey } from "@/actions/keybinding";
import type { TActionWithOptionalArgs } from "./types";

export type TActionCategory =
	| "playback"
	| "navigation"
	| "editing"
	| "selection"
	| "history"
	| "timeline"
	| "controls"
	| "assets";

export interface TActionBaseDefinition {
	description: string;
	category: TActionCategory;
	args?: Record<string, unknown>;
}

export interface TActionDefinition extends TActionBaseDefinition {
	defaultShortcuts?: readonly ShortcutKey[];
}

export const ACTIONS = {
	"toggle-play": {
		description: "Phát/Tạm dừng",
		category: "playback",
	},
	"stop-playback": {
		description: "Dừng phát",
		category: "playback",
	},
	"seek-forward": {
		description: "Tua tới 1 giây",
		category: "playback",
		args: { seconds: "number" },
	},
	"seek-backward": {
		description: "Tua lui 1 giây",
		category: "playback",
		args: { seconds: "number" },
	},
	"frame-step-forward": {
		description: "Tới 1 khung hình",
		category: "navigation",
	},
	"frame-step-backward": {
		description: "Lui 1 khung hình",
		category: "navigation",
	},
	"jump-forward": {
		description: "Nhảy tới 5 giây",
		category: "navigation",
		args: { seconds: "number" },
	},
	"jump-backward": {
		description: "Nhảy lui 5 giây",
		category: "navigation",
		args: { seconds: "number" },
	},
	"goto-start": {
		description: "Về đầu dòng thời gian",
		category: "navigation",
	},
	"goto-end": {
		description: "Về cuối dòng thời gian",
		category: "navigation",
	},
	split: {
		description: "Chia đoạn tại đầu phát",
		category: "editing",
	},
	"split-left": {
		description: "Chia và xóa phần trái",
		category: "editing",
	},
	"split-right": {
		description: "Chia và xóa phần phải",
		category: "editing",
	},
	"delete-selected": {
		description: "Xóa phần đang chọn",
		category: "editing",
	},
	"copy-selected": {
		description: "Sao chép đoạn đang chọn",
		category: "editing",
	},
	"paste-copied": {
		description: "Dán đoạn tại đầu phát",
		category: "editing",
	},
	"toggle-snapping": {
		description: "Bật/tắt tự hít vào mốc",
		category: "editing",
	},
	"toggle-ripple-editing": {
		description: "Bật/tắt chỉnh sửa dồn đoạn",
		category: "editing",
	},
	"toggle-source-audio": {
		description: "Tách hoặc khôi phục âm thanh gốc",
		category: "editing",
	},
	"select-all": {
		description: "Chọn tất cả đoạn",
		category: "selection",
	},
	"cancel-interaction": {
		description: "Hủy thao tác hiện tại",
		category: "controls",
	},
	"deselect-all": {
		description: "Bỏ chọn tất cả",
		category: "selection",
	},
	"duplicate-selected": {
		description: "Nhân bản đoạn đang chọn",
		category: "selection",
	},
	"toggle-elements-muted-selected": {
		description: "Tắt/bật tiếng đoạn đang chọn",
		category: "selection",
	},
	"toggle-elements-visibility-selected": {
		description: "Hiện/ẩn đoạn đang chọn",
		category: "selection",
	},
	"toggle-bookmark": {
		description: "Thêm/bỏ dấu mốc tại đầu phát",
		category: "timeline",
	},
	undo: {
		description: "Hoàn tác",
		category: "history",
	},
	redo: {
		description: "Làm lại",
		category: "history",
	},
	"remove-media-asset": {
		description: "Gỡ phương tiện",
		category: "assets",
		args: { projectId: "string", assetId: "string" },
	},
	"remove-media-assets": {
		description: "Gỡ nhiều phương tiện",
		category: "assets",
		args: { projectId: "string", assetIds: "string[]" },
	},
} as const satisfies Record<string, TActionBaseDefinition>;

export type TAction = keyof typeof ACTIONS;

export function isActionWithOptionalArgs(
	value: string,
): value is TActionWithOptionalArgs {
	return (
		value in ACTIONS &&
		value !== "remove-media-asset" &&
		value !== "remove-media-assets"
	);
}

const ACTION_DEFAULT_SHORTCUTS = [
	["toggle-play", ["space", "k"]],
	["seek-forward", ["l"]],
	["seek-backward", ["j"]],
	["frame-step-forward", ["right"]],
	["frame-step-backward", ["left"]],
	["jump-forward", ["shift+right"]],
	["jump-backward", ["shift+left"]],
	["goto-start", ["home", "enter"]],
	["goto-end", ["end"]],
	["split", ["s"]],
	["split-left", ["q"]],
	["split-right", ["w"]],
	["delete-selected", ["backspace", "delete"]],
	["copy-selected", ["ctrl+c"]],
	["paste-copied", ["ctrl+v"]],
	["toggle-snapping", ["n"]],
	["select-all", ["ctrl+a"]],
	["cancel-interaction", ["escape"]],
	["duplicate-selected", ["ctrl+d"]],
	["undo", ["ctrl+z"]],
	["redo", ["ctrl+shift+z", "ctrl+y"]],
] as const satisfies ReadonlyArray<
	readonly [TActionWithOptionalArgs, readonly ShortcutKey[]]
>;

const ACTION_DEFAULT_SHORTCUTS_BY_ACTION = new Map<
	TAction,
	readonly ShortcutKey[]
>(ACTION_DEFAULT_SHORTCUTS);

export function getActionDefinition({
	action,
}: {
	action: TAction;
}): TActionDefinition {
	return {
		...ACTIONS[action],
		defaultShortcuts: ACTION_DEFAULT_SHORTCUTS_BY_ACTION.get(action),
	};
}

export function getDefaultShortcuts(): Map<
	ShortcutKey,
	TActionWithOptionalArgs
> {
	const shortcuts = new Map<ShortcutKey, TActionWithOptionalArgs>();

	for (const [action, defaultShortcuts] of ACTION_DEFAULT_SHORTCUTS) {
		for (const shortcut of defaultShortcuts) {
			shortcuts.set(shortcut, action);
		}
	}

	return shortcuts;
}
