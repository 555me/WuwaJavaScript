"use strict";
var __decorate = this && this.__decorate || function(t, i, e, o) {
    var s, r = arguments.length,
        n = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (r < 3 ? s(n) : 3 < r ? s(i, e, n) : s(i, e)) || n);
    return 3 < r && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleConfigComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    baseName = new UE.FName("Base");
class MotorConfigParams {
    constructor(t, i, e, o) {
        this.Name = t, this.Lo = i, this.Lie = e, this.oLf = o, this.cSa = !1, this.mQt = new Array, this.nLf = UE.NewArray(UE.BuiltinInt);
        var s = i.ActivateTags.GameplayTags;
        for (let t = s.Num() - 1; 0 <= t; --t) this.mQt.push(s.Get(t).TagId);
        MotorConfigParams.ConvertVarNames(i.VarNames, this.nLf)
    }
    static ConvertVarNames(i, e) {
        e.Empty();
        var o = i.Num();
        for (let t = 0; t < o; ++t) e.Add(i.Get(t))
    }
    TryActivate() {
        if (!this.cSa) {
            for (const t of this.mQt)
                if (!this.Lie.HasTag(t)) return;
            this.cSa = !0, this.oLf.AddSubConfigByNumber(this.Name, this.Lo.Priority, this.nLf, this.Lo.Configs), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "MotorConfig AddTagListen", ["Name", this.Name])
        }
    }
    Inactivate() {
        this.cSa && (this.cSa = !1, this.oLf.RemoveSubConfig(this.Name), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "MotorConfig RemoveSubConfig", ["Name", this.Name])
    }
}
let MotorcycleConfigComponent = class MotorcycleConfigComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Lie = void 0, this.ACd = void 0, this.hId = void 0, this.sLf = new Map, this.UCd = (0, puerts_1.$ref)(void 0), this.UWi = (t, i) => {
            if (this.ACd) {
                t = this.sLf.get(t);
                if (t)
                    if (i)
                        for (const e of t) e.TryActivate();
                    else
                        for (const o of t) o.Inactivate()
            }
        }
    }
    OnStart() {
        if (this.Lie = this.Entity.GetComponent(254), !this.Lie) return !1;
        if (this.ACd = this.Entity.GetComponent(247)?.Actor, !this.ACd.GetConfigDataNameTagMap) return !1;
        this.hId = this.ACd.VehicleMovementComponent.MotorConfigHelper, this.hId || (this.hId = UE.NewObject(UE.KuroConfigHelper.StaticClass(), this.ACd.VehicleMovementComponent, "MotorConfigHelper"), this.ACd.VehicleMovementComponent.MotorConfigHelper = this.hId);
        var t, i = (0, puerts_1.$ref)(void 0),
            e = (UE.DataTableFunctionLibrary.GetDataTableRowNames(this.ACd.VehicleMovementComponent?.MotorConfigDataTable, i), (0, puerts_1.$unref)(i)),
            o = e.Num();
        this.sLf.clear();
        for (let t = 0; t < o; ++t) {
            var s = e.Get(t),
                r = (this.ACd.GetConfigDataByKeyName(s, this.UCd), (0, puerts_1.$unref)(this.UCd));
            if (s.op_Equality(baseName)) this.hId.InitBase(this.ACd.VehicleMovementComponent, r.Configs);
            else {
                var n = new MotorConfigParams(s, r, this.Lie, this.hId),
                    h = r.ActivateTags.GameplayTags,
                    f = h.Num();
                for (let t = 0; t < f; ++t) {
                    var a, c = h.Get(t);
                    c && "None" !== c.TagName && ((a = this.sLf.get(c.TagId)) ? a.push(n) : this.sLf.set(c.TagId, [n]))
                }
                n.TryActivate()
            }
        }
        for ([t] of this.sLf) this.Lie.AddTagAddOrRemoveListener(t, this.UWi);
        var i = this.Entity.GetComponent(246)?.Config?.Asset;
        return i && (i = i.ConfigDataTable) && (this.ACd.VehicleMovementComponent.MotorConfigDataTable = i), !0
    }
    OnEnd() {
        for (var [t] of this.sLf) this.Lie.RemoveTagAddOrRemoveListener(t, this.UWi);
        return !0
    }
};
MotorcycleConfigComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(268)], MotorcycleConfigComponent), exports.MotorcycleConfigComponent = MotorcycleConfigComponent;
//# sourceMappingURL=MotorcylceConfigComponent.js.map