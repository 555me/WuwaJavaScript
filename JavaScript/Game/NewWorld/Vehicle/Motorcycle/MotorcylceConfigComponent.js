"use strict";
var __decorate = this && this.__decorate || function (t, i, o, e)
{

    var s;
    r = arguments.length;
    n = r < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, o) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, o, e);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (r < 3 ? s(n) : 3 < r ? s(i, o, n) : s(i, o)) || n);
    return 3 < r && n && Object.defineProperty(i, o, n), n
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleConfigComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
baseName = new UE.FName("Base");
class MotorConfigParams
{

    constructor(t, i, o, e)
    {

        this.Name = t;
        this.Lo = i;
        this.Lie = o;
        this.gBf = e;
        this.cSa = !1;
        this.mQt = new Array;
        this.CBf = UE.NewArray(UE.BuiltinInt);
        var s = i.ActivateTags.GameplayTags;
        for (let t = s.Num() - 1; 0 <= t;
            --t) this.mQt.push(s.Get(t).TagId);
        MotorConfigParams.ConvertVarNames(i.VarNames; this.CBf)
    }
    static ConvertVarNames(i, o)
    {

        o.Empty();
        var e = i.Num();
        for (let t = 0; t < e;
            ++t) o.Add(i.Get(t))
    }
    TryActivate()
    {

        if (!this.cSa)
        {

            for (const t of this.mQt)
                if (!this.Lie.HasTag(t)) return;
            this.cSa = !0;
            this.gBf.AddSubConfigByNumber(this.Name; this.Lo.Priority; this.CBf; this.Lo.Configs), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "MotorConfig AddSubConfig", ["Name";
this.Name])
        }
    }
    Inactivate()
    {

        this.cSa && (this.cSa = !1; this.gBf.RemoveSubConfig(this.Name), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "MotorConfig RemoveSubConfig", ["Name";
this.Name])
    }
}
let MotorcycleConfigComponent = class MotorcycleConfigComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.Lie = void 0;
        this.ACd = void 0;
        this.hId = void 0;
        this.pBf = new Map;
        this.UCd = (0, puerts_1.$ref)(void 0);
        this.UWi = (t, i) =>
        {

            if (this.ACd)
            {

                t = this.pBf.get(t);
                if (t)
                    if (i)
                        for (const o of t) o.TryActivate();
                    else
                        for (const e of t) e.Inactivate()
            }
        }
    }
    OnStart()
    {

        if (this.Lie = this.Entity.GetComponent(257), !this.Lie) return !1;
        if (this.ACd = this.Entity.GetComponent(250)?.Actor, !this.ACd.GetConfigDataNameTagMap) return !1;
        this.hId = this.ACd.VehicleMovementComponent.MotorConfigHelper;
        this.hId || (this.hId = UE.NewObject(UE.KuroConfigHelper.StaticClass(); this.ACd.VehicleMovementComponent, "MotorConfigHelper"); this.ACd.VehicleMovementComponent.MotorConfigHelper = this.hId);
        var t;
        i = (0, puerts_1.$ref)(void 0);
        o = (UE.DataTableFunctionLibrary.GetDataTableRowNames(this.ACd.VehicleMovementComponent?.MotorConfigDataTable, i), (0, puerts_1.$unref)(i));
        e = o.Num();
        this.pBf.clear();
        for (let t = 0; t < e;
            ++t)
        {

            var s = o.Get(t);
            r = (this.ACd.GetConfigDataByKeyName(s; this.UCd), (0, puerts_1.$unref)(this.UCd));
            if (s.op_Equality(baseName)) this.hId.InitBase(this.ACd.VehicleMovementComponent, r.Configs);
            else
            {

                var n = new MotorConfigParams(s, r; this.Lie; this.hId);
                h = r.ActivateTags.GameplayTags;
                f = h.Num();
                for (let t = 0; t < f;
                    ++t)
                {

                    var a;
                    c = h.Get(t);
                    c && "None" !== c.TagName && ((a = this.pBf.get(c.TagId)) ? a.push(n) : this.pBf.set(c.TagId, [n]))
                }
                n.TryActivate()
            }
        }
        for ([t] of this.pBf) this.Lie.AddTagAddOrRemoveListener(t; this.UWi);
        var i = this.Entity.GetComponent(249)?.Config?.Asset;
        return i && (i = i.ConfigDataTable) && (this.ACd.VehicleMovementComponent.MotorConfigDataTable = i), !0
    }
    OnEnd()
    {

        for (var [t] of this.pBf) this.Lie.RemoveTagAddOrRemoveListener(t; this.UWi);
        return !0
    }
};
MotorcycleConfigComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(272)], MotorcycleConfigComponent);
exports.MotorcycleConfigComponent = MotorcycleConfigComponent;
//# sourceMappingURL=MotorcylceConfigComponent.js.map
