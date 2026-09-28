"use strict";

function TryGetInitialGuideGroupId(e)
{
    switch (e)
    {
        case exports.BASIC_GUIDE_LEVEL_ID:
            return exports.BASIC_GUIDE_GROUP_ID;
        case exports.BOTTLE_GUIDE_LEVEL_ID:
            return exports.BOTTLE_GUIDE_GROUP_ID;
        case exports.ICE_GUIDE_LEVEL_ID:
            return exports.ICE_GUIDE_GROUP_ID;
        case exports.HOURGLASS_GUIDE_LEVEL_ID:
            return exports.HOURGLASS_GUIDE_GROUP_ID;
        default:
            return
    }
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TryGetInitialGuideGroupId = exports.ROLE_SELECT_SWITCH_SEQUENCE = exports.LEVEL_DETAIL_INFO_TITLE_BG_ENDLESS = exports.LEVEL_DETAIL_INFO_TITLE_BG_NORMAL = exports.LEVEL_DETAIL_BG_ENDLESS = exports.LEVEL_DETAIL_BG_NORMAL = exports.ROLE_SPINE_POSE_ANIM = exports.ROLE_SPINE_IDLE_ANIM = exports.ROLE_SKILL_ENERGY_TEXT_ID = exports.ROLE_LOCK_BUTTON_TEXT_ID = exports.ROLE_SELECT_CONFIRM_TEXT_ID = exports.ENV_NO_EFFECT_TEXT_ID = exports.HARD_LOCK_TIPS_TEXT_ID = exports.LEVEL_DETAIL_TITLE_TEXT_ID = exports.DIFFICULTY_HARD_TEXT_ID = exports.DIFFICULTY_NORMAL_TEXT_ID = exports.STAGE_GOAL_PIECE_BOTTLE_TEXT_ID = exports.STAGE_GOAL_PIECE_HOURGLASS_TEXT_ID = exports.STAGE_GOAL_ENDLESS_TEXT_ID = exports.STAGE_GOAL_GEM_NUM_TEXT_ID = exports.STAGE_GOAL_POINTS_TEXT_ID = exports.ENDLESS_NO_SCORE_TEXT_ID = exports.ENDLESS_SCORE_TEXT_ID = exports.CHAPTER_PROGRESS_TEXT_ID = exports.CHAPTER_DONE_TEXT_ID = exports.LOCK_PRE_TEXT_ID = exports.LOCK_TIME_TEXT_ID = exports.SETTLE_REASON_QUIT = exports.SETTLE_REASON_NORMAL = exports.HOURGLASS_GUIDE_GROUP_ID = exports.ICE_GUIDE_GROUP_ID = exports.BOTTLE_GUIDE_GROUP_ID = exports.BASIC_GUIDE_GROUP_ID = exports.HOURGLASS_GUIDE_LEVEL_ID = exports.ICE_GUIDE_LEVEL_ID = exports.BOTTLE_GUIDE_LEVEL_ID = exports.BASIC_GUIDE_LEVEL_ID = exports.MATCH_THREE_GAMEPLAY_HELP_ID = exports.MATCH_THREE_ROLE_SWITCH_BTN_RED_DOT_KEY = exports.MATCH_THREE_ROLE_NEW_RED_DOT_KEY = exports.MATCH_THREE_ROLE_UNLOCK_TIP_KEY = exports.MATCH_THREE_SELECTED_ROLE_KEY = exports.MATCH_THREE_LEVEL_CLICKED_KEY = exports.ENDLESS_CHAPTER = void 0;
exports.ENDLESS_CHAPTER = 8;
exports.MATCH_THREE_LEVEL_CLICKED_KEY = 1;
exports.MATCH_THREE_SELECTED_ROLE_KEY = 2;
exports.MATCH_THREE_ROLE_UNLOCK_TIP_KEY = 3;
exports.MATCH_THREE_ROLE_NEW_RED_DOT_KEY = 4;
exports.MATCH_THREE_ROLE_SWITCH_BTN_RED_DOT_KEY = 5;
exports.MATCH_THREE_GAMEPLAY_HELP_ID = 683;
exports.BASIC_GUIDE_LEVEL_ID = 100011;
exports.BOTTLE_GUIDE_LEVEL_ID = 100021;
exports.ICE_GUIDE_LEVEL_ID = 100031;
exports.HOURGLASS_GUIDE_LEVEL_ID = 100051;
exports.BASIC_GUIDE_GROUP_ID = 20602;
exports.BOTTLE_GUIDE_GROUP_ID = 20605;
exports.ICE_GUIDE_GROUP_ID = 20607;
exports.HOURGLASS_GUIDE_GROUP_ID = 20608;
exports.SETTLE_REASON_NORMAL = 1;
exports.SETTLE_REASON_QUIT = 2;
exports.LOCK_TIME_TEXT_ID = "MatchThree_TimeCountdown";
exports.LOCK_PRE_TEXT_ID = "MatchThree_FinishPrestage";
exports.CHAPTER_DONE_TEXT_ID = "MatchThree_Completed";
exports.CHAPTER_PROGRESS_TEXT_ID = "MatchThree_Ongoing";
exports.ENDLESS_SCORE_TEXT_ID = "MatchThree_BestRecord";
exports.ENDLESS_NO_SCORE_TEXT_ID = "MatchThree_NoRecord";
exports.STAGE_GOAL_POINTS_TEXT_ID = "MatchThree_StageGoal_Points";
exports.STAGE_GOAL_GEM_NUM_TEXT_ID = "MatchThree_StageGoal_GemNum";
exports.STAGE_GOAL_ENDLESS_TEXT_ID = "MatchThree_StageGoal_Endless";
exports.STAGE_GOAL_PIECE_HOURGLASS_TEXT_ID = "PieceName_2004";
exports.STAGE_GOAL_PIECE_BOTTLE_TEXT_ID = "PieceName_2003";
exports.DIFFICULTY_NORMAL_TEXT_ID = "Tetristext_06";
exports.DIFFICULTY_HARD_TEXT_ID = "Tetristext_07";
exports.LEVEL_DETAIL_TITLE_TEXT_ID = "MatchThree_LevelDetailTitle";
exports.HARD_LOCK_TIPS_TEXT_ID = "Tetristext_14";
exports.ENV_NO_EFFECT_TEXT_ID = "Weather_NoEffect";
exports.ROLE_SELECT_CONFIRM_TEXT_ID = "RolePanel_Confirm";
exports.ROLE_LOCK_BUTTON_TEXT_ID = "RolePanel_Locked";
exports.ROLE_SKILL_ENERGY_TEXT_ID = "MatchThreeRoleRecharge";
exports.ROLE_SPINE_IDLE_ANIM = "idle";
exports.ROLE_SPINE_POSE_ANIM = "pose";
exports.LEVEL_DETAIL_BG_NORMAL = "/Game/Aki/UI/UIResources/Common/Image/BgCgBig/Activity/Activity37/Match3Game/T_LevelDetailBg1.T_LevelDetailBg1";
exports.LEVEL_DETAIL_BG_ENDLESS = "/Game/Aki/UI/UIResources/Common/Image/BgCgBig/Activity/Activity37/Match3Game/T_LevelDetailBg2.T_LevelDetailBg2";
exports.LEVEL_DETAIL_INFO_TITLE_BG_NORMAL = "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity37/Match3Game/LevelDetail/SP_InfoTitleBg1.SP_InfoTitleBg1";
exports.LEVEL_DETAIL_INFO_TITLE_BG_ENDLESS = "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity37/Match3Game/LevelDetail/SP_InfoTitleBg2.SP_InfoTitleBg2";
exports.ROLE_SELECT_SWITCH_SEQUENCE = "Swtich";
exports.TryGetInitialGuideGroupId = TryGetInitialGuideGroupId;
//# sourceMappingURL=MatchThreeDefine.js.map
