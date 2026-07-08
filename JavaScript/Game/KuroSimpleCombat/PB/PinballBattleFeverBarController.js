"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballBattleFeverBarController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Stats_1 = require("../../../Core/Common/Stats");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
class PinballBattleFeverBarController
{
    constructor()
    {
        this.$Bg = void 0;
        this.A1p = void 0;
        this.U1p = void 0;
        this.D1p = 0;
        this.x1p = 0;
        this.Q1p = 0;
        this.X1p = 1;
        this.Y1p = 1;
        this.B1p = void 0;
        this.k1p = void 0;
        this.GPm = !1;
        this.q1p = (t, i) =>
        {
            this.D1p = i;
            this.ufp();
            this.G1p()
        };
        this.O1p = (t, i) =>
        {
            this.x1p = i;
            this.ufp();
            this.G1p()
        }
    }
    Init(t, i, s, e)
    {
        this.U1p = new UE.FName("Dissolve_Dissolve");
        var h = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (h)
            for (let t = 0; t < h.Num(); t++)
            {
                var r;
                o = h.Get(t);
                v = o.GetName();
                "Mesh" === v ? (r = o.CreateDynamicMaterialInstance(0; o.GetMaterial(0))) && (r.SetScalarParameterValue(this.U1p, 0); this.A1p = r) : "Bg" === v && (e && o.SetMaterial(0, e); o.SetScalarParameterValueOnMaterials(this.U1p, 1))
            }
        this.Q1p = i;
        this.X1p = s;
        this.Y1p = this.X1p - this.Q1p
    }
    BindAttr(t)
    {
        t = t.GetSkillComp()?.AttrSet_;
        t && (this.$Bg = t; this.D1p = t.Attrs_.Get(80) ?? 0; this.x1p = t.Attrs_.Get(81) ?? 0; this.B1p = (0, puerts_1.toManualReleaseDelegate)(this.q1p); this.k1p = (0, puerts_1.toManualReleaseDelegate)(this.O1p), t.AssignAttrListen(80; this.B1p), t.AssignAttrListen(81; this.k1p); this.G1p())
    }
    Destroy()
    {
        this.U1p = void 0;
        this.$Bg && (this.B1p && this.$Bg.RemoveAttrListen(80; this.B1p); this.k1p && this.$Bg.RemoveAttrListen(81; this.k1p); this.$Bg = void 0);
        this.B1p && ((0, puerts_1.releaseManualReleaseDelegate)(this.q1p); this.B1p = void 0);
        this.k1p && ((0, puerts_1.releaseManualReleaseDelegate)(this.O1p); this.k1p = void 0)
    }
    G1p()
    {
        PinballBattleFeverBarController.L1r.Start();
        var t = 0 < this.x1p ? this.D1p / this.x1p : 0;
        t = this.Q1p + t * this.Y1p;
        this.A1p?.SetScalarParameterValue(this.U1p, t), PinballBattleFeverBarController.L1r.Stop()
    }
    ufp()
    {
        var t = this.D1p <= 0;
        i = this.D1p >= this.x1p;
        t || i ? this.GPm && (this.GPm = !1, i ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !0) : t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !1)) : this.GPm = !0
    }
}(exports.PinballBattleFeverBarController = PinballBattleFeverBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdateFeverBar");
//# sourceMappingURL=PinballBattleFeverBarController.js.map
