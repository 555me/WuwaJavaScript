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
        this.$Bg = void 0, this.vtp = void 0, this.ytp = void 0, this.Stp = 0, this.Mtp = 0, this.Etp = 0, this.Itp = 1, this.Ttp = 1, this.Rtp = void 0, this.Ltp = void 0, this.GPm = !1, this.btp = (t, i) => {
            this.Stp = i, this.wtp(), this.Ptp()
        }, this.Atp = (t, i) => {
            this.Mtp = i, this.wtp(), this.Ptp()
        }
    }
    Init(t, i, s) {
        this.ytp = new UE.FName("Dissolve_Dissolve");
        var e = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (e)
            for (let t = 0; t < e.Num(); t++) {
                var h, r = e.Get(t),
                    o = r.GetName();
                "Mesh" === o ? (h = r.CreateDynamicMaterialInstance(0, r.GetMaterial(0))) && (h.SetScalarParameterValue(this.ytp, 0), this.vtp = h) : "Bg" === o && r.SetScalarParameterValueOnMaterials(this.ytp, 1)
            }
        this.Etp = i, this.Itp = s, this.Ttp = this.Itp - this.Etp
    }
    BindAttr(t) {
        t = t.GetSkillComp()?.AttrSet_;
        t && (this.$Bg = t, this.Stp = t.Attrs_.Get(80) ?? 0, this.Mtp = t.Attrs_.Get(81) ?? 0, this.Rtp = (0, puerts_1.toManualReleaseDelegate)(this.btp), this.Ltp = (0, puerts_1.toManualReleaseDelegate)(this.Atp), t.AssignAttrListen(80, this.Rtp), t.AssignAttrListen(81, this.Ltp), this.Ptp())
    }
    Destroy() {
        this.ytp = void 0, this.$Bg && (this.Rtp && this.$Bg.RemoveAttrListen(80, this.Rtp), this.Ltp && this.$Bg.RemoveAttrListen(81, this.Ltp), this.$Bg = void 0), this.Rtp && ((0, puerts_1.releaseManualReleaseDelegate)(this.btp), this.Rtp = void 0), this.Ltp && ((0, puerts_1.releaseManualReleaseDelegate)(this.Atp), this.Ltp = void 0)
    }
    Ptp() {
        PinballBattleFeverBarController.L1r.Start();
        var t = 0 < this.Mtp ? this.Stp / this.Mtp : 0,
            t = this.Etp + t * this.Ttp;
        this.vtp?.SetScalarParameterValue(this.ytp, t), PinballBattleFeverBarController.L1r.Stop()
    }
    wtp() {
        var t = this.Stp <= 0,
            i = this.Stp >= this.Mtp;
        t || i ? this.GPm && (this.GPm = !1, i ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !0) : t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !1)) : this.GPm = !0
    }
}(exports.PinballBattleFeverBarController = PinballBattleFeverBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdateFeverBar");
//# sourceMappingURL=PinballBattleFeverBarController.js.map