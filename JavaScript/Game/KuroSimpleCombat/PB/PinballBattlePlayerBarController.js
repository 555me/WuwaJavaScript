"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattlePlayerBarController = void 0;
const UE = require("ue"),
    Stats_1 = require("../../../Core/Common/Stats"),
    DISSOLVE_MIN = 0,
    DISSOLVE_MAX = 1,
    DISSOLVE_RANGE = DISSOLVE_MAX - DISSOLVE_MIN;
class PinballBattlePlayerBarController {
    constructor() {
        this.U1p = void 0, this.F1p = 0, this.N1p = 0, this.V1p = [], this.wxp = 0, this.tBr = void 0, this.Pxp =
            void 0, this.Axp = !1, this.jio = void 0
    }
    Init(t, i) {
        this.jio = i, this.tBr = new Map, this.U1p = new UE.FName("Dissolve_Dissolve");
        var s = new UE.FName("Dissolve_Smooth"),
            h = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (h)
            for (let t = 0; t < h.Num(); t++) {
                var e, r, a = h.Get(t),
                    l = a.GetName();
                "Level1" === l || "Level2" === l || "Level3" === l ? (e = Number(l[5]), (r = a
                        .CreateDynamicMaterialInstance(0, a.GetMaterial(0))) && (r.SetScalarParameterValue(this
                        .U1p, 0), r.SetScalarParameterValue(s, 1e5), this.tBr.set(e, r))) : "Bg" === l && a
                    .SetScalarParameterValueOnMaterials(this.U1p, 1)
            }
        var o = t.K2_GetComponentsByClass(UE.NiagaraComponent.StaticClass());
        if (o)
            for (let t = 0; t < o.Num(); t++) {
                var v = o.Get(t);
                if ("FullCombo" === v.GetName()) {
                    this.Pxp = v;
                    break
                }
            }
        t = i.ShapeWorldDa;
        t && (i = i.ComboEfficiency, this.V1p = [0, Math.ceil(t.PowerCollisionCount1 * Math.max(1 - i, 0)), Math
            .ceil(t.PowerCollisionCount2 * Math.max(1 - i, 0)), Math.ceil(t.PowerCollisionCount3 * Math.max(
                1 - i, 0))
        ], this.wxp = this.V1p[3]), this.i_p()
    }
    Destroy() {
        this.jio = void 0, this.tBr?.clear(), this.U1p = void 0, this.Pxp = void 0
    }
    Update() {
        var t;
        this.jio && ((t = this.jio.Combo) !== this.F1p && (0 !== (this.F1p = t) ? this.r_p() : (this.N1p = 0, this
            .i_p())), 0 < this.wxp) && this.Uxp(t >= this.wxp)
    }
    r_p() {
        PinballBattlePlayerBarController.L1r.Start();
        var i = 0;
        for (let t = 1; t < this.V1p.length; t++) {
            var s = this.V1p[t],
                h = this.V1p[t - 1];
            this.F1p >= s ? this.N1p < t && (this.N1p = t, this.tBr?.get(t)
                ?.SetScalarParameterValue(this.U1p, DISSOLVE_MAX)) : this.N1p === t - 1 && (i = Math.min((this
                    .F1p - h) / (s - h), 1), s = DISSOLVE_MIN + i * DISSOLVE_RANGE, this.tBr?.get(t)
                ?.SetScalarParameterValue(this.U1p, s))
        }
        PinballBattlePlayerBarController.L1r.Stop()
    }
    i_p() {
        if (this.tBr)
            for (const t of this.tBr.values()) t.SetScalarParameterValue(this.U1p, DISSOLVE_MIN)
    }
    Uxp(t) {
        t !== this.Axp && (this.Axp = t, this.Pxp?.SetHiddenInGame(!t))
    }
}(exports.PinballBattlePlayerBarController = PinballBattlePlayerBarController)
.L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdatePlayerBar");
//# sourceMappingURL=PinballBattlePlayerBarController.js.map
