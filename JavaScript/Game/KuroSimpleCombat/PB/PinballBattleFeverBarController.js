"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleFeverBarController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Stats_1 = require("../../../Core/Common/Stats"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem");
class PinballBattleFeverBarController {
    constructor() {
        this.$Bg = void 0, this.Zep = void 0, this.etp = void 0, this.ttp = 0, this.itp = 0, this.ftp = 0, this.Ctp = 1, this.ptp = 1, this.rtp = void 0, this.otp = void 0, this.GPm = !1, this.ntp = (t, i) => {
            this.ttp = i, this.znp(), this.stp()
        }, this.atp = (t, i) => {
            this.itp = i, this.znp(), this.stp()
        }
    }
    Init(t, i, s, e) {
        this.etp = new UE.FName("Dissolve_Dissolve");
        var h = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (h)
            for (let t = 0; t < h.Num(); t++) {
                var r, o = h.Get(t),
                    v = o.GetName();
                "Mesh" === v ? (r = o.CreateDynamicMaterialInstance(0, o.GetMaterial(0))) && (r.SetScalarParameterValue(this.etp, 0), this.Zep = r) : "Bg" === v && (e && o.SetMaterial(0, e), o.SetScalarParameterValueOnMaterials(this.etp, 1))
            }
        this.ftp = i, this.Ctp = s, this.ptp = this.Ctp - this.ftp
    }
    BindAttr(t) {
        t = t.GetSkillComp()?.AttrSet_;
        t && (this.$Bg = t, this.ttp = t.Attrs_.Get(80) ?? 0, this.itp = t.Attrs_.Get(81) ?? 0, this.rtp = (0, puerts_1.toManualReleaseDelegate)(this.ntp), this.otp = (0, puerts_1.toManualReleaseDelegate)(this.atp), t.AssignAttrListen(80, this.rtp), t.AssignAttrListen(81, this.otp), this.stp())
    }
    Destroy() {
        this.etp = void 0, this.$Bg && (this.rtp && this.$Bg.RemoveAttrListen(80, this.rtp), this.otp && this.$Bg.RemoveAttrListen(81, this.otp), this.$Bg = void 0), this.rtp && ((0, puerts_1.releaseManualReleaseDelegate)(this.ntp), this.rtp = void 0), this.otp && ((0, puerts_1.releaseManualReleaseDelegate)(this.atp), this.otp = void 0)
    }
    stp() {
        PinballBattleFeverBarController.L1r.Start();
        var t = 0 < this.itp ? this.ttp / this.itp : 0,
            t = this.ftp + t * this.ptp;
        this.Zep?.SetScalarParameterValue(this.etp, t), PinballBattleFeverBarController.L1r.Stop()
    }
    znp() {
        var t = this.ttp <= 0,
            i = this.ttp >= this.itp;
        t || i ? this.GPm && (this.GPm = !1, i ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !0) : t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !1)) : this.GPm = !0
    }
}(exports.PinballBattleFeverBarController = PinballBattleFeverBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdateFeverBar");
//# sourceMappingURL=PinballBattleFeverBarController.js.map