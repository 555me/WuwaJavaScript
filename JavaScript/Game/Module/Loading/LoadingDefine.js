"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.dungeonToLoadingViewMap = exports.loadingViewList = void 0, exports.loadingViewList = ["LoadingView", "RacingBetsLoadingView", "DangoAbyssWorldLoadingView", "RoleLoadingView", "PhantomArenaCardBattleLoadingView", "Spring26LoadingView"], exports.dungeonToLoadingViewMap = new Map([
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
        View: "LordGymLoadingView"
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