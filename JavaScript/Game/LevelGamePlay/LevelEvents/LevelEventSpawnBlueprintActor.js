"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSpawnBlueprintActor = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TaskGraph_1 = require("../../World/Task/TaskGraph"),
    LevelGameplayActionsDefine_1 = require("../LevelGameplayActionsDefine"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSpawnBlueprintActor extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        LevelEventSpawnBlueprintActor.ExecuteNewManually(e, t)
    }
    static ExecuteNewManually(e, t) {
        e instanceof LevelGameplayActionsDefine_1.ActionSpawnBlueprintActor && (void 0 === e
            .SpawnBlueprintParam ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72,
                "[LevelEventSpawnBlueprintActor] 无效参数", ["inParams", e], ["context", t]) : 0 === e
            .SpawnBlueprintParam.Type && LevelEventSpawnBlueprintActor.aMm(e.SpawnBlueprintParam))
    }
    static async tJ(e) {
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadTypeAsync(e, () => {
            t.SetResult()
        }), await t.Promise
    }
    static hMm(t, r) {
        if (t?.IsValid()) {
            t.ResetInternalState();
            let e = void 0;
            var a;
            void 0 !== r.RelativeOffset && (a = t.K2_GetComponentLocation(), e = a.op_Addition(r
                .RelativeOffset)), void 0 !== (e = void 0 !== r.Origin ? r.Origin : e) && (void 0 !== r
                .Impulse && t.ApplyImpulse(e, r.Impulse), void 0 !== r.Force && t.ApplyForce(e, r.Force),
                void 0 !== r.Movement) && t.ApplyMovement(e, r.Movement)
        }
    }
    static async aMm(t) {
        const r = t.TrackTargetWhileRotateBlueprintType ?? "BP_KuroTrackTargetWhileRotate_C",
            a = t.DestructibleStoneBlueprintType ?? "BP_KuroDestructibleActor_Stone_C";
        let o = void 0,
            i = void 0;
        var s = new Map([
                [r, {
                    Run: this.tJ.bind(this, r)
                }],
                ["SpawntrackTargetWhileRotate", {
                    Run: async () => {
                        var e = ResourceSystem_1.ResourceSystem.GetLoadedType(r);
                        e && e.IsA(UE.Class.StaticClass()) && (o = ActorSystem_1.ActorSystem.Spawn(
                            e, t.StartTransform, void 0))
                    }
                }],
                [a, {
                    Run: this.tJ.bind(this, a)
                }],
                ["SpawndestructibleActor", {
                    Run: async () => {
                        var e = ResourceSystem_1.ResourceSystem.GetLoadedType(a);
                        e && e.IsA(UE.Class.StaticClass()) && (i = ActorSystem_1.ActorSystem.Spawn(
                            e, t.StartTransform, void 0))
                    }
                }]
            ]),
            e = [
                [r, "SpawntrackTargetWhileRotate"],
                [a, "SpawndestructibleActor"]
            ];
        if (await new TaskGraph_1.TaskGraph(s, e)
            .Run(), o = o, i = i, o?.IsValid() && i?.IsValid()) {
            s = o.GetComponentByClass(UE.KuroFauxPhysicsTrackTargetComponent.StaticClass());
            s?.IsValid() && t.TargetToTrack?.IsValid() && (s.ResetPhysics(), s.StartTrackTarget(t
                .TargetToTrack), s.OnStopTrackTarget.Add(e => {
                    i?.IsValid() && (i.DetachRootComponentFromParent(!0), i.ApplyDamage(t.DamageAmount,
                            i.K2_GetActorLocation(), e, 100), t.Callback?.()), o?.IsValid() &&
                        ActorSystem_1.ActorSystem.Put(
                            "LevelEventSpawnBlueprintActor.SpawnDestructibleStoneTrackTargetWhileRotate",
                            o)
                }));
            let e = void 0;
            switch (t.RotateParam.Type) {
                case 0:
                    e = o.GetComponentByClass(UE.KuroFauxPhysicsAxisRotateComponent.StaticClass()), void 0 !== t
                        .RotateParam.LocalRotationAxis && (e.LocalRotationAxis = t.RotateParam
                            .LocalRotationAxis), t.RotateParam.AngularForceRadians && e.ApplyAngularForce(t
                            .RotateParam.AngularForceRadians), t.RotateParam.AngularImpulseRadians && e
                        .ApplyAngularImpulse(t.RotateParam.AngularImpulseRadians), t.RotateParam
                        .AngleMovementRadians && e.ApplyAngularMovement(t.RotateParam.AngleMovementRadians);
                    break;
                case 1:
                    e = o.GetComponentByClass(UE.KuroFauxPhysicsFreeRotateComponent.StaticClass());
                    break;
                case 2:
                    e = o.GetComponentByClass(UE.KuroFauxPhysicsConeRotateComponent.StaticClass())
            }
            this.hMm(e, t.RotateParam), e?.IsValid() && i.K2_AttachToComponent(e, void 0, 2, 2, 2, !1)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 72,
            "[LevelEventSpawnBlueprintActor] 没有生成正确的Actor", ["inParams", t], ["trackTargetWhileRotateActor",
                o
            ], ["destructibleActor", i])
    }
}
exports.LevelEventSpawnBlueprintActor = LevelEventSpawnBlueprintActor;
//# sourceMappingURL=LevelEventSpawnBlueprintActor.js.map
