"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueBeam = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayCueBeamCommonItem_1 = require("./CommonItem/GameplayCueBeamCommonItem"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueBeam extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.InstigatorActor = void 0, this.Sockets = void 0, this.BeamItem = void 0
    }
    OnInit() {
        this.Sockets = new Array;
        var i = this.CueConfig.Socket.split("#");
        for (let t = 0, e = i?.length; t < e; t++) this.Sockets.push(FNameUtil_1.FNameUtil.GetDynamicFName(i[
            t]));
        this.InstigatorActor = this.Instigator?.Entity?.CheckGetComponent(3)
            ?.Actor, this.ValidateBeamConfig()
    }
    OnTick(t) {
        this.BeamItem && (this.ShouldHideBeam() ? this.BeamItem.GetOwner()
            .SetActorHiddenInGame(!0) : (this.BeamItem.GetOwner()
                .SetActorHiddenInGame(!1), this.BeamItem.Tick(this.GetBeamPoints(), t)))
    }
    OnCreate() {
        this.BeamItem = GameplayCueBeamCommonItem_1.GameplayCueBeamCommonItem.Spawn(this.GetBeamOwner(), this
            .CueConfig.Path)
    }
    OnDestroy() {
        this.BeamItem && (this.BeamItem.Destroy(), this.BeamItem = void 0)
    }
    static IsSingleInstance() {
        return !1
    }
    ValidateBeamConfig() {
        this.Instigator || Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 28, "无法获取Buff特效连线创建者"), this
            .InstigatorActor === this.ActorInternal && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 28,
                "Buff特效连线两端不能是同一个人")
    }
    ShouldHideBeam() {
        return this.InstigatorActor.bHidden || this.ActorInternal.bHidden
    }
    GetBeamOwner() {
        return this.InstigatorActor
    }
    GetBeamPoints() {
        return [this.GetInstigatorPoint(), this.GetActorPoint()]
    }
    GetInstigatorPoint() {
        return this.Sockets[0] ? this.InstigatorActor.Mesh.D_GetSocketLocation(this.Sockets[0]) : this
            .InstigatorActor.D_K2_GetActorLocation()
    }
    GetActorPoint() {
        return this.Sockets[1] ? this.ActorInternal.Mesh.D_GetSocketLocation(this.Sockets[1]) : this
            .ActorInternal.D_K2_GetActorLocation()
    }
    HasExternalInstigator() {
        return !!this.InstigatorActor?.IsValid() && this.InstigatorActor !== this.ActorInternal
    }
}
exports.GameplayCueBeam = GameplayCueBeam;
//# sourceMappingURL=GameplayCueBeam.js.map
