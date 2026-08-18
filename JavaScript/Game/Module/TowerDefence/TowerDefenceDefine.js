"use strict";
var ETabType;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LEVEL_TEXT_COUNT_DOWN_WRAP = exports.LEVEL_TEXT_BOSS_RUSH_LOCKED = exports.LEVEL_TEXT_PRE_NORMAL_UNPASSED = exports.LEVEL_TEXT_LEVEL_LOCKED_TIP = exports.LEVEL_TEXT_SUB_LEVEL_PASSED = exports.LEVEL_TEXT_SUB_LEVEL_UNPASSED = exports.LEVEL_TEXT_SUB_LEVEL_LOCKED = exports.LEVEL_TEXT_DIFFICULTY_HARD = exports.LEVEL_TEXT_DIFFICULTY_NORMAL = exports.SETTLE_TEXT_RECORD_TITLE_NORMAL = exports.SETTLE_TEXT_RECORD_TITLE_CHALLENGE_LOSE = exports.SETTLE_TEXT_RECORD_TITLE_CHALLENGE = exports.SETTLE_TEXT_HIGHEST_SCORE = exports.SETTLE_TEXT_HIGHEST_TIME = exports.SETTLE_TEXT_TITLE_LOSE = exports.SETTLE_TEXT_TITLE_WIN = exports.SETTLE_TEXT_RESTART_BTN = exports.SETTLE_TEXT_EXIT_BTN = exports.EXIT_POPUP_TIPS_MULTI = exports.EXIT_POPUP_TIPS_SINGLE = exports.EXIT_POPUP_CONTENT = exports.EXIT_POPUP_TITLE = exports.inBattleQualitySpriteKey = exports.IN_BATTLE_SKILL_TITLE_BG_NORMAL = exports.IN_BATTLE_SKILL_TITLE_BG_CURRENT = exports.tabText = exports.ETabType = exports.entranceSet = exports.INSTANCE_FAIL = exports.INSTANCE_SUCCESS = exports.NIL_PHANTOM_ID = exports.DEFAULT_ID = void 0;
exports.DEFAULT_ID = 0;
exports.NIL_PHANTOM_ID = -1;
exports.INSTANCE_SUCCESS = 3018;
exports.INSTANCE_FAIL = 3017;
exports.entranceSet = new Set([8170, 8180, 8610]),
    function (e)
    {
        e[e.Single = 0] = "Single";
        e[e.Online = 1] = "Online"
    }(ETabType = exports.ETabType || (exports.ETabType = {}));
exports.tabText = {
    [ETabType.Single]: "OnlineGymnasium_SingleListName",
    [ETabType.Online]: "OnlineGymnasium_OnlineListName"
};
exports.IN_BATTLE_SKILL_TITLE_BG_CURRENT = "T_LordGymTitleBgB";
exports.IN_BATTLE_SKILL_TITLE_BG_NORMAL = "T_LordGymTitleBgA";
exports.inBattleQualitySpriteKey = {
    [1]: "SP_VisionlQualityA",
    2: "SP_VisionlQualityB",
    3: "SP_VisionlQualityC",
    4: "SP_VisionlQualityD",
    5: "SP_VisionlQualityE"
};
exports.EXIT_POPUP_TITLE = "TowerDefence_ExitTitle";
exports.EXIT_POPUP_CONTENT = "TowerDefence_ExitContent";
exports.EXIT_POPUP_TIPS_SINGLE = "TowerDefence_ExitTipsSingle";
exports.EXIT_POPUP_TIPS_MULTI = "TowerDefence_ExitTipsMulti";
exports.SETTLE_TEXT_EXIT_BTN = "Text_ButtonTextExit_Text";
exports.SETTLE_TEXT_RESTART_BTN = "Text_ChallengeAgain_Text";
exports.SETTLE_TEXT_TITLE_WIN = "Text_ChallengeSuccess_Text";
exports.SETTLE_TEXT_TITLE_LOSE = "TowerDefenceSettlement01";
exports.SETTLE_TEXT_HIGHEST_TIME = "TowerDefenceBestTime";
exports.SETTLE_TEXT_HIGHEST_SCORE = "TowerDefence_GPint";
exports.SETTLE_TEXT_RECORD_TITLE_CHALLENGE = "PrefabTextItem_3771425333_Text";
exports.SETTLE_TEXT_RECORD_TITLE_CHALLENGE_LOSE = "TowerDefencelose";
exports.SETTLE_TEXT_RECORD_TITLE_NORMAL = "PrefabTextItem_1350027209_Text";
exports.LEVEL_TEXT_DIFFICULTY_NORMAL = "TowerDefence_DifficultyNormal";
exports.LEVEL_TEXT_DIFFICULTY_HARD = "TowerDefence_DifficultyHard";
exports.LEVEL_TEXT_SUB_LEVEL_LOCKED = "TowerDefence_SubLevelLocked";
exports.LEVEL_TEXT_SUB_LEVEL_UNPASSED = "TowerDefence_SubLevelUnpassed";
exports.LEVEL_TEXT_SUB_LEVEL_PASSED = "TowerDefence_SubLevelPassed";
exports.LEVEL_TEXT_LEVEL_LOCKED_TIP = "TowerDefence_LevelLocked";
exports.LEVEL_TEXT_PRE_NORMAL_UNPASSED = "OnlineGymnasium_LevelRst";
exports.LEVEL_TEXT_BOSS_RUSH_LOCKED = "TowerDefence_Lcok_TipsText";
exports.LEVEL_TEXT_COUNT_DOWN_WRAP = "ActivityMowing_UnlockCondition";
//# sourceMappingURL=TowerDefenceDefine.js.map
