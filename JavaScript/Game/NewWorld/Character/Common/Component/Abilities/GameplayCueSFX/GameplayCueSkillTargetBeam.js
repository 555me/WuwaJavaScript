"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueSkillTargetBeam = void 0;
const UE = require("ue"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayCueBeamCommonItem_1 = require("./CommonItem/GameplayCueBeamCommonItem"),
    GameplayCueController_1 = require("./Controller/GameplayCueController"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueSkillTargetBeam extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.u$o = void 0, this.v$o = void 0, this.dLl = void 0, this.xzi = void 0, this
            .ITl = void 0, this.ZQl = void 0
    }
    OnInit() {
        this.u$o = FNameUtil_1.FNameUtil.GetDynamicFName(this.CueConfig.Socket), this.dLl = new UE.VectorDouble(
                this.CueConfig.Location.X, this.CueConfig.Location.Y, this.CueConfig.Location.Z), this.xzi =
            new UE.VectorDouble(this.CueConfig.Rotation.X, this.CueConfig.Rotation.Y, this.CueConfig.Rotation
            .Z), this.ITl = this.ActorInternal.D_GetTransform()
            .TransformPositionNoScale(this.dLl)
    }
    OnTick(t) {
        var e, i, s = this.u$o ? this.ActorInternal.Mesh.D_GetSocketLocation(this.u$o) : this.ActorInternal
            .D_K2_GetActorLocation(),
            {
                Target: a,
                TargetSocket: r
            } = this.yXp();
        a && (r ? (r = (e = a.Entity.GetComponent(3))
            .Actor.Mesh.D_GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(r)), i = e.ActorQuat,
            e = e.ActorScale, this.ZQl ? (this.ZQl.SetLocation(r), this.ZQl.SetRotation(i), this.ZQl
                .SetScale3D(e)) : this.ZQl = new UE.TransformDouble(i, r, e), this.ITl = this.ZQl
            .TransformPositionNoScale(this.xzi)) : (i = a.Entity.GetComponent(1), this.ITl = i
            .ActorTransform.TransformPositionNoScale(this.xzi))), this.v$o.Tick([s, this.ITl], t)
    }
    yXp() {
        return 1 === GameplayCueController_1.GameplayCueController.GetTargetSourceType(this.CueConfig
            .Parameters) ? this.SXp() : this.MXp()
    }
    MXp() {
        let t = void 0,
            e = "";
        var i = this.EntityHandle.Entity.GetComponent(36),
            s = this.EntityHandle.Entity.GetComponent(3);
        return e = i && s?.IsAutonomousProxy ? (t = i.GetCurrentTarget(), i.GetCurrentTargetSocketName()) : (s =
            this.EntityHandle.Entity.GetComponent(45), t = s.SkillTarget, s.SkillTargetSocket), {
            Target: t,
            TargetSocket: e
        }
    }
    SXp() {
        var t = this.EntityHandle.Entity.GetComponent(45);
        return {
            Target: t.SkillTarget,
            TargetSocket: t.SkillTargetSocket
        }
    }
    OnCreate() {
        this.v$o = GameplayCueBeamCommonItem_1.GameplayCueBeamCommonItem.Spawn(this.ActorInternal, this
            .CueConfig.Path)
    }
    OnDestroy() {
        this.v$o.Destroy()
    }
    OnEnable() {
        this.v$o.GetOwner()
            .SetActorHiddenInGame(!1)
    }
    OnDisable() {
        this.v$o.GetOwner()
            .SetActorHiddenInGame(!0)
    }
}
exports.GameplayCueSkillTargetBeam = GameplayCueSkillTargetBeam;
//# sourceMappingURL=GameplayCueSkillTargetBeam.js.map
