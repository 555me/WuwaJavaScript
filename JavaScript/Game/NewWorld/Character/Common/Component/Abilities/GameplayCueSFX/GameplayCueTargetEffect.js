"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueTargetEffect = void 0;
const FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    EffectSystem_1 = require("../../../../../../Effect/EffectSystem"),
    CharacterNameDefines_1 = require("../../../CharacterNameDefines"),
    GameplayCueController_1 = require("./Controller/GameplayCueController"),
    GameplayCueEffect_1 = require("./GameplayCueEffect");
class GameplayCueTargetEffect extends GameplayCueEffect_1.GameplayCueEffect {
    constructor() {
        super(...arguments), this.Die = void 0, this.CUp = ""
    }
    OnTick(e) {
        super.OnTick(e), this.pUp()
    }
    SetTargetMeshAndSocket() {
        var {
            Target: e,
            TargetSocket: t
        } = this.yXp();
        if (this.Die = e, this.CUp = t, e?.Entity?.Valid) {
            var e = e.Entity.GetComponent(3);
            if (e) return this.TargetMesh = e.Actor.Mesh, e = t || this.CueConfig.Socket, this.TargetSocket =
                FNameUtil_1.FNameUtil.GetDynamicFName(e), void(this.TargetMesh?.DoesSocketExist(this
                    .TargetSocket) || (this.TargetSocket = CharacterNameDefines_1.CharacterNameDefines
                    .HIT_CASE_NAME))
        }
        this.TargetMesh = this.ActorInternal.Mesh, this.TargetSocket = FNameUtil_1.FNameUtil.GetDynamicFName(
                this.CueConfig.Socket), this.TargetMesh && !this.TargetMesh.DoesSocketExist(this
            .TargetSocket) && (this.TargetSocket = CharacterNameDefines_1.CharacterNameDefines.HIT_CASE_NAME)
    }
    AttachEffect(e = 0) {
        var t;
        EffectSystem_1.EffectSystem.IsValid(this.EffectViewHandle) && (t = EffectSystem_1.EffectSystem
            .GetEffectActor(this.EffectViewHandle)) && (this.Die?.Entity?.Valid ? (t.SetActorHiddenInGame(!
            1), t.K2_AttachToComponent(this.TargetMesh, this.TargetSocket, this.CueConfig.LocRule,
            this.CueConfig.RotaRule, this.CueConfig.SclRule, !1)) : t.SetActorHiddenInGame(!0))
    }
    yXp() {
        return 1 === GameplayCueController_1.GameplayCueController.GetTargetSourceType(this.CueConfig
            .Parameters) ? this.SXp() : this.MXp()
    }
    MXp() {
        let e = void 0,
            t = "";
        var r = this.EntityHandle.Entity?.GetComponent(36),
            i = this.EntityHandle.Entity?.GetComponent(3);
        return r && i?.IsAutonomousProxy ? (e = r.GetCurrentTarget(), t = r.GetCurrentTargetSocketName()) : (i =
            this.EntityHandle.Entity?.GetComponent(45)) && (e = i.SkillTarget, t = i.SkillTargetSocket), {
            Target: e,
            TargetSocket: t
        }
    }
    SXp() {
        let e = void 0,
            t = "";
        var r = this.EntityHandle.Entity?.GetComponent(45);
        return r && (e = r.SkillTarget, t = r.SkillTargetSocket), {
            Target: e,
            TargetSocket: t
        }
    }
    pUp() {
        var {
            Target: e,
            TargetSocket: t
        } = this.yXp();
        e === this.Die && t === this.CUp || this.RefreshEffectStatus(!1)
    }
}
exports.GameplayCueTargetEffect = GameplayCueTargetEffect;
//# sourceMappingURL=GameplayCueTargetEffect.js.map
