"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueGhost = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Transform_1 = require("../../../../../../../Core/Utils/Math/Transform"),
    EffectRuntimeGhostEffectContext_1 = require(
        "../../../../../../Effect/EffectContext/EffectRuntimeGhostEffectContext"),
    EffectSystem_1 = require("../../../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueGhost extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.m$o = 0, this.mHm = 0, this.fHm = 20, this.gHm = .25, this.CHm = !0, this
            ._0e = -1
    }
    OnInit() {
        var t = this.CueConfig.Parameters;
        0 < t.length && (this.fHm = Number(t[0])), 1 < t.length && (this.gHm = Number(t[1])), 2 < t.length && (
            this.CHm = 1 === Number(t[2])), 3 < t.length && (this._0e = Number(t[3]))
    }
    OnCreate() {
        var t;
        this.IsInstant ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 67, "瞬间型Buff不支持配置残影特效", ["BuffId",
            this.BuffId
        ], ["CueId", this.CueConfig.Id]) : ((t = Transform_1.Transform.Create())
            .SetLocation(this.ActorInternal.D_K2_GetActorLocation()), this.m$o = EffectSystem_1.EffectSystem
            .SpawnEffect(GlobalData_1.GlobalData.World, t.ToUeTransform(), this.GetPath(),
                "[GameplayCueGhost.OnCreate]", this.z5a(), 0), this.mHm = this.D9u(), this.CueComp
            .AddCueEffectToSet(this.m$o, this.mHm, this.CueConfig.HideRule))
    }
    OnDestroy() {
        this.m$o && EffectSystem_1.EffectSystem.IsValid(this.m$o) && (EffectSystem_1.EffectSystem
            .StopEffectById(this.m$o, "[GameplayCueGhost.OnDestroy]", !1), this.m$o = 0)
    }
    z5a() {
        var t = new EffectRuntimeGhostEffectContext_1.EffectRuntimeGhostEffectContext(void 0);
        return t.SkeletalMeshComp = this.ActorInternal.Mesh, t.EntityId = this.EntityHandle.Id, t.SpawnRate =
            this.fHm, t.UseSpawnRate = this.CHm, t.SpawnInterval = this._0e, t.GhostLifeTime = this.gHm, t
            .SourceObject = this.ActorInternal, t
    }
    D9u() {
        var t;
        return 0 < this.BuffHandleId && (t = (this.EntityHandle.Entity?.GetComponent(226))
                ?.GetBuffByHandle(this.BuffHandleId)) && t.GetInstigator()
            ?.GetComponent(0)
            ?.IsRole() ? 1 : 0
    }
}
exports.GameplayCueGhost = GameplayCueGhost;
//# sourceMappingURL=GameplayCueGhost.js.map
