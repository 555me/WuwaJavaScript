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
        this.etp = void 0, this.htp = 0, this.ltp = 0, this._tp = [], this.ldp = 0, this.tBr = void 0, this._dp = void 0, this.udp = !1, this.jio = void 0
    }
    Init(t, i) {
        this.jio = i, this.tBr = new Map, this.etp = new UE.FName("Dissolve_Dissolve");
        var s = new UE.FName("Dissolve_Smooth"),
            h = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (h)
            for (let t = 0; t < h.Num(); t++) {
                var e, r, a = h.Get(t),
                    l = a.GetName();
                "Level1" === l || "Level2" === l || "Level3" === l ? (e = Number(l[5]), (r = a.CreateDynamicMaterialInstance(0, a.GetMaterial(0))) && (r.SetScalarParameterValue(this.etp, 0), r.SetScalarParameterValue(s, 1e5), this.tBr.set(e, r))) : "Bg" === l && a.SetScalarParameterValueOnMaterials(this.etp, 1)
            }
        var o = t.K2_GetComponentsByClass(UE.NiagaraComponent.StaticClass());
        if (o)
            for (let t = 0; t < o.Num(); t++) {
                var v = o.Get(t);
                if ("FullCombo" === v.GetName()) {
                    this._dp = v;
                    break
                }
            }
        t = i.ShapeWorldDa;
        t && (i = i.ComboEfficiency, this._tp = [0, Math.ceil(t.PowerCollisionCount1 * Math.max(1 - i, 0)), Math.ceil(t.PowerCollisionCount2 * Math.max(1 - i, 0)), Math.ceil(t.PowerCollisionCount3 * Math.max(1 - i, 0))], this.ldp = this._tp[3]), this.Itp()
    }
    Destroy() {
        this.jio = void 0, this.tBr?.clear(), this.etp = void 0, this._dp = void 0
    }
    Update() {
        var t;
        this.jio && ((t = this.jio.Combo) !== this.htp && (0 !== (this.htp = t) ? this.Ttp() : (this.ltp = 0, this.Itp())), 0 < this.ldp) && this.cdp(t >= this.ldp)
    }
    Ttp() {
        PinballBattlePlayerBarController.L1r.Start();
        var i = 0;
        for (let t = 1; t < this._tp.length; t++) {
            var s = this._tp[t],
                h = this._tp[t - 1];
            this.htp >= s ? this.ltp < t && (this.ltp = t, this.tBr?.get(t)?.SetScalarParameterValue(this.etp, DISSOLVE_MAX)) : this.ltp === t - 1 && (i = Math.min((this.htp - h) / (s - h), 1), s = DISSOLVE_MIN + i * DISSOLVE_RANGE, this.tBr?.get(t)?.SetScalarParameterValue(this.etp, s))
        }
        PinballBattlePlayerBarController.L1r.Stop()
    }
    Itp() {
        if (this.tBr)
            for (const t of this.tBr.values()) t.SetScalarParameterValue(this.etp, DISSOLVE_MIN)
    }
    cdp(t) {
        t !== this.udp && (this.udp = t, this._dp?.SetHiddenInGame(!t))
    }
}(exports.PinballBattlePlayerBarController = PinballBattlePlayerBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdatePlayerBar");
//# sourceMappingURL=PinballBattlePlayerBarController.js.map