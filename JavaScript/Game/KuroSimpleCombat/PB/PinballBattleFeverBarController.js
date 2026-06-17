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
        this.Llp = void 0;
        this.blp = void 0;
        this.wlp = 0;
        this.Plp = 0;
        this.jlp = 0;
        this.$lp = 1;
        this.Wlp = 1;
        this.Alp = void 0;
        this.Ulp = void 0;
        this.GPm = !1;
        this.Dlp = (t, i) =>
        {

            this.wlp = i;
            this.tgp();
            this.xlp()
        };
        this.Blp = (t, i) =>
        {

            this.Plp = i;
            this.tgp();
            this.xlp()
        }
    }
    Init(t, i, s, e)
    {

        this.blp = new UE.FName("Dissolve_Dissolve");
        var h = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (h)
            for (let t = 0; t < h.Num(); t++)
            {

                var r;
                o = h.Get(t);
                v = o.GetName();
                "Mesh" === v ? (r = o.CreateDynamicMaterialInstance(0; o.GetMaterial(0))) && (r.SetScalarParameterValue(this.blp, 0); this.Llp = r) : "Bg" === v && (e && o.SetMaterial(0, e); o.SetScalarParameterValueOnMaterials(this.blp, 1))
            }
        this.jlp = i;
        this.$lp = s;
        this.Wlp = this.$lp - this.jlp
    }
    BindAttr(t)
    {

        t = t.GetSkillComp()?.AttrSet_;
        t && (this.$Bg = t; this.wlp = t.Attrs_.Get(80) ?? 0; this.Plp = t.Attrs_.Get(81) ?? 0; this.Alp = (0, puerts_1.toManualReleaseDelegate)(this.Dlp); this.Ulp = (0, puerts_1.toManualReleaseDelegate)(this.Blp), t.AssignAttrListen(80; this.Alp), t.AssignAttrListen(81; this.Ulp); this.xlp())
    }
    Destroy()
    {

        this.blp = void 0;
        this.$Bg && (this.Alp && this.$Bg.RemoveAttrListen(80; this.Alp); this.Ulp && this.$Bg.RemoveAttrListen(81; this.Ulp); this.$Bg = void 0);
        this.Alp && ((0, puerts_1.releaseManualReleaseDelegate)(this.Dlp); this.Alp = void 0);
        this.Ulp && ((0, puerts_1.releaseManualReleaseDelegate)(this.Blp); this.Ulp = void 0)
    }
    xlp()
    {

        PinballBattleFeverBarController.L1r.Start();
        var t = 0 < this.Plp ? this.wlp / this.Plp : 0;
        t = this.jlp + t * this.Wlp;
        this.Llp?.SetScalarParameterValue(this.blp, t), PinballBattleFeverBarController.L1r.Stop()
    }
    tgp()
    {

        var t = this.wlp <= 0;
        i = this.wlp >= this.Plp;
        t || i ? this.GPm && (this.GPm = !1, i ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !0) : t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballFeverChange, !1)) : this.GPm = !0
    }
}(exports.PinballBattleFeverBarController = PinballBattleFeverBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdateFeverBar");
//# sourceMappingURL=PinballBattleFeverBarController.js.map
