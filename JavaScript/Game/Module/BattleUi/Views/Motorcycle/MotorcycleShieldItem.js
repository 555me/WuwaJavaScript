"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleShieldItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    MotorcycleShieldPercentMachine_1 = require("./MotorcycleShieldPercentMachine"),
    BREAK_ANIM_TIME = 900;
class MotorcycleShieldItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pst = void 0, this.Zcf = void 0, this.edf = !1, this.tdf = void 0, this.idf = new MotorcycleShieldPercentMachine_1.MotorcycleShieldPercentMachine, this.ExistShield = !1, this.ExistShieldChanged = void 0, this.Hhf = (t, e, i) => {
            this.n4l()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UINiagara]
        ]
    }
    OnStart() {
        this.idf.Duration = 200, this.Pst = this.GetSprite(0), this.Zcf = this.GetUiNiagara(1), this.Zcf.SetUIActive(!1), this.n4l(!0), this.Ore()
    }
    OnAfterHide() {
        super.OnAfterHide(), this.rdf()
    }
    OnBeforeDestroy() {
        this.kre(), this.MIf(!1), this.ExistShieldChanged = void 0
    }
    Ore() {
        ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(16, this.Hhf), ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(16, this.Hhf)
    }
    kre() {
        ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(16, this.Hhf), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(16, this.Hhf)
    }
    n4l(t = !1) {
        var e = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(16),
            i = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(16),
            e = 0 < i ? e / i : 0;
        t ? (this.idf.Init(e), this.odf(this.idf.GetCurPercent())) : (0 === this.idf.GetTargetPercent() && 0 !== this.idf.GetCurPercent() && 0 < e && (this.idf.Init(0), this.ndf()), this.idf.SetTargetPercent(e)), this.MIf(0 < e)
    }
    MIf(t) {
        this.ExistShield !== t && (this.ExistShield = t, this.ExistShieldChanged?.())
    }
    odf(t) {
        this.Pst?.SetFillAmount(t)
    }
    ndf() {
        this.edf || (this.edf = !0, this.Zcf?.SetUIActive(!0), this.tdf = TimerSystem_1.TimerSystem.Delay(() => {
            this.tdf = void 0, this.edf = !1, this.Zcf?.SetUIActive(!1)
        }, BREAK_ANIM_TIME))
    }
    rdf() {
        this.edf && (this.edf = !1, this.tdf && (TimerSystem_1.TimerSystem.Remove(this.tdf), this.tdf = void 0), this.Zcf?.SetUIActive(!1))
    }
    Tick(t) {
        this.idf.Update(t) && (t = this.idf.GetCurPercent(), this.odf(t), 0 === t) && this.ndf()
    }
}
exports.MotorcycleShieldItem = MotorcycleShieldItem;
//# sourceMappingURL=MotorcycleShieldItem.js.map