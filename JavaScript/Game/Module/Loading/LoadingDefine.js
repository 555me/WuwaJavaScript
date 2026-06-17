"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.dungeonToLoadingViewMap = exports.loadingViewList = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");

function isThirdLordGymInstance(e) {
    var i = ModelManager_1.ModelManager.LordGymModel?.CurrentChallengeLordGymId ?? 0;
    return !(i <= 0) && 3 === (ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i))
        ?.Version
}
exports.loadingViewList = ["LoadingView", "RacingBetsLoadingView", "DangoAbyssWorldLoadingView", "RoleLoadingView",
    "PhantomArenaCardBattleLoadingView", "Spring26LoadingView"
], exports.dungeonToLoadingViewMap = new Map([
    [31, {
        View: "RacingBetsLoadingView"
    }],
    [35, {
        View: "RacingBetsLoadingView"
    }],
    [32, {
        View: "DangoAbyssWorldLoadingView"
    }],
    [12, {
        WorldSubType: 1,
        View: "DangoAbyssWorldLoadingView"
    }],
    [36, {
        View: "PhantomArenaCardBattleLoadingView",
        IgnoreExitLoading: !0
    }],
    [48, {
        View: "LordGymLoadingView",
        Filter: isThirdLordGymInstance
    }],
    [12, {
        WorldSubType: 2,
        View: "Spring26LoadingView",
        IgnoreExitLoading: !0
    }],
    [47, {
        View: "WheelTowerLoadingView",
        IgnoreExitLoading: !0
    }],
    [54, {
        View: "TetrisGameLoading",
        IgnoreExitLoading: !0
    }],
    [45, {
        View: "PinballLoadingView",
        IgnoreExitLoading: !0
    }]
]);
//# sourceMappingURL=LoadingDefine.js.map
