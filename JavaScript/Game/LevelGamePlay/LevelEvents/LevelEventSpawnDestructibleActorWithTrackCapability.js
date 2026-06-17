"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSpawnDestructibleActorWithTrackCapability = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Global_1 = require("../../Global"),
    TaskGraph_1 = require("../../World/Task/TaskGraph"),
    LevelGameplayActionsDefine_1 = require("../LevelGameplayActionsDefine"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSpawnDestructibleActorWithTrackCapability extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.jMm = void 0, this.HMm = void 0, this.$Mm = void 0, this.WMm = void 0
    }
    ExecuteNew(t, e) {
        t instanceof LevelGameplayActionsDefine_1.ActionSpawnDestructibleActorWithTrackCapability && this
            .ExecuteNewManually(t)
    }
    async ExecuteNewManually(t) {
        const e = t.SpawnDestructibleParam;
        if (!e) return !1;
        if (this.QMm(), await this.KMm(e)
            .Run(), !this.WMm?.IsValid() || !this.$Mm?.IsValid()) return this.QMm(), !1;
        const i = new CustomPromise_1.CustomPromise;
        this.$Mm.StartDestruction.Bind(() => {
            i.SetResult()
        });
        let a = !1;
        t = this.WMm.GetComponentByClass(UE.KuroFauxPhysicsTrackTargetComponent.StaticClass());
        t?.IsValid() && e.TargetToTrack?.IsValid() && (t.ResetPhysics(), t.InitLinearSpeed = e.TrackSpeed, t
            .PredictionFactor = e.TrackPredictionFactor, t.StopTrackTargetDistance = e
            .StopTrackTargetDistance, t.StartTrackTarget(e.TargetToTrack), t.OnStopTrackTarget.Add(t => {
                this.$Mm?.IsValid() && (a = !0, this.$Mm.ApplyDamage(e.DamageAmount, this.$Mm
                    .K2_GetActorLocation(), t, 100))
            }));
        let r = void 0;
        return 0 === e.RotateParam.Type && (r = this.WMm.GetComponentByClass(UE
                    .KuroFauxPhysicsAxisRotateComponent.StaticClass()), void 0 !== e.RotateParam
                .LocalRotationAxis && (r.LocalRotationAxis = e.RotateParam.LocalRotationAxis), e.RotateParam
                .AngularForceRadians && r.ApplyAngularForce(e.RotateParam.AngularForceRadians), e.RotateParam
                .AngularImpulseRadians && r.ApplyAngularImpulse(e.RotateParam.AngularImpulseRadians), e
                .RotateParam.AngleMovementRadians) && r.ApplyAngularMovement(e.RotateParam
            .AngleMovementRadians), r?.IsValid() && this.$Mm.K2_AttachToComponent(r, void 0, 2, 2, 2, !1),
            await i.Promise, this.$Mm?.IsValid() && this.$Mm.DetachRootComponentFromParent(!0), this.WMm
            ?.IsValid() && ActorSystem_1.ActorSystem.Put("LevelEventSpawnDestructibleActorWithTrackCapability",
                this.WMm), this.QMm(), a
    }
    KMm(t) {
        var e = new Map([
                [LevelEventSpawnDestructibleActorWithTrackCapability.XMm, {
                    Run: LevelEventSpawnDestructibleActorWithTrackCapability.tJ
                }],
                [LevelEventSpawnDestructibleActorWithTrackCapability.YMm, {
                    Run: async () => {
                        this.WMm = ActorSystem_1.ActorSystem.Spawn(UE
                            .BP_KuroTrackTargetWhileRotate_C.StaticClass(), t.StartTransform,
                            void 0)
                    }
                }],
                [LevelEventSpawnDestructibleActorWithTrackCapability.zMm, {
                    Run: this.JMm.bind(this, t.KuroDestructibleAsset, UE.KuroDestructibleAsset)
                }],
                [LevelEventSpawnDestructibleActorWithTrackCapability.ZMm, {
                    Run: this.ZMm.bind(this, t.StartTransform)
                }],
                [LevelEventSpawnDestructibleActorWithTrackCapability.eEm, {
                    Run: this.tEm.bind(this, t.KuroDestructibleDestructionAsset, UE
                        .KuroDestructibleDestructionAsset)
                }]
            ]),
            i = [
                [LevelEventSpawnDestructibleActorWithTrackCapability.zMm,
                    LevelEventSpawnDestructibleActorWithTrackCapability.ZMm
                ],
                [LevelEventSpawnDestructibleActorWithTrackCapability.eEm,
                    LevelEventSpawnDestructibleActorWithTrackCapability.ZMm
                ],
                [LevelEventSpawnDestructibleActorWithTrackCapability.XMm,
                    LevelEventSpawnDestructibleActorWithTrackCapability.YMm
                ]
            ];
        return new TaskGraph_1.TaskGraph(e, i)
    }
    QMm() {
        this.jMm = void 0, this.HMm = void 0, this.$Mm = void 0, this.WMm = void 0
    }
    async JMm(t, e) {
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, e, (t, e) => {
            i.SetResult(t), this.jMm = t
        }), await i.Promise
    }
    async tEm(t, e) {
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(t, e, (t, e) => {
            i.SetResult(t), this.HMm = t
        }), await i.Promise
    }
    async ZMm(t) {
        this.jMm?.IsValid() && this.HMm?.IsValid() && (this.$Mm = UE.GameplayStatics
            .D_BeginDeferredActorSpawnFromClass(Global_1.Global.BaseCharacter, UE.KuroDestructibleActor
                .StaticClass(), t, 2), this.$Mm?.IsValid()) && (this.$Mm.KuroDestructibleAsset = this.jMm,
            this.$Mm.KuroDestructibleDestructionAsset = this.HMm, UE.GameplayStatics.D_FinishSpawningActor(
                this.$Mm, t))
    }
}
exports.LevelEventSpawnDestructibleActorWithTrackCapability = LevelEventSpawnDestructibleActorWithTrackCapability, (_a =
        LevelEventSpawnDestructibleActorWithTrackCapability)
    .zMm = "KuroDestructibleAsset", LevelEventSpawnDestructibleActorWithTrackCapability.eEm =
    "KuroDestructibleDestructionAsset", LevelEventSpawnDestructibleActorWithTrackCapability.ZMm =
    "SpawnKuroDestructibleActor", LevelEventSpawnDestructibleActorWithTrackCapability.XMm =
    "LoadKuroTrackTargetWhileRotateType", LevelEventSpawnDestructibleActorWithTrackCapability.YMm =
    "SpawnTrackTargetWhileRotate", LevelEventSpawnDestructibleActorWithTrackCapability.tJ = async () => {
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_KuroTrackTargetWhileRotate_C", () => {
            t.SetResult()
        }), await t.Promise
    };
//# sourceMappingURL=LevelEventSpawnDestructibleActorWithTrackCapability.js.map
