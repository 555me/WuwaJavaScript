"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.QUICK_HACK_MONSTER_MARK_UPLOAD_TIME = exports.QUICK_HACK_MARK_BLUE_COLOR = exports
    .QUICK_HACK_MARK_RED_COLOR = exports.QUICK_HACK_AUDIO_BATTLE_USE_SKILL = exports
    .QUICK_HACK_AUDIO_BATTLE_SELECT_SKILL = exports.QUICK_HACK_AUDIO_BATTLE_MARKS_FINISH = exports
    .QUICK_HACK_AUDIO_BATTLE_MARKS_LOOP = exports.QUICK_HACK_AUDIO_COMMON_SELECT_SKILL = exports
    .QUICK_HACK_AUDIO_COMMON_MARKS_FINISH = exports.QUICK_HACK_AUDIO_COMMON_MARKS_LOOP = exports
    .QUICK_HACK_SCREEN_TARGET_EXTEND_Y = exports.QUICK_HACK_SCREEN_TARGET_EXTEND_X = exports
    .QUICK_HACK_POST_PROCESS_EFFECT_PATH = exports.QUICK_HACK_SKILL_DISABLE_CLICK_COLOR = exports
    .QUICK_HACK_SKILL_ENABLE_CLICK_COLOR = exports.battleViewExcludeChildren = exports.QUICK_HACK_RAM_SELECTED_Y_MAX =
    exports.QUICK_HACK_RAM_SELECTED_Y_MIN = exports.QUICK_HACK_RAM_SELECTED_FRAME_PER_SECOND = exports
    .QUICK_HACK_RAM_SELECTED_MAX_FRAME = exports.QUICK_HACK_RAM_SELECTED_CURVE = exports.QUICK_HACK_PER_RAM_WIDTH =
    exports.QUICK_HACK_FORCE_EXIT_LONG_PRESS = exports.QUICK_HACK_TRY_EXIT_LONG_PRESS = exports
    .QUICK_HACK_AUTO_USE_SKILL_LONG_PRESS = exports.quickHackSkillItemOffsets = exports.QUICK_HACK_NO_TARGET_TEXT =
    exports.QUICK_HACK_SKILL_UPLOAD_TEXT = exports.QUICK_HACK_SKILL_DURATION_TEXT = exports
    .QUICK_HACK_SKILL_DISABLE_STATE_TEXT = exports.QUICK_HACK_SKILL_ENABLE_STATE_TEXT = exports
    .QUICK_HACK_TARGET_HAS_BEEN_HACK_TEXT = exports.QUICK_HACK_MONSTER_NOT_MATCH_TEXT = exports
    .QUICK_HACK_USAGE_COUNT_NOT_ENOUGH_TEXT = exports.QUICK_HACK_RAM_NOT_ENOUGH_TEXT = exports
    .QUICK_HACK_TARGET_NOT_MATCH_TEXT = exports.QUICK_HACK_CONDITION_FAIL_TEXT = exports
    .QUICK_HACK_DURATION_LIMIT_TEXT = exports.QUICK_HACK_RAM_TITLE_TEXT = exports.QUICK_HACK_MARKS_ITEM = exports
    .QUICK_HACK_SKILL_DISABLE_TAG_BG = exports.QUICK_HACK_SKILL_ENABLE_TAG_BG = exports
    .QUICK_HACK_SKILL_DISABLE_RAM_ICON = exports.QUICK_HACK_SKILL_ENABLE_RAM_ICON = exports
    .QUICK_HACK_SKILL_DISABLE_ICON_BG = exports.QUICK_HACK_SKILL_ENABLE_ICON_BG = exports
    .QUICK_HACK_SKILL_DISABLE_HOLD_BG = exports.QUICK_HACK_SKILL_DISABLE_BG = exports.QUICK_HACK_SKILL_ENABLE_HOLD_BG =
    exports.QUICK_HACK_SKILL_ENABLE_BG = void 0, exports.QUICK_HACK_MARK_PROGRESS_RED = exports
    .QUICK_HACK_MARK_BACKGROUND_RED = exports.QUICK_HACK_MARK_PROGRESS_BLUE = exports.QUICK_HACK_MARK_BACKGROUND_BLUE =
    void 0, exports.QUICK_HACK_SKILL_ENABLE_BG = "QuickHackSkillEnableBg", exports.QUICK_HACK_SKILL_ENABLE_HOLD_BG =
    "QuickHackSkillEnableHoldBg", exports.QUICK_HACK_SKILL_DISABLE_BG = "QuickHackSkillDisableBg", exports
    .QUICK_HACK_SKILL_DISABLE_HOLD_BG = "QuickHackSkillDisableHoldBg", exports.QUICK_HACK_SKILL_ENABLE_ICON_BG =
    "QuickHackSkillEnableIconBg", exports.QUICK_HACK_SKILL_DISABLE_ICON_BG = "QuickHackSkillDisableIconBg", exports
    .QUICK_HACK_SKILL_ENABLE_RAM_ICON = "QuickHackSkillEnableRamIcon", exports.QUICK_HACK_SKILL_DISABLE_RAM_ICON =
    "QuickHackSkillDisableRamIcon", exports.QUICK_HACK_SKILL_ENABLE_TAG_BG = "QuickHackSkillEnableTagBg", exports
    .QUICK_HACK_SKILL_DISABLE_TAG_BG = "QuickHackSkillDisableTagBg", exports.QUICK_HACK_MARKS_ITEM =
    "QuickHackMarksItem", exports.QUICK_HACK_RAM_TITLE_TEXT = "QuickHack_Desc_1", exports
    .QUICK_HACK_DURATION_LIMIT_TEXT = "QuickHack_Desc_2", exports.QUICK_HACK_CONDITION_FAIL_TEXT =
    "QuickHack_Prohibit_1", exports.QUICK_HACK_TARGET_NOT_MATCH_TEXT = "QuickHack_Prohibit_2", exports
    .QUICK_HACK_RAM_NOT_ENOUGH_TEXT = "QuickHack_Prohibit_3", exports.QUICK_HACK_USAGE_COUNT_NOT_ENOUGH_TEXT =
    "QuickHack_Prohibit_4", exports.QUICK_HACK_MONSTER_NOT_MATCH_TEXT = "QuickHack_Prohibit_5", exports
    .QUICK_HACK_TARGET_HAS_BEEN_HACK_TEXT = "QuickHack_Prohibit_6", exports.QUICK_HACK_SKILL_ENABLE_STATE_TEXT =
    "Skill_10001511_HackSkill101", exports.QUICK_HACK_SKILL_DISABLE_STATE_TEXT = "Skill_10001511_HackSkill102", exports
    .QUICK_HACK_SKILL_DURATION_TEXT = "QuickHack_SkillMessage_1", exports.QUICK_HACK_SKILL_UPLOAD_TEXT =
    "QuickHack_SkillMessage_2", exports.QUICK_HACK_NO_TARGET_TEXT = "ShipTogetherViewCanNotOpenWhenMoving", exports
    .quickHackSkillItemOffsets = [0, -10, -30, -40, -20, 20, 50], exports.QUICK_HACK_AUTO_USE_SKILL_LONG_PRESS =
    "QuickHackAutoUseSkillLongPressTime", exports.QUICK_HACK_TRY_EXIT_LONG_PRESS = "QuickHackTryExitLongPressTime",
    exports.QUICK_HACK_FORCE_EXIT_LONG_PRESS = "QuickHackForceExitLongPressTime", exports.QUICK_HACK_PER_RAM_WIDTH = 28,
    exports.QUICK_HACK_RAM_SELECTED_CURVE =
    "/Game/Aki/UI/UIResources/UiLevel/Curve/CyberSynergy/Curve_BarPawY.Curve_BarPawY", exports
    .QUICK_HACK_RAM_SELECTED_MAX_FRAME = 34, exports.QUICK_HACK_RAM_SELECTED_FRAME_PER_SECOND = 60, exports
    .QUICK_HACK_RAM_SELECTED_Y_MIN = 0, exports.QUICK_HACK_RAM_SELECTED_Y_MAX = 6, exports.battleViewExcludeChildren = [
        14, 13, 17, 16
    ], exports.QUICK_HACK_SKILL_ENABLE_CLICK_COLOR = "#55DAFFFF", exports.QUICK_HACK_SKILL_DISABLE_CLICK_COLOR =
    "#FF5753FF", exports.QUICK_HACK_POST_PROCESS_EFFECT_PATH =
    "/Game/Aki/Effect/DataAsset/FilterDA/DA_PostProcess_Filter_Green.DA_PostProcess_Filter_Green", exports
    .QUICK_HACK_SCREEN_TARGET_EXTEND_X = 500, exports.QUICK_HACK_SCREEN_TARGET_EXTEND_Y = 250, exports
    .QUICK_HACK_AUDIO_COMMON_MARKS_LOOP = "play_ui_focus_mode_scanning_loop", exports
    .QUICK_HACK_AUDIO_COMMON_MARKS_FINISH = "play_ui_focus_mode_scanning_qh_done", exports
    .QUICK_HACK_AUDIO_COMMON_SELECT_SKILL = "play_ui_focus_mode_scanning_choice", exports
    .QUICK_HACK_AUDIO_BATTLE_MARKS_LOOP = "play_role_lucy_bat_burst01_qh_loop", exports
    .QUICK_HACK_AUDIO_BATTLE_MARKS_FINISH = "play_role_lucy_bat_burst01_qh_done", exports
    .QUICK_HACK_AUDIO_BATTLE_SELECT_SKILL = "play_role_lucy_bat_burst01_qh_select", exports
    .QUICK_HACK_AUDIO_BATTLE_USE_SKILL = "play_role_lucy_bat_burst01_qh_scanning", exports.QUICK_HACK_MARK_RED_COLOR =
    "#FF4F4BFF", exports.QUICK_HACK_MARK_BLUE_COLOR = "#6CF4F8FF", exports.QUICK_HACK_MONSTER_MARK_UPLOAD_TIME = 200,
    exports.QUICK_HACK_MARK_BACKGROUND_BLUE = "QuickHackMarkBackgroundBlue", exports.QUICK_HACK_MARK_PROGRESS_BLUE =
    "QuickHackMarkProgressBlue", exports.QUICK_HACK_MARK_BACKGROUND_RED = "QuickHackMarkBackgroundRed", exports
    .QUICK_HACK_MARK_PROGRESS_RED = "QuickHackMarkProgressRed";
//# sourceMappingURL=QuickHackDefine.js.map
