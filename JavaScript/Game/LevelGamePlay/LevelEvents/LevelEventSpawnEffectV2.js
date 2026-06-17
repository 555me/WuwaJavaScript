"use strict";
var __decorate = this && this.__decorate || function (e, t, n, f) {
    var a, o = arguments.length,
        r = o < 3 ? t : null === f ? f = Object.getOwnPropertyDescriptor(t, n) : f;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, n, f);
    else
        for (var c = e.length - 1; 0 <= c; c--)(a = e[c]) && (r = (o < 3 ? a(r) : 3 < o ? a(t, n, r) : a(t, n)) ||
            r);
    return 3 < o && r && Object.defineProperty(t, n, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSpawnEffectV2 = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActorUtils_1 = require("../../Utils/ActorUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class TsAttachEffectContext {
    constructor(e, t, n, f, a, o) {
        this.AssetPath = e, this.Transform = t, this.EntityHandle = n, this.ShouldAttachToEntity = f, this
            .AttachSocket = a, this.AttachOffset = o
    }
}
class TsScreenEffectContext {
    constructor(e) {
        this.AssetPath = e
    }
}
class TsDissolveEffectContext {
    constructor(e) {
        this.AssetPath = e
    }
}

function applyOffsetThenGetTransform(e, t) {
    var n = Vector_1.Vector.Create(0, 0, 0);
    return e && (n.AdditionEqual(e), t) && n.AdditionEqual(Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0)),
        Transform_1.Transform.Create(Quat_1.Quat.IdentityProxy, n, Vector_1.Vector.OneVectorProxy)
}
class SpawnEffectImplementation {
    static RegisterEffectHandler(f) {
        return (e, t, n) => {
            n = n.value;
            n || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                    "[SpawnEffectImplementation] EEffectType参数不对", ["EEffectType", f]),
                SpawnEffectImplementation.NWc.has(f) ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay",
                    72, "[SpawnEffectImplementation] EEffectType重复注册", ["EEffectType", f]) :
                SpawnEffectImplementation.NWc.set(f, n)
        }
    }
    static RegisterCommonEffectContextGenerator(f) {
        return (e, t, n) => {
            n = n.value;
            n || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                    "[SpawnEffectImplementation] EPos2参数不对", ["EPos2", f]), SpawnEffectImplementation.VWc.has(
                f) ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                    "[SpawnEffectImplementation] EPos2重复注册", ["EPos2", f]) : SpawnEffectImplementation.VWc.set(
                    f, n)
        }
    }
    static ScreenEffectHandler(e, t) {
        var n = new TsScreenEffectContext(e.Path);
        const f = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(e.Path);
        return void 0 !== e.DestroyTime && TimerSystem_1.TimerSystem.Delay(() => {
            ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(f)
        }, e.DestroyTime * CommonDefine_1.MILLIONSECOND_PER_SECOND), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", t, {
                Name: "StopEffect",
                Params: {
                    ScreenEffectHandle: f
                }
            }, !0), n
    }
    static CommonEffectHandler(e, t) {
        var n = SpawnEffectImplementation.VWc.get(e.Pos2.Type);
        if (n) {
            const a = n(e, t),
                o = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, a.Transform
                    .ToUeTransform(), a.AssetPath, "[LevelEventSpawnEffect.ExecuteNew]");
            if (void 0 !== e.DestroyTime && TimerSystem_1.TimerSystem.Delay(() => {
                    EffectSystem_1.EffectSystem.StopEffectById(o, "[SpawnEffectImplementation] 定时销毁特效", !e
                        .PlayEffectEnd)
                }, e.DestroyTime * CommonDefine_1.MILLIONSECOND_PER_SECOND), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", t, {
                        Name: "StopEffect",
                        Params: {
                            EffectId: o
                        }
                    }, !0), a.EntityHandle?.Valid && a.EntityHandle.Entity?.Valid && (EventSystem_1.EventSystem
                    .OnceWithTarget(a.EntityHandle, EventDefine_1.EEventName.RemoveEntity, () => {
                        EffectSystem_1.EffectSystem.StopEffectById(o,
                            `[SpawnEffectImplementation] 移除实体${a.EntityHandle}销毁特效`, !0)
                    }), a.ShouldAttachToEntity)) {
                n = a.EntityHandle.Entity.GetComponent(1)
                    ?.Owner, t = EffectSystem_1.EffectSystem.GetEffectActor(o);
                if (a.AttachSocket) {
                    var f = n?.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                    if (!f?.IsValid) return a;
                    t?.K2_AttachToComponent(f, a.AttachSocket, 2, 2, 2, !1)
                } else EffectSystem_1.EffectSystem.GetEffectActor(o)
                    ?.K2_AttachToActor(n, a.AttachSocket, 2, 2, 2, !1);
                a.AttachOffset && t?.D_K2_SetActorRelativeLocation(a.AttachOffset.ToUeVector(), !1, void 0, !1)
            }
            return a
        }
    }
    static DissolveEffectHandler(e, t) {
        var n;
        if (e) return n = new TsDissolveEffectContext(e.Path), ControllerHolder_1.ControllerHolder.VideoBpController
            .PlayEffect(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction,
                "LevelEventSpawnEffectV2", t, {
                    Name: "StopEffect",
                    Params: {
                        Mp4Name: e.Path
                    }
                }, !0), n
    }
    static EffectEntityPos2Context(e, t) {
        var n = e.Pos2.EntityId,
            n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n),
            f = n?.Entity?.GetComponent(1)
            ?.ActorLocationProxy,
            a = n?.Entity?.GetComponent(1)
            ?.Owner;
        return new TsAttachEffectContext(e.Path, applyOffsetThenGetTransform(f, e.Pos2.Offset), n, !0, ActorUtils_1
            .ActorUtils.TryGetBoneSocket(a, e.Pos2.AttachSocket), Vector_1.Vector.Create(e.Pos2.Offset.X ?? 0, e
                .Pos2.Offset.Y ?? 0, e.Pos2.Offset.Z ?? 0))
    }
    static EffectPlayerPos2Context(e, t) {
        var n = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity,
            f = n?.Entity?.GetComponent(1)
            ?.ActorLocationProxy,
            n = n?.Entity?.GetComponent(1)
            ?.Owner;
        return new TsAttachEffectContext(e.Path, applyOffsetThenGetTransform(f, e.Pos2.Offset), ModelManager_1
            .ModelManager.SceneTeamModel.GetCurrentEntity, !0, ActorUtils_1.ActorUtils.TryGetBoneSocket(n, e
                .Pos2.AttachSocket), Vector_1.Vector.Create(e.Pos2.Offset.X ?? 0, e.Pos2.Offset.Y ?? 0, e.Pos2
                .Offset.Z ?? 0))
    }
    static AbsolutePos2Context(e, t) {
        let n = void 0;
        switch (t.Type) {
            case 1:
                void 0 !== t.EntityId && (n = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.EntityId));
                break;
            case 5:
                void 0 !== t.TriggerEntityId && (n = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t
                    .TriggerEntityId))
        }
        return new TsAttachEffectContext(e.Path, applyOffsetThenGetTransform(Vector_1.Vector.Create(e.Pos2.Pos.X ??
            0, e.Pos2.Pos.Y ?? 0, e.Pos2.Pos.Z ?? 0), void 0), n, !1)
    }
    static SpawnEffect(e, t) {
        var n = SpawnEffectImplementation.NWc.get(e.Type);
        if (n) return n(e, t)
    }
}
SpawnEffectImplementation.NWc = new Map, SpawnEffectImplementation.VWc = new Map, __decorate([SpawnEffectImplementation
    .RegisterEffectHandler("ScreenEffect")
], SpawnEffectImplementation, "ScreenEffectHandler", null), __decorate([SpawnEffectImplementation
    .RegisterEffectHandler("Effect")
], SpawnEffectImplementation, "CommonEffectHandler", null), __decorate([SpawnEffectImplementation
    .RegisterEffectHandler("DissolveEffect")
], SpawnEffectImplementation, "DissolveEffectHandler", null), __decorate([SpawnEffectImplementation
    .RegisterCommonEffectContextGenerator(1)
], SpawnEffectImplementation, "EffectEntityPos2Context", null), __decorate([SpawnEffectImplementation
    .RegisterCommonEffectContextGenerator(0)
], SpawnEffectImplementation, "EffectPlayerPos2Context", null), __decorate([SpawnEffectImplementation
    .RegisterCommonEffectContextGenerator(2)
], SpawnEffectImplementation, "AbsolutePos2Context", null);
class LevelEventSpawnEffectV2 extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        e && SpawnEffectImplementation.SpawnEffect(e, t)
    }
}
exports.LevelEventSpawnEffectV2 = LevelEventSpawnEffectV2;
//# sourceMappingURL=LevelEventSpawnEffectV2.js.map
