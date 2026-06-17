"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiModel = void 0;
const Stack_1 = require("../../Core/Container/Stack"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    UiLayerType_1 = require("./Define/UiLayerType");
class UiModel {
    static GetTopView(e) {
        switch (e) {
            case UiLayerType_1.ELayerType.Normal:
                return UiModel.NormalStack.Peek();
            case UiLayerType_1.ELayerType.Pop:
                return 0 < UiModel.PopList.length ? UiModel.PopList[UiModel.PopList.length - 1] : void 0;
            case UiLayerType_1.ELayerType.HUD:
                return Array.from(UiModel.HudMap.values())[UiModel.HudMap.size - 1];
            case UiLayerType_1.ELayerType.Plot:
                return UiModel.PlotNormalStack.Peek();
            case UiLayerType_1.ELayerType.NetWork:
                return 0 < UiModel.NetWorkList.length ? UiModel.NetWorkList[UiModel.NetWorkList.length - 1] :
                void 0;
            case UiLayerType_1.ELayerType.Loading:
                return 0 < UiModel.LoadingMap.size ? Array.from(UiModel.LoadingMap.values())[UiModel.LoadingMap
                    .size - 1] : void 0;
            case UiLayerType_1.ELayerType.Guide:
                return 0 < UiModel.GuideList.length ? UiModel.GuideList[UiModel.GuideList.length - 1] : void 0;
            default:
                return
        }
    }
    static AddNpcIconViewUnit(e) {
        this.tgr.has(e) || this.tgr.add(e)
    }
    static RemoveNpcIconViewUnit(e) {
        this.tgr.has(e) && this.tgr.delete(e)
    }
    static SetNpcIconViewListShowState(i) {
        this.tgr.forEach(e => {
            e.GetRootItem()
                .SetUIActive(i)
        })
    }
    static GetFloatView(e) {
        var i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiFloatConfig(e);
        if (i) return e = StringUtils_1.StringUtils.IsEmpty(i.Area) ? e : i.Area, this.ShowViewMap.get(e)
    }
    static PeekNormalView(i = 0) {
        if (!(UiModel.NormalStack.Size <= i)) {
            var o = UiModel.NormalStack.Size - 1 - i;
            let e = 0;
            for (const t of UiModel.NormalStack) {
                if (e === o) return t;
                e++
            }
        }
    }
}(exports.UiModel = UiModel)
.HudMap = new Map, UiModel.NormalStack = new Stack_1.Stack, UiModel.PlotNormalStack = new Stack_1.Stack, UiModel
    .PopList = [], UiModel.FloatQueueMap = new Map, UiModel.ShowViewMap = new Map, UiModel.HideViewMap = new Map,
    UiModel.GuideList = [], UiModel.LoadingMap = new Map, UiModel.DebugMap = new Map, UiModel.NetWorkList = [], UiModel
    .tgr = new Set, UiModel.ResetToViewWhiteSet = new Set(["ReviveView"]), UiModel.IsInMainView = !1, UiModel
    .InNormalQueue = !1, UiModel.SeamlessStackWhileList = new Set(["BattleView"]), UiModel.MainViewName = "BattleView",
    UiModel.CanShowPlotViewWhiteList = new Set(["BattleView", "CommonGameMainView", "DangoAbyssWorldView",
        "PhantomArenaBattleDetailsView", "HonamiStoryTechnologyView", "LaHaiLuoCollectView", "LaHaiLuoCollectView",
        "MengZhouCollectView", "DrinksSelectRoleView", "DrinksGameplayView", "DrinksShowView",
        "GuessJokerSelectRoleView", "TetrisGameView", "VillageInfrWorldBuildView"
    ]), UiModel.NormalStackBottomWhiteSet = new Set(["LoginView", "LoginDebugView", "CreateCharacterView",
        "MobileSwitchInputView"
    ]);
//# sourceMappingURL=UiModel.js.map
