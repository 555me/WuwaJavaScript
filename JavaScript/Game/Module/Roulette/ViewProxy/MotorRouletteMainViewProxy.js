"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorRouletteMainViewProxy = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteComponentMain_1 = require("../RouletteComponent/RouletteComponentMain"),
    RouletteMainViewProxyBase_1 = require("./RouletteMainViewProxyBase");
class MotorRouletteMainViewProxy extends RouletteMainViewProxyBase_1.RouletteMainViewProxyBase {
    constructor() {
        super(...arguments), this.Cpo = void 0, this.gpo = void 0, this.p6f = [3, 1]
    }
    OnGetRouletteComponent() {
        return 3 === this.RouletteType ? (this.Cpo || (this.Cpo = new RouletteComponentMain_1
            .RouletteComponentMainExplore, this.Cpo.RegisterViewProxy(this), this.Cpo.SetRootActor(this
                .View.RouletteUiItem.GetOwner(), !0)), this.Cpo) : (this.gpo || (this.gpo =
            new RouletteComponentMain_1.RouletteComponentMainFunction, this.gpo.RegisterViewProxy(this),
            this.gpo.SetRootActor(this.View.RouletteUiItem.GetOwner(), !0)), this.gpo)
    }
    OnCanOpenView() {
        if (Info_1.Info.IsInGamepad()) return this.p6f.some(e => ModelManager_1.ModelManager.RouletteModel
            .RouletteListDataMap.get(e)
            .IsMainRouletteCanOpenView(!0));
        let e = ModelManager_1.ModelManager.RouletteModel.GetRouletteActionOpenConfig(this.ActionType);
        return 0 === e && (e = 3), ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(e)
            .IsMainRouletteCanOpenView(!0)
    }
    OnGetRouletteType() {
        let e = ModelManager_1.ModelManager.RouletteModel.GetRouletteActionOpenConfig(this.ActionType);
        0 === e && (e = 3);
        var t = ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(3)
            .IsMainRouletteCanOpenView(!1),
            n = ModelManager_1.ModelManager.RouletteModel.IsFunctionRouletteOpen();
        return 1 !== e || n ? 3 !== e || t ? e : 1 : 3
    }
    OnGetCanSwitchType() {
        return !!Info_1.Info.IsInGamepad() && this.p6f.every(e => ModelManager_1.ModelManager.RouletteModel
            .RouletteListDataMap.get(e)
            .IsMainRouletteCanOpenView(!1))
    }
    OnGetPanelSwitchOpen() {
        return !!Info_1.Info.IsInGamepad() && this.p6f.every(e => ModelManager_1.ModelManager.RouletteModel
            .RouletteListDataMap.get(e)
            .IsRouletteOpen())
    }
    OnRouletteTypeSwitch() {
        var e = 3 === this.RouletteType,
            e = (this.RouletteType = e ? 1 : 3, e ? 1 : 0);
        ModelManager_1.ModelManager.RouletteModel.SaveRouletteActionOpenConfig(this.ActionType, e)
    }
    GetToggle1State() {
        var e = 3 === this.RouletteType;
        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(3)
            .IsMainRouletteCanOpenView(!1) ? e ? 1 : 0 : 2
    }
    GetToggle2State() {
        return 1 === this.RouletteType ? 1 : 0
    }
    OnGetCanOpenAssembly(e) {
        return 1 !== e || !ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(1)
            .IsRouletteReplace()
    }
    OnGetExploreRouletteDataMap() {
        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(3)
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
exports.MotorRouletteMainViewProxy = MotorRouletteMainViewProxy;
//# sourceMappingURL=MotorRouletteMainViewProxy.js.map
