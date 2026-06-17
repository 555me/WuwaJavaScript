"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMonsterBeam = void 0;
const UE = require("ue"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    CharacterNameDefines_1 = require("../../../CharacterNameDefines"),
    GameplayCueBeam_1 = require("./GameplayCueBeam"),
    DEFAULT_FALLBACK_FORWARD_OFFSET = 600;
class GameplayCueMonsterBeam extends GameplayCueBeam_1.GameplayCueBeam {
    constructor() {
        super(...arguments), this.Yjp = DEFAULT_FALLBACK_FORWARD_OFFSET, this.FPo = void 0, this.Yoi = ""
    }
    OnInit() {
        super.OnInit(), this.Yjp = this.zjp("FallbackForwardOffset", DEFAULT_FALLBACK_FORWARD_OFFSET)
    }
    OnTick(e) {
        this.cHr(), super.OnTick(e)
    }
    OnCreate() {
        this.cHr(), super.OnCreate()
    }
    ValidateBeamConfig() {}
    ShouldHideBeam() {
        return this.FQd() ? this.ActorInternal.bHidden || this.FPo.bHidden : this.ActorInternal.bHidden
    }
    GetBeamOwner() {
        return this.FQd() ? this.FPo : this.ActorInternal
    }
    GetBeamPoints() {
        return this.FQd() ? [GameplayCueMonsterBeam.OV0(this.ActorInternal, this.Sockets?.[0]), this.FV0()] : [
            GameplayCueMonsterBeam.OV0(this.ActorInternal, this.Sockets?.[0]), this.fip()
        ]
    }
    FQd() {
        return !!this.FPo?.IsValid() && this.FPo !== this.ActorInternal
    }
    cHr() {
        var {
            Target: e,
            Socket: t
        } = this.NV0();
        this.FPo = e, this.Yoi = t
    }
    NV0() {
        let e = void 0,
            t = "";
        var r = this.EntityHandle.Entity?.GetComponent(36),
            i = this.EntityHandle.Entity?.GetComponent(3);
        return r && i?.IsAutonomousProxy && (e = r.GetCurrentTarget(), t = r.GetCurrentTargetSocketName()), e
            ?.Entity?.Valid || (i = this.EntityHandle.Entity?.GetComponent(45)) && (e = i.SkillTarget, t = i
                .SkillTargetSocket), e?.Entity?.Valid ? {
                Target: e.Entity.GetComponent(3)
                    ?.Actor,
                Socket: t
            } : {
                Target: void 0,
                Socket: ""
            }
    }
    FV0() {
        var e = this.FPo,
            t = e.Mesh;
        if (!t) return e.D_K2_GetActorLocation();
        let r = this.Yoi ? FNameUtil_1.FNameUtil.GetDynamicFName(this.Yoi) : this.Sockets?.[1];
        return r && t.DoesSocketExist(r) || (r = CharacterNameDefines_1.CharacterNameDefines.HIT_CASE_NAME), t
            .D_GetSocketLocation(r)
    }
    fip() {
        var e = this.ActorInternal.D_K2_GetActorLocation(),
            t = this.ActorInternal.GetActorForwardVector(),
            r = this.Yjp;
        return new UE.VectorDouble(e.X + t.X * r, e.Y + t.Y * r, e.Z + t.Z * r)
    }
    static OV0(e, t) {
        var r = e.Mesh;
        return t && r ? r.D_GetSocketLocation(t) : e.D_K2_GetActorLocation()
    }
    zjp(r, i) {
        var a = this.CueConfig.Parameters;
        if (a)
            for (let e = 0, t = a.length; e < t; e++) {
                var s = a[e];
                if (s.startsWith(r + "=")) return s = Number(s.substring(r.length + 1)), isNaN(s) ? i : s
            }
        return i
    }
}
exports.GameplayCueMonsterBeam = GameplayCueMonsterBeam;
//# sourceMappingURL=GameplayCueMonsterBeam.js.map
