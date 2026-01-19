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
        super(...arguments), this.Pst = void 0, this.tuf = void 0, this.iuf = !1, this.ruf = void 0, this.ouf = new MotorcycleShieldPercentMachine_1.MotorcycleShieldPercentMachine, this.ExistShield = !1, this.ExistShieldChanged = void 0, this.gsf = (t, e, i) => {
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
        this.ouf.Duration = 200, this.Pst = this.GetSprite(0), this.tuf = this.GetUiNiagara(1), this.tuf.SetUIActive(!1), this.n4l(!0), this.Ore()
    }
    OnAfterHide() {
        super.OnAfterHide(), this.nuf()
    }
    OnBeforeDestroy() {
        this.kre(), this.xSf(!1), this.ExistShieldChanged = void 0
    }
    Ore() {
        ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(16, this.gsf), ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(16, this.gsf)
    }
    kre() {
        ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(16, this.gsf), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(16, this.gsf)
    }
    n4l(t = !1) {
        var e = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(16),
            i = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(16),
            e = 0 < i ? e / i : 0;
        t ? (this.ouf.Init(e), this.suf(this.ouf.GetCurPercent())) : (0 === this.ouf.GetTargetPercent() && 0 !== this.ouf.GetCurPercent() && 0 < e && (this.ouf.Init(0), this.auf()), this.ouf.SetTargetPercent(e)), this.xSf(0 < e)
    }
    xSf(t) {
        this.ExistShield !== t && (this.ExistShield = t, this.ExistShieldChanged?.())
    }
    suf(t) {
        this.Pst?.SetFillAmount(t)
    }
    auf() {
        this.iuf || (this.iuf = !0, this.tuf?.SetUIActive(!0), this.ruf = TimerSystem_1.TimerSystem.Delay(() => {
            this.ruf = void 0, this.iuf = !1, this.tuf?.SetUIActive(!1)
        }, BREAK_ANIM_TIME))
    }
    nuf() {
        this.iuf && (this.iuf = !1, this.ruf && (TimerSystem_1.TimerSystem.Remove(this.ruf), this.ruf = void 0), this.tuf?.SetUIActive(!1))
    }
    Tick(t) {
        this.ouf.Update(t) && (t = this.ouf.GetCurPercent(), this.suf(t), 0 === t) && this.auf()
    }
}
exports.MotorcycleShieldItem = MotorcycleShieldItem;
//# sourceMappingURL=MotorcycleShieldItem.js.map