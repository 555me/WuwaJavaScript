"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CreatePathDrivenActorBehavior = exports.RegisterPathDrivenActorBehavior = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    MIN_BARREL_RADIUS = .01,
    EXPLOSIVE_BARREL_CLASS_NAME = "BP_ExplosiveBarrel_C",
    EXPLOSIVE_BARREL_HIT_EVENT_TAG_ID = 1101130938,
    PathDrivenActorBehaviorRegistry = new Map;

function RegisterPathDrivenActorBehavior(e, t) {
    PathDrivenActorBehaviorRegistry.set(e, t)
}

function CreatePathDrivenActorBehavior(e, t) {
    e = e.GetClass()
        ?.GetName();
    if (e) return PathDrivenActorBehaviorRegistry.get(e)
        ?.(t)
}
exports.RegisterPathDrivenActorBehavior = RegisterPathDrivenActorBehavior, exports.CreatePathDrivenActorBehavior =
    CreatePathDrivenActorBehavior;
class ExplosiveBarrelPathDrivenBehavior {
    constructor(e) {
        this.A8p = e, this.D8p = 0, this.x8p = "", this.Rln = void 0, this.xqC = 0, this.B8p = void 0, this.k8p = (
            e, t) => {
            var r = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Owner,
                i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(247)
                ?.VehicleEntity?.GetComponent(251)
                ?.Actor;
            e?.IsValid() && t?.IsValid() && t !== e && (t === r || t === i) && this.B8p?.RequestFinish(0)
        }
    }
    Initialize(e) {
        var t = e.Actor,
            r = t?.GetClass()
            ?.GetName();
        if (!t?.IsValid() || r !== EXPLOSIVE_BARREL_CLASS_NAME) return Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "PathDrivenActor", 100, "[ExplosiveBarrelPathDrivenBehavior] Actor类型不是BP_ExplosiveBarrel_C", [
                "PbDataId", this.A8p
            ], ["ActorClass", r]), !1;
        this.B8p = e;
        var r = t,
            i = r.StaticMesh,
            a = r.BarrelRadius;
        return i?.IsValid() ? a > MIN_BARREL_RADIUS ? (this.D8p = a, this.x8p = r.ExplodeEffectPath ?? "", this
            .Rln = i, this.xqC = e.MoveComponent.GetDistanceAlongSpline(), t.OnActorBeginOverlap.Add(this.k8p),
            !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
            "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶BarrelRadius非法", ["PbDataId", this.A8p], ["ActorClass",
                t.GetClass()
                ?.GetName()
            ], ["BarrelRadius", a]), !1) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
            "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶缺少ExplosiveBarrel组件", ["PbDataId", this.A8p], [
                "ActorClass", t.GetClass()
                ?.GetName()
            ]), !1)
    }
    PrepareCollisionBeforeSpawn(e) {
        this.Rln?.SetGenerateOverlapEvents(!1), this.Rln?.SetCollisionEnabled(0)
    }
    RestoreCollisionAfterSpawn(e) {
        var t = this.Rln;
        t?.IsValid() && (t.SetCollisionEnabled(1), t.SetGenerateOverlapEvents(!0))
    }
    ClearCollisionBeforeRecycle(e) {
        this.Rln?.SetGenerateOverlapEvents(!1), this.Rln?.SetCollisionEnabled(0)
    }
    Tick(e, t) {
        var r, i;
        !e.Finished && e.MoveComponent?.IsValid() && (r = this.Rln)
            ?.IsValid() && (i = (e = e.MoveComponent.GetDistanceAlongSpline()) - this.xqC, this.xqC = e, 0 != i) &&
            (e = i / (2 * Math.PI * this.D8p) * 360, r.K2_AddLocalRotation(new UE.Rotator(0, e, 0), !1, void 0, !1))
    }
    OnFinishing(e, t) {
        var r = e.Actor,
            r = r?.IsValid() ? r.D_GetTransform() : void 0;
        this.q8p(e, r), 0 === t && this.G8p()
    }
    Cleanup(e) {
        e.Actor?.IsValid() && e.Actor.OnActorBeginOverlap.Remove(this.k8p), this.x8p = "", this.Rln = void 0, this
            .xqC = 0, this.B8p = void 0
    }
    q8p(e, t) {
        t && this.x8p && GlobalData_1.GlobalData.World && (t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                .GlobalData.World, t, this.x8p, "[ExplosiveBarrelPathDrivenBehavior] PlayExplodeEffect"),
            EffectSystem_1.EffectSystem.IsValid(t) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor",
                100, "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶爆炸效果播放失败", ["PbDataId", this.A8p], ["EffectPath",
                    this.x8p
                ]))
    }
    G8p() {
        var e = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(EXPLOSIVE_BARREL_HIT_EVENT_TAG_ID);
        e ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, e) : Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("PathDrivenActor", 100, "[ExplosiveBarrelPathDrivenBehavior] 爆炸桶命中事件Tag无效", ["PbDataId",
                this.A8p
            ], ["TagId", EXPLOSIVE_BARREL_HIT_EVENT_TAG_ID])
    }
}
RegisterPathDrivenActorBehavior(EXPLOSIVE_BARREL_CLASS_NAME, e => new ExplosiveBarrelPathDrivenBehavior(e));
//# sourceMappingURL=PathDrivenActorBehavior.js.map
