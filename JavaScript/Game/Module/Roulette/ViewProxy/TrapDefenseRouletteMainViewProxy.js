"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseRouletteMainViewProxy = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    RouletteComponentMain_1 = require("../RouletteComponent/RouletteComponentMain"),
    TrapDefenseRouletteItemTips_1 = require("../View/TrapDefenseRouletteItemTips"),
    RouletteMainViewProxyBase_1 = require("./RouletteMainViewProxyBase");
class TrapDefenseRouletteMainViewProxy extends RouletteMainViewProxyBase_1.RouletteMainViewProxyBase {
    constructor() {
        super(...arguments), this.hFm = [
            [
                [1], 4, 0
            ],
            [
                [2], 5, 0
            ],
            [
                [3], 6, 0
            ],
            [
                [4], 7, 0
            ],
            [
                [5], 8, 0
            ],
            [
                [6], 9, 0
            ],
            [
                [7], 10, 0
            ],
            [
                [8], 11, 0
            ]
        ], this.Cpo = void 0, this.ItemTips = void 0
    }
    async OnBeforeStartAsync() {
        this.ItemTips = new TrapDefenseRouletteItemTips_1.TrapDefenseRouletteItemTips, await this.ItemTips
            .CreateByResourceIdAsync("UiItem_PropEffect", this.View.GetRootItem())
    }
    OnBeforeShow() {
        var e;
        Info_1.Info.IsInTouch() || (e = this.GetActionName(), ModelManager_1.ModelManager.InputDistributeModel
            .IsActionInPress(e)) || this.View.CloseSelf()
    }
    OnCanOpenView() {
        return ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(!0) && ModelManager_1
            .ModelManager.TrapDefenseModel.GetCurInstToLevelDataHasShop()
    }
    OnGetRouletteComponent() {
        return this.Cpo || (this.Cpo = new RouletteComponentMain_1.RouletteComponentMainExplore, this.Cpo
                .RegisterViewProxy(this), this.Cpo.SetRootActor(this.View.RouletteUiItem.GetOwner(), !0)), this
            .Cpo
    }
    OnGetRouletteType() {
        return 0
    }
    OnGetCanSwitchType() {
        return !1
    }
    OnGetPanelSwitchOpen() {
        return !1
    }
    OnGetCanOpenAssembly(e) {
        return !1
    }
    OnGetExploreRouletteDataMap() {
        return this.hFm
    }
    OnGetRouletteGridId(e, t) {
        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(this.RouletteType)
            .GetRouletteGridId(e, t, !0)
    }
    OnGetActionName() {
        return InputMappingsDefine_1.actionMappings.塔防轮盘
    }
    OnRefreshTips() {
        var e = this.Cpo?.GetCurrentGrid();
        e && e.Data && 0 < e.Data.Id ? (e = e.Data.Id, e = ConfigManager_1.ConfigManager.TrapDefenseConfig
                .GetTrapDefenseItemByExploreToolId(e), this.ItemTips.RefreshTips(e?.Desc)) : this.ItemTips
            .RefreshTips(void 0)
    }
    OnDestroy() {
        this.Cpo && (this.Cpo.Destroy(), this.Cpo = void 0)
    }
}
exports.TrapDefenseRouletteMainViewProxy = TrapDefenseRouletteMainViewProxy;
//# sourceMappingURL=TrapDefenseRouletteMainViewProxy.js.map
