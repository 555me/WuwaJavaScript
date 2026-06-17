"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FLAG_CHALLENGE_SETTLE_AUTO_LEAVE_TIME = exports.FLAG_CHALLENGE_EXP_PROGRESS_STEP = exports.FLAG_CHALLENGE_EXP_ITEM_COUNT = exports.FLAG_CHALLENGE_EXP_ITEM_CROSS_LEVEL_DIFF = exports.FLAG_CHALLENGE_EXP_ITEM_TWEEN_INTERVA = exports.FLAG_CHALLENGE_CHARACTER_BUFF_TIPS_PARAM = exports.EXTRA_TEMP_FLAG_CHALLENGE_MAX_LEVEL = exports.EXTRA_TEMP_FLAG_CHALLENGE_MAX_LEVEL_BUFF_ID = exports.flagChallengeStyleVideoPath = exports.flagChallengeStyleRes = void 0;
exports.flagChallengeStyleRes = {
    [1]:
    {
        LevelTabItemNormal: "T_MoraleTabNorGreen",
        LevelTabItemHover: "T_MoraleTabHoldGreen",
        LevelTabItemSelect: "T_MoraleTabSleGreen",
        AreaItemBg: "T_MoraleItemBgGreen",
        AreaItemLevelBg: "SP_MoraleMonsterLvGreen",
        AreaItemMap1: "T_MoraleMapGreen01",
        AreaItemMap2: "T_MoraleMapGreen02",
        AreaItemMap3: "T_MoraleMapGreen03",
        AreaItemMap4: "T_MoraleMapGreen04",
        AreaItemMap5: "T_MoraleMapGreen05",
        LevelMapBg: "T_MoraleMapBgGreen",
        LevelMapTopBg: "T_MoraleMapBgTopGreen",
        LevelListLight: "T_MoraleListLightGreen",
        LevelSetOffLight: "T_MoraleLightSetoffGreen",
        LevelFrame: "T_MoraleFrameGreen",
        LevelTitleBg: "T_MoraleTitleBgGreen",
        AreaDetailItemBg1: "T_MoraleGreenItem1",
        AreaDetailItemBg2: "T_MoraleGreenItem2",
        AreaDetailItemBg3: "T_MoraleGreenItem3",
        AreaDetailItemBg4: "T_MoraleGreenItem4",
        AreaDetailItemBg5: "T_MoraleGreenItem5",
        StrongholdItemIncompleteBg1: "T_UnOccFlagLargerGreenNor",
        StrongholdItemCompleteBg1: "T_UnOccFlagLargerGreenDone",
        StrongholdItemIncompleteIcon1: "T_UnOccFlagLargerGreenNor1",
        StrongholdItemCompleteIcon1: "T_UnOccFlagLargerGreenDone1",
        StrongholdItemIncompleteBg2: "T_UnOccFlagBossGreenNor",
        StrongholdItemCompleteBg2: "T_UnOccFlagBossGreenDone",
        StrongholdItemIncompleteIcon2: "T_UnOccFlagBossGreenNor1",
        StrongholdItemCompleteIcon2: "T_UnOccFlagBossGreenDone1",
        MaskBg: "T_MoraleMaskGreen"
    },
    2:
    {
        LevelTabItemNormal: "T_MoraleTabNorYellow",
        LevelTabItemHover: "T_MoraleTabHoldYellow",
        LevelTabItemSelect: "T_MoraleTabSleYellow",
        AreaItemBg: "T_MoraleItemBgYellow",
        AreaItemLevelBg: "SP_MoraleMonsterLvYellow",
        AreaItemMap1: "T_MoraleMapYellow01",
        AreaItemMap2: "T_MoraleMapYellow02",
        AreaItemMap3: "T_MoraleMapYellow03",
        AreaItemMap4: "T_MoraleMapYellow04",
        AreaItemMap5: "T_MoraleMapYellow05",
        LevelMapBg: "T_MoraleMapBgYellow",
        LevelMapTopBg: "T_MoraleMapBgTopYellow",
        LevelListLight: "T_MoraleListLightYellow",
        LevelSetOffLight: "T_MoraleLightSetoffYellow",
        LevelFrame: "T_MoraleFrameYellow",
        LevelTitleBg: "T_MoraleTitleBgYellow",
        AreaDetailItemBg1: "T_MoraleYellowItem1",
        AreaDetailItemBg2: "T_MoraleYellowItem2",
        AreaDetailItemBg3: "T_MoraleYellowItem3",
        AreaDetailItemBg4: "T_MoraleYellowItem4",
        AreaDetailItemBg5: "T_MoraleYellowItem5",
        StrongholdItemIncompleteBg1: "T_UnOccFlagLargerYellowNor",
        StrongholdItemCompleteBg1: "T_UnOccFlagLargerYellowDone",
        StrongholdItemIncompleteIcon1: "T_UnOccFlagLargerYellowNor1",
        StrongholdItemCompleteIcon1: "T_UnOccFlagLargerYellowDone1",
        StrongholdItemIncompleteBg2: "T_UnOccFlagBossYellowNor",
        StrongholdItemCompleteBg2: "T_UnOccFlagBossYellowDone",
        StrongholdItemIncompleteIcon2: "T_UnOccFlagBossYellowNor1",
        StrongholdItemCompleteIcon2: "T_UnOccFlagBossYellowDone1",
        MaskBg: "T_MoraleMaskYellow"
    },
    3:
    {
        LevelTabItemNormal: "T_MoraleTabNorRed",
        LevelTabItemHover: "T_MoraleTabHoldRed",
        LevelTabItemSelect: "T_MoraleTabSleRed",
        AreaItemBg: "T_MoraleItemBgRed",
        AreaItemLevelBg: "SP_MoraleMonsterLvRed",
        AreaItemMap1: "T_MoraleMapRed01",
        AreaItemMap2: "T_MoraleMapRed02",
        AreaItemMap3: "T_MoraleMapRed03",
        AreaItemMap4: "T_MoraleMapRed04",
        AreaItemMap5: "T_MoraleMapRed05",
        LevelMapBg: "T_MoraleMapBgRed",
        LevelMapTopBg: "T_MoraleMapBgTopRed",
        LevelListLight: "T_MoraleListLightRed",
        LevelSetOffLight: "T_MoraleLightSetoffRed",
        LevelFrame: "T_MoraleFrameRed",
        LevelTitleBg: "T_MoraleTitleBgRed",
        AreaDetailItemBg1: "T_MoraleRedItem1",
        AreaDetailItemBg2: "T_MoraleRedItem2",
        AreaDetailItemBg3: "T_MoraleRedItem3",
        AreaDetailItemBg4: "T_MoraleRedItem4",
        AreaDetailItemBg5: "T_MoraleRedItem5",
        StrongholdItemIncompleteBg1: "T_UnOccFlagLargerRedNor",
        StrongholdItemCompleteBg1: "T_UnOccFlagLargerRedDone",
        StrongholdItemIncompleteIcon1: "T_UnOccFlagLargerRedNor1",
        StrongholdItemCompleteIcon1: "T_UnOccFlagLargerRedDone1",
        StrongholdItemIncompleteBg2: "T_UnOccFlagBossRedNor",
        StrongholdItemCompleteBg2: "T_UnOccFlagBossRedDone",
        StrongholdItemIncompleteIcon2: "T_UnOccFlagBossRedNor1",
        StrongholdItemCompleteIcon2: "T_UnOccFlagBossRedDone1",
        MaskBg: "T_MoraleMaskRed"
    },
    4:
    {
        LevelTabItemNormal: "T_MoraleTabNorRed",
        LevelTabItemHover: "T_MoraleTabHoldRed",
        LevelTabItemSelect: "T_MoraleTabSleRed",
        AreaItemBg: "T_MoraleItemBgRed",
        AreaItemLevelBg: "SP_MoraleMonsterLvRed",
        AreaItemMap1: "T_MoraleMapRed01",
        AreaItemMap2: "T_MoraleMapHide2",
        AreaItemMap3: "T_MoraleMapHide3",
        AreaItemMap4: "T_MoraleMapHide4",
        AreaItemMap5: "T_MoraleMapRed05",
        LevelMapBg: "T_MoraleMapBgRed",
        LevelMapTopBg: "T_MoraleMapBgTopRed",
        LevelListLight: "T_MoraleListLightRed",
        LevelSetOffLight: "T_MoraleLightSetoffRed",
        LevelFrame: "T_MoraleFrameRed",
        LevelTitleBg: "T_MoraleTitleBgRed",
        AreaDetailItemBg1: "T_MoraleRedItem1",
        AreaDetailItemBg2: "T_MoraleRedItem2",
        AreaDetailItemBg3: "T_MoraleRedItem3",
        AreaDetailItemBg4: "T_MoraleRedItem4",
        AreaDetailItemBg5: "T_MoraleRedItem5",
        StrongholdItemIncompleteBg1: "T_UnOccFlagLargerRedNor",
        StrongholdItemCompleteBg1: "T_UnOccFlagLargerRedDone",
        StrongholdItemIncompleteIcon1: "T_UnOccFlagLargerRedNor1",
        StrongholdItemCompleteIcon1: "T_UnOccFlagLargerRedDone1",
        StrongholdItemIncompleteBg2: "T_UnOccFlagBossRedNor",
        StrongholdItemCompleteBg2: "T_UnOccFlagBossRedDone",
        StrongholdItemIncompleteIcon2: "T_UnOccFlagBossRedNor1",
        StrongholdItemCompleteIcon2: "T_UnOccFlagBossRedDone1",
        MaskBg: "T_MoraleMaskRed"
    }
};
exports.flagChallengeStyleVideoPath = {
    [1]: "/Game/Aki/UI/UIResources/UiActivity/Mp4/Morale/M_I_Morale_Green.M_I_Morale_Green",
    2: "/Game/Aki/UI/UIResources/UiActivity/Mp4/Morale/M_I_Morale_Yellow.M_I_Morale_Yellow",
    3: "/Game/Aki/UI/UIResources/UiActivity/Mp4/Morale/M_I_Morale_Red.M_I_Morale_Red",
    4: "/Game/Aki/UI/UIResources/UiActivity/Mp4/Morale/M_I_Morale_Red.M_I_Morale_Red"
};
exports.EXTRA_TEMP_FLAG_CHALLENGE_MAX_LEVEL_BUFF_ID = 632400018;
exports.EXTRA_TEMP_FLAG_CHALLENGE_MAX_LEVEL = 100;
exports.FLAG_CHALLENGE_CHARACTER_BUFF_TIPS_PARAM = "0";
exports.FLAG_CHALLENGE_EXP_ITEM_TWEEN_INTERVA = 20;
exports.FLAG_CHALLENGE_EXP_ITEM_CROSS_LEVEL_DIFF = 3;
exports.FLAG_CHALLENGE_EXP_ITEM_COUNT = 10;
exports.FLAG_CHALLENGE_EXP_PROGRESS_STEP = 1 / exports.FLAG_CHALLENGE_EXP_ITEM_COUNT;
exports.FLAG_CHALLENGE_SETTLE_AUTO_LEAVE_TIME = 30;
//# sourceMappingURL=FlagChallengeDefine.js.map
