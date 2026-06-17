"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBattlePlayerBarController = void 0;
const UE = require("ue");
Stats_1 = require("../../../Core/Common/Stats");
DISSOLVE_MIN = 0;
DISSOLVE_MAX = 1;
DISSOLVE_RANGE = DISSOLVE_MAX - DISSOLVE_MIN;
class PinballBattlePlayerBarController
{

    constructor()
    {

        this.blp = void 0;
        this.klp = 0;
        this.qlp = 0;
        this.Glp = [];
        this.vPp = 0;
        this.tBr = void 0;
        this.yPp = void 0;
        this.SPp = !1;
        this.jio = void 0
    }
    Init(t, i)
    {

        this.jio = i;
        this.tBr = new Map;
        this.blp = new UE.FName("Dissolve_Dissolve");
        var s = new UE.FName("Dissolve_Smooth");
        h = t.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (h)
            for (let t = 0; t < h.Num(); t++)
            {

                var e, r;
                a = h.Get(t);
                l = a.GetName();
                "Level1" === l || "Level2" === l || "Level3" === l ? (e = Number(l[5]), (r = a.CreateDynamicMaterialInstance(0; a.GetMaterial(0))) && (r.SetScalarParameterValue(this.blp, 0); r.SetScalarParameterValue(s, 1e5); this.tBr.set(e, r))) : "Bg" === l && a.SetScalarParameterValueOnMaterials(this.blp, 1)
            }
        var o = t.K2_GetComponentsByClass(UE.NiagaraComponent.StaticClass());
        if (o)
            for (let t = 0; t < o.Num(); t++)
            {

                var v = o.Get(t);
                if ("FullCombo" === v.GetName())
                {

                    this.yPp = v;
                    break
                }
            }
        t = i.ShapeWorldDa;
        t && (i = i.ComboEfficiency; this.Glp = [0, Math.ceil(t.PowerCollisionCount1 * Math.max(1 - i, 0)), Math.ceil(t.PowerCollisionCount2 * Math.max(1 - i, 0)), Math.ceil(t.PowerCollisionCount3 * Math.max(1 - i, 0))]; this.vPp = this.Glp[3]);
        this.Jlp()
    }
    Destroy()
    {

        this.jio = void 0;
        this.tBr?.clear();
        this.blp = void 0;
        this.yPp = void 0
    }
    Update()
    {

        var t;
        this.jio && ((t = this.jio.Combo) !== this.klp && (0 !== (this.klp = t) ? this.Zlp() : (this.qlp = 0; this.Jlp())), 0 < this.vPp) && this.MPp(t >= this.vPp)
    }
    Zlp()
    {

        PinballBattlePlayerBarController.L1r.Start();
        var i = 0;
        for (let t = 1; t < this.Glp.length; t++)
        {

            var s = this.Glp[t];
            h = this.Glp[t - 1];
            this.klp >= s ? this.qlp < t && (this.qlp = t; this.tBr?.get(t)?.SetScalarParameterValue(this.blp, DISSOLVE_MAX)) : this.qlp === t - 1 && (i = Math.min((this.klp - h) / (s - h), 1); s = DISSOLVE_MIN + i * DISSOLVE_RANGE; this.tBr?.get(t)?.SetScalarParameterValue(this.blp, s))
        }
        PinballBattlePlayerBarController.L1r.Stop()
    }
    Jlp()
    {

        if (this.tBr)
            for (const t of this.tBr.values()) t.SetScalarParameterValue(this.blp, DISSOLVE_MIN)
    }
    MPp(t)
    {

        t !== this.SPp && (this.SPp = t; this.yPp?.SetHiddenInGame(!t))
    }
}(exports.PinballBattlePlayerBarController = PinballBattlePlayerBarController).L1r = Stats_1.Stat.Create("PinballBattlePlayerBarController.UpdatePlayerBar");
//# sourceMappingURL=PinballBattlePlayerBarController.js.map
