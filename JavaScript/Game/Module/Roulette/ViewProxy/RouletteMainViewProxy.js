"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteMainViewProxy = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteComponentMain_1 = require("../RouletteComponent/RouletteComponentMain"),
    RouletteMainViewProxyBase_1 = require("./RouletteMainViewProxyBase");
class RouletteMainViewProxy extends RouletteMainViewProxyBase_1.RouletteMainViewProxyBase {
    constructor() {
        super(...arguments), this.Cpo = void 0, this.gpo = void 0
    }
    OnGetRouletteComponent() {
        return 0 === this.RouletteType ? (this.Cpo || (this.Cpo = new RouletteComponentMain_1
            .RouletteComponentMainExplore, this.Cpo.RegisterViewProxy(this), this.Cpo.SetRootActor(this
                .View.RouletteUiItem.GetOwner(), !0)), this.Cpo) : (this.gpo || (this.gpo =
            new RouletteComponentMain_1.RouletteComponentMainFunction, this.gpo.RegisterViewProxy(this),
            this.gpo.SetRootActor(this.View.RouletteUiItem.GetOwner(), !0)), this.gpo)
    }
    OnCanOpenView() {
        var e;
        return Info_1.Info.IsInGamepad() ? ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(!
            0) || ModelManager_1.ModelManager.RouletteModel.IsFunctionRouletteOpen() : 0 === (e = ModelManager_1
                .ModelManager.RouletteModel.GetRouletteActionOpenConfig(this.ActionType)) ? ModelManager_1
            .ModelManager.RouletteModel.IsExploreRouletteOpen(!0) : 1 !== e || ModelManager_1.ModelManager
            .RouletteModel.IsFunctionRouletteOpen()
    }
    OnGetRouletteType() {
        var e = ModelManager_1.ModelManager.RouletteModel.GetRouletteActionOpenConfig(this.ActionType),
            t = ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(),
            n = ModelManager_1.ModelManager.RouletteModel.IsFunctionRouletteOpen();
        return 1 !== e || n ? 0 !== e || t ? e : 1 : 0
    }
    OnGetCanSwitchType() {
        var e = ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(),
            t = ModelManager_1.ModelManager.RouletteModel.IsFunctionRouletteOpen();
        return Info_1.Info.IsInGamepad() && e && t
    }
    OnGetPanelSwitchOpen() {
        var e = ModelManager_1.ModelManager.RouletteModel.IsFunctionRouletteOpen(),
            t = ModelManager_1.ModelManager.FunctionModel.IsOpen(10026);
        return Info_1.Info.IsInGamepad() && t && e
    }
    OnRouletteTypeSwitch() {
        var e = 0 === this.RouletteType;
        this.RouletteType = e ? 1 : 0, ModelManager_1.ModelManager.RouletteModel.SaveRouletteActionOpenConfig(
            this.ActionType, this.RouletteType)
    }
    GetToggle1State() {
        var e = 0 === this.RouletteType;
        return ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen() ? e ? 1 : 0 : 2
    }
    GetToggle2State() {
        return 1 === this.RouletteType ? 1 : 0
    }
    OnGetCanOpenAssembly(e) {
        let t = !0;
        return t = 0 === e && ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(0)
            .IsRouletteReplace() || 1 === e && ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap
            .get(1)
            .IsRouletteReplace() ? !1 : t
    }
    OnGetExploreRouletteDataMap() {
        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(0)
            .GetRouletteDataMap()
    }
    OnGetRouletteGridId(e, t) {
        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(this.RouletteType)
            .GetRouletteGridId(e, t, !0)
    }
    OnGetActionName() {
        var e = ModelManager_1.ModelManager.RouletteModel.GetRouletteActionName[this.ActionType];
        return ModelManager_1.ModelManager.RouletteModel.GetRouletteMainAction(e)
    }
    OnDestroy() {
        this.Cpo && (this.Cpo.Destroy(), this.Cpo = void 0), this.gpo && (this.gpo.Destroy(), this.gpo = void 0)
    }
}
exports.RouletteMainViewProxy = RouletteMainViewProxy;
//# sourceMappingURL=RouletteMainViewProxy.js.map
