"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMonsterBeam = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayCueBeamCommonItem_1 = require("./CommonItem/GameplayCueBeamCommonItem"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueMonsterBeam extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.NBa = void 0, this.p$o = void 0, this.v$o = void 0, this.qVp = 600
    }
    OnInit() {
        this.p$o = new Array;
        var i = this.CueConfig.Socket.split("#");
        for (let t = 0, e = i?.length; t < e; t++) this.p$o.push(FNameUtil_1.FNameUtil.GetDynamicFName(i[t]));
        this.NBa = this.Instigator?.Entity?.CheckGetComponent(3)?.Actor, this.qVp = this.GVp("FallbackForwardOffset", 600), this.Instigator || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 101, "Buff特效连线无Instigator，将使用空放逻辑")
    }
    OnTick(t) {
        var e, i;
        this.v$o && (e = this.mip(), this.ActorInternal.bHidden || e && this.NBa.bHidden ? this.v$o.GetOwner().SetActorHiddenInGame(!0) : (this.v$o.GetOwner().SetActorHiddenInGame(!1), e ? (e = this.p$o[0] ? this.NBa.Mesh.D_GetSocketLocation(this.p$o[0]) : this.NBa.D_K2_GetActorLocation(), i = this.p$o[1] ? this.ActorInternal.Mesh.D_GetSocketLocation(this.p$o[1]) : this.ActorInternal.D_K2_GetActorLocation(), this.v$o.Tick([e, i], t)) : (e = this.p$o[0] ? this.ActorInternal.Mesh.D_GetSocketLocation(this.p$o[0]) : this.ActorInternal.D_K2_GetActorLocation(), i = this.gip(), this.v$o.Tick([e, i], t))))
    }
    OnCreate() {
        var t = this.mip() ? this.NBa : this.ActorInternal;
        this.v$o = GameplayCueBeamCommonItem_1.GameplayCueBeamCommonItem.Spawn(t, this.CueConfig.Path)
    }
    OnDestroy() {
        this.v$o && (this.v$o.Destroy(), this.v$o = void 0)
    }
    static IsSingleInstance() {
        return !1
    }
    gip() {
        var t = this.ActorInternal.D_K2_GetActorLocation(),
            e = this.ActorInternal.GetActorForwardVector(),
            i = this.qVp;
        return new UE.VectorDouble(t.X + e.X * i, t.Y + e.Y * i, t.Z + e.Z * i)
    }
    mip() {
        return !!this.NBa?.IsValid() && this.NBa !== this.ActorInternal
    }
    GVp(i, s) {
        var a = this.CueConfig.Parameters;
        if (a)
            for (let t = 0, e = a.length; t < e; t++) {
                var r = a[t];
                if (r.startsWith(i + "=")) return r = Number(r.substring(i.length + 1)), isNaN(r) ? s : r
            }
        return s
    }
}
exports.GameplayCueMonsterBeam = GameplayCueMonsterBeam;
//# sourceMappingURL=GameplayCueMonsterBeam.js.map