"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.dungeonToLoadingViewMap = exports.loadingViewList = void 0;
const LordGymEntranceSetAll_1 = require("../../../Core/Define/ConfigQuery/LordGymEntranceSetAll");
LordGymDefine_1 = require("../LordGym/LordGymDefine");

function isThirdLordGymInstance(i)
{
    return (LordGymEntranceSetAll_1.configLordGymEntranceSetAll.GetConfigList()?.find(e => e.DungeonId === i))?.Id === LordGymDefine_1.THIRD_VIES_PARAM
}
exports.loadingViewList = ["LoadingView", "RacingBetsLoadingView", "DangoAbyssWorldLoadingView", "RoleLoadingView", "PhantomArenaCardBattleLoadingView", "Spring26LoadingView"];
exports.dungeonToLoadingViewMap = new Map([[31,
{
    View: "RacingBetsLoadingView"
}], [35,
{
    View: "RacingBetsLoadingView"
}], [32,
{
    View: "DangoAbyssWorldLoadingView"
}], [12,
{
    WorldSubType: 1,
    View: "DangoAbyssWorldLoadingView"
}], [36,
{
    View: "PhantomArenaCardBattleLoadingView",
    IgnoreExitLoading: !0
}], [48,
{
    View: "LordGymLoadingView",
    Filter: isThirdLordGymInstance
}], [12,
{
    WorldSubType: 2,
    View: "Spring26LoadingView",
    IgnoreExitLoading: !0
}], [47,
{
    View: "WheelTowerLoadingView",
    IgnoreExitLoading: !0
}], [54,
{
    View: "TetrisGameLoading",
    IgnoreExitLoading: !0
}], [45,
{
    View: "PinballLoadingView",
    IgnoreExitLoading: !0
}]]);
//# sourceMappingURL=LoadingDefine.js.map
