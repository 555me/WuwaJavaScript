"use strict";
var __decorate = this && this.__decorate || function (e, t, n, a)
{
    var f;
    o = arguments.length;
    c = o < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, n) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(e, t, n, a);
    else
        for (var r = e.length - 1; 0 <= r; r--)(f = e[r]) && (c = (o < 3 ? f(c) : 3 < o ? f(t, n, c) : f(t, n)) || c);
    return 3 < o && c && Object.defineProperty(t, n, c), c
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventSpawnEffectV2 = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectSystem_1 = require("../../Effect/EffectSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RenderDataManager_1 = require("../../Render/Data/RenderDataManager");
ActorUtils_1 = require("../../Utils/ActorUtils");
ColorUtils_1 = require("../../Utils/ColorUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class TsAttachEffectContext
{
    constructor(e, t, n, a, f, o)
    {
        this.AssetPath = e;
        this.Transform = t;
        this.EntityHandle = n;
        this.ShouldAttachToEntity = a;
        this.AttachSocket = f;
        this.AttachOffset = o
    }
}
class TsScreenEffectContext
{
    constructor(e)
    {
        this.AssetPath = e
    }
}
class TsDissolveEffectContext
{
    constructor(e)
    {
        this.AssetPath = e
    }
}
class TsMpcEffectContext
{
    constructor(e)
    {
        this.AssetPath = e
    }
}
class TsSwitchEffectStateContext
{
    constructor(e)
    {
        this.AssetPath = e
    }
}

function applyOffsetThenGetTransform(e, t)
{
    var n = Vector_1.Vector.Create(0, 0, 0);
    return e && (n.AdditionEqual(e), t) && n.AdditionEqual(Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0)), Transform_1.Transform.Create(Quat_1.Quat.IdentityProxy, n, Vector_1.Vector.OneVectorProxy)
}
class SpawnEffectImplementation
{
    static grE(e, t)
    {
        var n = SpawnEffectImplementation.frE.get(e);
        n ? n.push(t) : (SpawnEffectImplementation.frE.set(e, [t]), EventSystem_1.EventSystem.OnceWithTarget(e, EventDefine_1.EEventName.RemoveEntity, SpawnEffectImplementation.CrE))
    }
    static RegisterEffectHandler(a)
    {
        return (e, t, n) =>
        {
            n = n.value;
            n || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SpawnEffectImplementation] EEffectType参数不对", ["EEffectType", a]), SpawnEffectImplementation.NWc.has(a) ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SpawnEffectImplementation] EEffectType重复注册", ["EEffectType", a]) : SpawnEffectImplementation.NWc.set(a, n)
        }
    }
    static RegisterCommonEffectContextGenerator(a)
    {
        return (e, t, n) =>
        {
            n = n.value;
            n || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SpawnEffectImplementation] EPos2参数不对", ["EPos2", a]), SpawnEffectImplementation.VWc.has(a) ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SpawnEffectImplementation] EPos2重复注册", ["EPos2", a]) : SpawnEffectImplementation.VWc.set(a, n)
        }
    }
    static RegisterSwitchEffectStateHandler(a)
    {
        return (e, t, n) =>
        {
            n = n.value;
            n || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 75, "[SpawnEffectImplementation] ESwitchEffectStateEffectType参数不对", ["ESwitchEffectStateEffectType", a]), SpawnEffectImplementation.qaS.has(a) ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 75, "[SpawnEffectImplementation] ESwitchEffectStateEffectType重复注册", ["ESwitchEffectStateEffectType", a]) : SpawnEffectImplementation.qaS.set(a, n)
        }
    }
    static ScreenEffectHandler(e, t)
    {
        var n = new TsScreenEffectContext(e.Path);
        const a = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(e.Path);
        let f = void 0;
        return e.BindSubScreenKey && ((f = ControllerHolder_1.ControllerHolder.CameraController.GetSeparateCameraModel(e.BindSubScreenKey)) ? f.BindScreenEffect(a) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 106, "屏幕特效绑定分屏失败：找不到分屏相机", ["BindSubScreenKey", e.BindSubScreenKey])), void 0 !== e.DestroyTime && TimerSystem_1.TimerSystem.Delay(() =>
        {
            f && f.UnbindScreenEffect(a), ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(a)
        }, e.DestroyTime * CommonDefine_1.MILLIONSECOND_PER_SECOND), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", t,
        {
            Name: "StopEffect",
            Params:
            {
                ScreenEffectHandle: a
            }
        }, !0), n
    }
    static CommonEffectHandler(e, t)
    {
        var n = SpawnEffectImplementation.VWc.get(e.Pos2.Type);
        if (n)
        {
            n = n(e, t);
            const o = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, n.Transform.ToUeTransform(), n.AssetPath, "[LevelEventSpawnEffect.ExecuteNew]");
            if (void 0 !== e.DestroyTime && TimerSystem_1.TimerSystem.Delay(() =>
                {
                    EffectSystem_1.EffectSystem.StopEffectById(o, "[SpawnEffectImplementation] 定时销毁特效", !e.PlayEffectEnd)
                }, e.DestroyTime * CommonDefine_1.MILLIONSECOND_PER_SECOND), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", t,
                {
                    Name: "StopEffect",
                    Params:
                    {
                        EffectId: o
                    }
                }, !0), n.EntityHandle?.Valid && n.EntityHandle.Entity?.Valid && (SpawnEffectImplementation.grE(n.EntityHandle, o), n.ShouldAttachToEntity))
            {
                var t = n.EntityHandle.Entity.GetComponent(1)?.Owner;
                a = EffectSystem_1.EffectSystem.GetEffectActor(o);
                if (n.AttachSocket)
                {
                    var f = t?.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                    if (!f?.IsValid) return n;
                    a?.K2_AttachToComponent(f, n.AttachSocket, 2, 2, 2, !1)
                }
                else EffectSystem_1.EffectSystem.GetEffectActor(o)?.K2_AttachToActor(t, n.AttachSocket, 2, 2, 2, !1);
                n.AttachOffset && a?.D_K2_SetActorRelativeLocation(n.AttachOffset.ToUeVector(), !1, void 0, !1)
            }
            return n
        }
    }
    static DissolveEffectHandler(e, t)
    {
        var n;
        if (e) return n = new TsDissolveEffectContext(e.Path), ControllerHolder_1.ControllerHolder.VideoBpController.PlayEffect(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", t,
        {
            Name: "StopEffect",
            Params:
            {
                Mp4Name: e.Path
            }
        }, !0), n
    }
    static MpcEffectHandler(t, e)
    {
        var n = SpawnEffectImplementation.Opv(t.Pos2);
        if (n)
        {
            const f = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, n.ToUeTransform(), t.Path, "[MpcEffectHandler]");
            if (EffectSystem_1.EffectSystem.IsValid(f))
            {
                const o = RenderDataManager_1.RenderDataManager.Get().GetMpcForGameplayParameterCollection();
                if (o)
                {
                    const c = [];
                    for (const r of t.Params)
                    {
                        var a = SpawnEffectImplementation.Fpv(o, r);
                        a && (c.push(a), ModelManager_1.ModelManager.LevelEffectModel.AcquireMpcParam(a.key, f))
                    }
                    0 < c.length && EffectSystem_1.EffectSystem.AddFinishCallback(f, () =>
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 102, "[MpcEffectHandler] FinishCallback 触发,复位 MPC 参数", ["EffectId", f], ["Path", t.Path]);
                        for (const e of c) ModelManager_1.ModelManager.LevelEffectModel.ReleaseMpcParamIfOwner(e.key, f) && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, o, e.fname, ColorUtils_1.ColorUtils.LinearClear)
                    })
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[MpcEffectHandler] MPC_ForGameplayParameter 尚未加载完成,跳过本次参数写入");
                return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", e,
                {
                    Name: "StopEffect",
                    Params:
                    {
                        EffectId: f
                    }
                }, !0), new TsMpcEffectContext(t.Path)
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[MpcEffectHandler] SpawnEffect 失败,跳过 MPC 参数写入与保底注册", ["Path", t.Path])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[MpcEffectHandler] 无法解析 Pos2", ["Pos2Type", t.Pos2.Type])
    }
    static Opv(e)
    {
        let t, n;
        switch (e.Type)
        {
            case 2:
                var a = e.Pos;
                t = Vector_1.Vector.Create(a.X ?? 0, a.Y ?? 0, a.Z ?? 0);
                break;
            case 1:
                var a = e;
                f = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a.EntityId)?.Entity?.GetComponent(1)?.ActorLocationProxy;
                f && (t = Vector_1.Vector.Create(f.X, f.Y, f.Z); n = a.Offset);
                break;
            case 0:
                f = e;
                a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(1)?.ActorLocationProxy;
                a && (t = Vector_1.Vector.Create(a.X, a.Y, a.Z); n = f.Offset)
        }
        if (t) return applyOffsetThenGetTransform(t, n)
    }
    static Fpv(e, t)
    {
        var n, a, f;
        if ("PPV_CenterPosition" === t.Type) return f = t;
        n = "PPV_CenterPosition", (a = FNameUtil_1.FNameUtil.GetDynamicFName(n)) ? (f = f.Position, UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, e, a, new UE.LinearColor(f.X ?? 0, f.Y ?? 0, f.Z ?? 0, 0)),
        {
            key: n,
            fname: a
        }) : void 0;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[MpcEffectHandler] 未知 MPC 参数类型", ["Type", t.Type])
    }
    static SwitchEffectStateHandler(e, t)
    {
        var n = SpawnEffectImplementation.qaS.get(e.EffectType.Type);
        if (n) return n(e, t);
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 75, "[SwitchEffectStateHandler] 未注册的特效类型", ["Type", e.EffectType.Type])
    }
    static SwitchScreenEffectStateHandler(e, t)
    {
        var n = e.EffectType;
        e = ModelManager_1.ModelManager.ScreenEffectModel.ChangeScreenEffectState(n.Path, e.TargetStateIndex, !0);
        return void 0 !== e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, "LevelEventSpawnEffectV2", t,
        {
            Name: "StopEffect",
            Params:
            {
                ScreenEffectHandle: e
            }
        }, !0), new TsSwitchEffectStateContext(n.Path)
    }
    static SwitchTrailChainEffectStateHandler(e, t)
    {
        var n;
        e = e.EffectType;
        a = ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId);
        a && a.Entity && (a = a.Entity.GetComponent(250)) && (a = a.GetCueByCueId(7910000101); n = SpawnEffectImplementation.Opv(e.Pos), a) && n && a.SpawnFlowerAtLocation(n.GetLocation().ToUeVectorOld(), e.Count)
    }
    static EffectEntityPos2Context(e, t)
    {
        var n = e.Pos2.EntityId;
        n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n);
        a = n?.Entity?.GetComponent(1)?.ActorLocationProxy;
        f = n?.Entity?.GetComponent(1)?.Owner;
        return new TsAttachEffectContext(e.Path, applyOffsetThenGetTransform(a, e.Pos2.Offset), n, !0, ActorUtils_1.ActorUtils.TryGetBoneSocket(f, e.Pos2.AttachSocket), Vector_1.Vector.Create(e.Pos2.Offset.X ?? 0, e.Pos2.Offset.Y ?? 0, e.Pos2.Offset.Z ?? 0))
    }
    static EffectPlayerPos2Context(e, t)
    {
        var n = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        a = n?.Entity?.GetComponent(1)?.ActorLocationProxy;
        n = n?.Entity?.GetComponent(1)?.Owner;
        return new TsAttachEffectContext(e.Path, applyOffsetThenGetTransform(a, e.Pos2.Offset), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity, !0, ActorUtils_1.ActorUtils.TryGetBoneSocket(n, e.Pos2.AttachSocket), Vector_1.Vector.Create(e.Pos2.Offset.X ?? 0, e.Pos2.Offset.Y ?? 0, e.Pos2.Offset.Z ?? 0))
    }
    static AbsolutePos2Context(e, t)
    {
        let n = void 0;
        switch (t.Type)
        {
            case 1:
                void 0 !== t.EntityId && (n = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.EntityId));
                break;
            case 5:
                void 0 !== t.TriggerEntityId && (n = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.TriggerEntityId))
        }
        return new TsAttachEffectContext(e.Path, applyOffsetThenGetTransform(Vector_1.Vector.Create(e.Pos2.Pos.X ?? 0, e.Pos2.Pos.Y ?? 0, e.Pos2.Pos.Z ?? 0), void 0), n, !1)
    }
    static SpawnEffect(e, t)
    {
        var n = SpawnEffectImplementation.NWc.get(e.Type);
        if (n) return n(e, t)
    }
}
SpawnEffectImplementation.NWc = new Map;
SpawnEffectImplementation.VWc = new Map;
SpawnEffectImplementation.qaS = new Map;
SpawnEffectImplementation.frE = new WeakMap;
SpawnEffectImplementation.CrE = (e, t) =>
{
    var n = SpawnEffectImplementation.frE.get(t);
    if (n)
    {
        SpawnEffectImplementation.frE.delete(t);
        for (const a of n) EffectSystem_1.EffectSystem.StopEffectById(a, `[SpawnEffectImplementation] 移除实体${t.Id}销毁特效`, !0)
    }
}, __decorate([SpawnEffectImplementation.RegisterEffectHandler("ScreenEffect")], SpawnEffectImplementation, "ScreenEffectHandler", null), __decorate([SpawnEffectImplementation.RegisterEffectHandler("Effect")], SpawnEffectImplementation, "CommonEffectHandler", null), __decorate([SpawnEffectImplementation.RegisterEffectHandler("DissolveEffect")], SpawnEffectImplementation, "DissolveEffectHandler", null), __decorate([SpawnEffectImplementation.RegisterEffectHandler("MpcEffect")], SpawnEffectImplementation, "MpcEffectHandler", null), __decorate([SpawnEffectImplementation.RegisterEffectHandler("SwitchEffectState")], SpawnEffectImplementation, "SwitchEffectStateHandler", null), __decorate([SpawnEffectImplementation.RegisterSwitchEffectStateHandler("ScreenEffect")], SpawnEffectImplementation, "SwitchScreenEffectStateHandler", null), __decorate([SpawnEffectImplementation.RegisterSwitchEffectStateHandler("TrailChain")], SpawnEffectImplementation, "SwitchTrailChainEffectStateHandler", null), __decorate([SpawnEffectImplementation.RegisterCommonEffectContextGenerator(1)], SpawnEffectImplementation, "EffectEntityPos2Context", null), __decorate([SpawnEffectImplementation.RegisterCommonEffectContextGenerator(0)], SpawnEffectImplementation, "EffectPlayerPos2Context", null), __decorate([SpawnEffectImplementation.RegisterCommonEffectContextGenerator(2)], SpawnEffectImplementation, "AbsolutePos2Context", null);
class LevelEventSpawnEffectV2 extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, t)
    {
        e && SpawnEffectImplementation.SpawnEffect(e, t)
    }
}
exports.LevelEventSpawnEffectV2 = LevelEventSpawnEffectV2;
//# sourceMappingURL=LevelEventSpawnEffectV2.js.map
