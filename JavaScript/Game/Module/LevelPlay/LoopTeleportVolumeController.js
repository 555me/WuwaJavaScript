"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoopTeleportVolumeController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
LoopTeleportVolumeFunctionByVolumeId_1 = require("../../../Core/Define/ConfigQuery/LoopTeleportVolumeFunctionByVolumeId");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectSystem_1 = require("../../Effect/EffectSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ScreenEffectSystem_1 = require("../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem");
class LoopVolumeRuntime
{
    constructor(o)
    {
        this.BoundsVolume = void 0;
        this.Center = Vector_1.Vector.Create();
        this.Extent = Vector_1.Vector.Create();
        this.BufferDistance = 0;
        this.Entered = !1;
        this.Enabled = !1;
        this.Volume = o
    }
    SetEnabled(o)
    {
        this.Enabled = o;
        this.Volume?.IsValid() && (this.Volume.bEnabled = o)
    }
}
class LoopTeleportVolumeController extends ControllerBase_1.ControllerBase
{
    static GetVolumeById(o)
    {
        return LoopTeleportVolumeController._cS.get(o)
    }
    static SetVolumeEnabled(o, e)
    {
        var l;
        o?.IsValid() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 收到循环 Volume 开关请求", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()], ["RequestedEnabled", e], ["RuntimeCount", LoopTeleportVolumeController.Yky.size], ["AwaitingFirstTick", LoopTeleportVolumeController.FqM]), !(l = LoopTeleportVolumeController.pIS(o)) || e && !LoopTeleportVolumeController.MTM(o) || LoopTeleportVolumeController.NqM(o, l, e, "SetVolumeEnabled")) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] SetVolumeEnabled 传入的 Volume 无效")
    }
    static MTM(o)
    {
        var e = LoopTeleportVolumeController.ETM();
        return void 0 === e || e === o || (Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 已存在启用中的循环 Volume, 禁止同时开启多个, 拒绝本次开启", ["请求开启的 Actor";
o.GetName()], ["请求开启的 VolumeId";
o.GetVolumeId()], ["已启用的 Actor";
e.GetName()], ["已启用的 VolumeId";
e.GetVolumeId()]), !1)
    }
    static ETM()
    {
        for (var [, o] of LoopTeleportVolumeController.Yky)
            if (o.Enabled && o.Volume?.IsValid()) return o.Volume
    }
    static IsFeatureEnabled()
    {
        return LoopTeleportVolumeController.ITM
    }
    static SetFeatureEnabled(o)
    {
        LoopTeleportVolumeController.ITM = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] SetFeatureEnabled 已切换循环传送功能开关", ["Enabled", o])
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, LoopTeleportVolumeController.SYi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, LoopTeleportVolumeController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, LoopTeleportVolumeController.FWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, LoopTeleportVolumeController.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, LoopTeleportVolumeController._9M), LoopTeleportVolumeController.PauseTick(), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 控制器初始化完成, Tick 已暂停"), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, LoopTeleportVolumeController.SYi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, LoopTeleportVolumeController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, LoopTeleportVolumeController.FWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, LoopTeleportVolumeController.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, LoopTeleportVolumeController._9M), LoopTeleportVolumeController.qFt(), !0
    }
    static OnTick(l)
    {
        if (LoopTeleportVolumeController.FqM && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] ResumeTick 后已首次进入 OnTick", ["RuntimeCount", LoopTeleportVolumeController.Yky.size], ["EnabledVolume", LoopTeleportVolumeController.ETM()?.GetName() ?? "None"]); LoopTeleportVolumeController.FqM = !1), LoopTeleportVolumeController.ITM && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && 0 !== LoopTeleportVolumeController.Yky.size)
        {
            var r = LoopTeleportVolumeController.XSS();
            t = r ? r.GetComponent(257) : Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (t?.Valid)
            {
                t.ResetLocationCachedTime();
                var p, n, u, m;
                L = t.ActorLocationProxy;
                t = t.ActorRotationProxy;
                a = (0 < LoopTeleportVolumeController.zky && (LoopTeleportVolumeController.zky -= l), LoopTeleportVolumeController.zky <= 0);
                let o = 0;
                e = void 0;
                for ([, p] of LoopTeleportVolumeController.Yky) p.Volume?.IsValid() && p.Enabled && (LoopTeleportVolumeController.DebugDraw && LoopTeleportVolumeController.Jky(p), LoopTeleportVolumeController.Zky(p, L) && (o++; p.Entered = !0), a) && void 0 === e && p.Entered && (n = p.Volume.IsLoopAxisX() ? LoopTeleportVolumeController.e2y(L.X, p.Center.X, p.Extent.X, p.BufferDistance) : 0; u = p.Volume.IsLoopAxisY() ? LoopTeleportVolumeController.e2y(L.Y, p.Center.Y, p.Extent.Y, p.BufferDistance) : 0; m = p.Volume.IsLoopAxisZ() ? LoopTeleportVolumeController.e2y(L.Z, p.Center.Z, p.Extent.Z, p.BufferDistance) : 0; 0 === n && 0 === u && 0 === m || (e = p));
                1 < o && Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 玩家同时处于多个循环 Volume 内, 约定各循环区域应互不相交, 请检查场景摆放", ["同时处于的 Volume 数量", o]), void 0 !== e && (l = LoopTeleportVolumeController.t2y(e, L); t = LoopTeleportVolumeController.i2y(t); LoopTeleportVolumeController.zky = LoopTeleportVolumeController.a2y, LoopTeleportVolumeController.DebugDraw && LoopTeleportVolumeController.h2y(L, l, t), r ? LoopTeleportVolumeController.YSS(l, t, r) : LoopTeleportVolumeController.zSS(l, t), LoopTeleportVolumeController.SIS(e.Volume.GetVolumeId(), l))
            }
        }
    }
    static SIS(e, l)
    {
        if (0 !== e)
        {
            var r = LoopTeleportVolumeFunctionByVolumeId_1.configLoopTeleportVolumeFunctionByVolumeId.GetConfigList(e);
            if (r && 0 !== r.length)
            {
                const u = Vector_1.Vector.Create(l.X, l.Y, l.Z);
                m = [];
                let o = 0;
                for (const L of r)
                {
                    var [t, p] = LoopTeleportVolumeController.a9M(L.Conditions, L.Id);
                    !t || p?.Conditions?.length ? m.push(L) : (++o, LoopTeleportVolumeController.y5M(L, u))
                }
                var l = ModelManager_1.ModelManager.GameModeModel.IsMulti;
                n = !l || ModelManager_1.ModelManager.OnlineModel.GetIsMyTeam();
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 已处理循环传送功能配置", ["VolumeId", e], ["ConfigCount", r.length], ["UnconditionalConfigCount", o], ["ConditionalConfigCount", m.length], ["IsMulti", l], ["IsHost", n]), n ? ((r = new Protocol_1.Aki.Protocol.DMS).NES = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 请求服务器执行循环传送功能行为", ["VolumeId", e]), Net_1.Net.Call(22884, r; o =>
                {
                    o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 循环传送功能请求返回错误码", ["VolumeId", e], ["ErrorCode", o.Q4n], ["ResponseMessageId", 25898]) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 服务器已执行循环传送功能行为", ["VolumeId", e], ["ConditionMetIds", o.VES]), LoopTeleportVolumeController.MIS(o.VES, m, u)) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 循环传送功能请求无响应", ["VolumeId", e])
                })) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 联机非主机已执行无条件客户端行为, 跳过服务器请求", ["VolumeId", e], ["UnconditionalConfigCount", o], ["ConditionalConfigCount", m.length])
            }
        }
    }
    static MIS(o, e, l)
    {
        if (o && 0 !== o.length)
            for (const t of e)
            {
                var r = t.Id;
                o.includes(r) && LoopTeleportVolumeController.y5M(t, l)
            }
    }
    static y5M(o, e)
    {
        var l;
        r = o.ClientLogic;
        r ? (l = o.Id, (r = LoopTeleportVolumeController.EIS(r, l)) && 0 !== r.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 执行循环传送功能客户端行为", ["FunctionId", l], ["ItemCount", r.length], ["EffectPosition", e]), LoopTeleportVolumeController.IIS(r, e, l)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 客户端行为解析结果为空, 跳过执行", ["FunctionId", l])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 客户端行为配置为空, 跳过执行", ["FunctionId", o.Id])
    }
    static EIS(o, e)
    {
        var l = LoopTeleportVolumeController.TIS.get(e);
        if (l) return l;
        try
        {
            var r = JSON.parse(o);
            return LoopTeleportVolumeController.TIS.set(e, r), r
        }
        catch (o)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] ClientLogic JSON 解析失败", ["FunctionId", e], ["Error", o instanceof Error ? o.message : String(o)])
        }
    }
    static a9M(o, e)
    {
        if (LoopTeleportVolumeController.h9M.has(e)) return [!0, LoopTeleportVolumeController.h9M.get(e)];
        if (!o) return LoopTeleportVolumeController.h9M.set(e, void 0), [!0, void 0];
        try
        {
            var l = JSON.parse(o);
            return LoopTeleportVolumeController.h9M.set(e, l), [!0, l]
        }
        catch (o)
        {
            return Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] Conditions JSON 解析失败", ["FunctionId", e], ["Error", o instanceof Error ? o.message : String(o)]), [!1, void 0]
        }
    }
    static IIS(o, e, l)
    {
        for (const r of o) "PlayEffect" === r.Type ? LoopTeleportVolumeController.RIS(r.EffectConfig, e, l) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] 未支持的客户端逻辑类型, 已忽略", ["FunctionId", l], ["Type", r.Type])
    }
    static RIS(o, e, l)
    {
        var r = o.Path;
        if (r) switch (o.Type)
        {
            case "ScreenEffect":
                var t = ModelManager_1.ModelManager.ScreenEffectModel;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 播放循环传送屏幕特效", ["FunctionId", l], ["Path", r]), t.PlayScreenEffectForce(r), LoopTeleportVolumeController.A1(r);
                break;
            case "MpcEffect":
                t = Transform_1.Transform.Create(Quat_1.Quat.IdentityProxy, Vector_1.Vector.Create(e.X, e.Y, e.Z), Vector_1.Vector.OneVectorProxy);
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 播放循环传送场景特效", ["FunctionId", l], ["Path", r], ["EffectPosition", e]), EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t.ToUeTransform(), r, "[LoopTeleportVolumeController.PlayEffect]", void 0, 3);
                break;
            default:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] 未支持的特效类型, 已忽略", ["FunctionId", l], ["EffectType", o.Type])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] 特效路径为空, 跳过播放", ["FunctionId", l], ["EffectType", o.Type])
    }
    static A1(l)
    {
        LoopTeleportVolumeController._C(l), LoopTeleportVolumeController._D.set(l, TimerSystem_1.TimerSystem.Delay(() =>
        {
            LoopTeleportVolumeController._D.delete(l);
            var o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(l, UE.EffectScreenPlayData_C);
            e = (ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffectByPath(l), ScreenEffectSystem_1.ScreenEffectSystem.GetInstance());
            e?.IsValid() && o?.IsValid() && e.DestroyScreenEffect(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 循环传送屏幕特效已到达强制销毁时间", ["Path", l], ["DelayMs", LoopTeleportVolumeController.A2], ["HasPlayData", void 0 !== o])
        }, LoopTeleportVolumeController.A2, void 0, "LoopTeleportVolume.ScreenEffectForceEnd"))
    }
    static _C(o)
    {
        var e = LoopTeleportVolumeController._D.get(o);
        e && (LoopTeleportVolumeController._D.delete(o), e.Remove())
    }
    static Zip()
    {
        for (const o of LoopTeleportVolumeController._D.values()) o?.Remove();
        LoopTeleportVolumeController._D.clear()
    }
    static o2y()
    {
        var o = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(Global_1.Global.BaseCharacter, UE.KuroLevelPlaySubsystem.StaticClass());
        return o?.IsValid() ? o : void 0
    }
    static u9M()
    {
        LoopTeleportVolumeController.c9M && LoopTeleportVolumeController.d9M && GlobalData_1.GlobalData.World?.IsValid() && (ControllerHolder_1.ControllerHolder.WorldController.SetLoopMapStreamingBudgetEnabled(!0); LoopTeleportVolumeController.m9M = !0)
    }
    static g9M()
    {
        LoopTeleportVolumeController.c9M = !1;
        LoopTeleportVolumeController.d9M = !1, LoopTeleportVolumeController.m9M && (LoopTeleportVolumeController.m9M = !1, ControllerHolder_1.ControllerHolder.WorldController.SetLoopMapStreamingBudgetEnabled(!1))
    }
    static _9M(o)
    {
        var e;
        !LoopTeleportVolumeController.c9M || "LoopTeleportVolume.LoopTeleport" !== o?.ClientReason && "LoopTeleportVolume.LoopTeleport.InVehicle" !== o?.ClientReason || (e = GlobalData_1.GlobalData.World)?.IsValid() && ("LoopTeleportVolume.LoopTeleport.InVehicle" === o?.ClientReason && Global_1.Global.BaseCharacter?.IsValid() && (Global_1.Global.BaseCharacter.D_GetTransformWithUpdate(), ControllerHolder_1.ControllerHolder.RoleTriggerController.UpdateTransform("LoopTeleportVolume.TeleportComplete")); o = UE.KismetSystemLibrary.GetConsoleVariableIntValue("wp.Runtime.ModifyStreamingUpdateInterval"), LoopTeleportVolumeController.f9M && 1 === o || (LoopTeleportVolumeController.C9M = o); LoopTeleportVolumeController.p9M = UE.KismetSystemLibrary.GetFrameCount() + LoopTeleportVolumeController.v9M, LoopTeleportVolumeController.f9M ??= TickSystem_1.TickSystem.Add(LoopTeleportVolumeController.y9M, "LoopTeleportVolume.RestoreStreamingUpdateInterval", 0, !0, 0, !0), LoopTeleportVolumeController.f9M) && UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.ModifyStreamingUpdateInterval 1")
    }
    static y9M(o)
    {
        UE.KismetSystemLibrary.GetFrameCount() > LoopTeleportVolumeController.p9M && LoopTeleportVolumeController.S9M()
    }
    static S9M()
    {
        var o = LoopTeleportVolumeController.f9M;
        o && (TickSystem_1.TickSystem.Remove(o.Id); LoopTeleportVolumeController.f9M = void 0; LoopTeleportVolumeController.p9M = 0n; 1 === UE.KismetSystemLibrary.GetConsoleVariableIntValue("wp.Runtime.ModifyStreamingUpdateInterval")) && (o = GlobalData_1.GlobalData.World, UE.KismetSystemLibrary.ExecuteConsoleCommand(o?.IsValid() ? o : void 0, "wp.Runtime.ModifyStreamingUpdateInterval " + LoopTeleportVolumeController.C9M))
    }
    static VqM()
    {
        LoopTeleportVolumeController.fXy?.IsValid() && LoopTeleportVolumeController.fXy.OnLoopTeleportVolumeRegistered.Remove(LoopTeleportVolumeController.C2y);
        LoopTeleportVolumeController.fXy = LoopTeleportVolumeController.o2y();
        var o = LoopTeleportVolumeController.fXy;
        if (o) return o.OnLoopTeleportVolumeRegistered.Remove(LoopTeleportVolumeController.C2y), o.OnLoopTeleportVolumeRegistered.Add(LoopTeleportVolumeController.C2y), o
    }
    static HqM()
    {
        LoopTeleportVolumeController.fXy?.IsValid() && LoopTeleportVolumeController.fXy.OnLoopTeleportVolumeRegistered.Remove(LoopTeleportVolumeController.C2y);
        LoopTeleportVolumeController.fXy = void 0
    }
    static pIS(o)
    {
        LoopTeleportVolumeController.c9M || (LoopTeleportVolumeController.c9M = !0, LoopTeleportVolumeController.u9M());
        var e = LoopTeleportVolumeController.Yky.get(o);
        return e || (e = new LoopVolumeRuntime(o), LoopTeleportVolumeController.LIS(e) ? (LoopTeleportVolumeController.Yky.set(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 循环 Volume runtime 初始化成功", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()], ["RuntimeCount", LoopTeleportVolumeController.Yky.size]), e) : void 0)
    }
    static LIS(o)
    {
        var e;
        l = o.Volume;
        return !(!l?.IsValid() || ((e = l.GetBoundsVolume())?.IsValid() ? (o.BoundsVolume = e, !LoopTeleportVolumeController.n2y(o) || (0 !== (e = l.GetVolumeId()) && (void 0 !== (o = LoopTeleportVolumeController._cS.get(e)) && o !== l ? Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] VolumeId 重复, 同一地图内应保持唯一, 请检查配置", ["VolumeId", e], ["已注册的 Actor";
o.GetName()], ["重复的 Actor";
l.GetName()]) : LoopTeleportVolumeController._cS.set(e, l)), 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] BoundsVolume 未设置或无效, 无法接管循环区域", ["Actor";
l.GetName()], ["VolumeId";
l.GetVolumeId()]), 1)))
    }
    static vIS(o, e)
    {
        var l = o.GetDynamicStreamingSource();
        l?.IsValid() ? (l.SetMasterEnabled(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 已应用循环 Volume 动态流送源开关", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()], ["Enabled", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] DynamicStreamingSource 无效, 无法应用流送源开关", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()])
    }
    static NqM(o, e, l, r)
    {
        e.SetEnabled(l), l || (e.Entered = !1), LoopTeleportVolumeController.vIS(o, l), LoopTeleportVolumeController.yIS(r)
    }
    static yIS(o)
    {
        let e = 0;
        for (var [, l] of LoopTeleportVolumeController.Yky) l.Enabled && l.Volume?.IsValid() && e++;
        var r = 0 < e;
        r ? (LoopTeleportVolumeController.ResumeTick(); LoopTeleportVolumeController.FqM = !0) : (LoopTeleportVolumeController.PauseTick(); LoopTeleportVolumeController.FqM = !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 已刷新 Tick 状态", ["Reason", o], ["TickEnabled", r], ["ActiveVolumeCount", e], ["RuntimeCount", LoopTeleportVolumeController.Yky.size])
    }
    static n2y(o)
    {
        var e, l;
        r = o.BoundsVolume;
        return !!r?.IsValid() && (e = (0, puerts_1.$ref)(void 0); l = (0, puerts_1.$ref)(void 0), r.D_GetActorBounds(!1, e, l), o.Center.FromUeVector((0, puerts_1.$unref)(e)), o.Extent.FromUeVector((0, puerts_1.$unref)(l)), o.Extent.X <= 0 || o.Extent.Y <= 0 || o.Extent.Z <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 区域尺寸无效", ["Actor", o.Volume.GetName()], ["VolumeId", o.Volume.GetVolumeId()], ["Extent", o.Extent]), !1) : ((r = o.Volume.GetBufferDistance()) < 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] BufferDistance 为负, 重置为 0", ["Actor", o.Volume.GetName()], ["VolumeId", o.Volume.GetVolumeId()], ["BufferDistance", r]); o.BufferDistance = 0) : o.BufferDistance = r, !0))
    }
    static Zky(o, e)
    {
        var l = !o.Volume.IsLoopAxisX() || Math.abs(e.X - o.Center.X) <= o.Extent.X;
        r = !o.Volume.IsLoopAxisY() || Math.abs(e.Y - o.Center.Y) <= o.Extent.Y;
        e = !o.Volume.IsLoopAxisZ() || Math.abs(e.Z - o.Center.Z) <= o.Extent.Z;
        return l && r && e
    }
    static e2y(o, e, l, r)
    {
        return e + l + r < o ? 1 : o < e - l - r ? -1 : 0
    }
    static t2y(o, e)
    {
        var l = o.Volume.IsLoopAxisX() ? LoopTeleportVolumeController.s2y(e.X, o.Center.X, o.Extent.X) : e.X;
        r = o.Volume.IsLoopAxisY() ? LoopTeleportVolumeController.s2y(e.Y, o.Center.Y, o.Extent.Y) : e.Y;
        o = o.Volume.IsLoopAxisZ() ? LoopTeleportVolumeController.s2y(e.Z, o.Center.Z, o.Extent.Z) : e.Z;
        return Vector_1.Vector.Create(l, r, o)
    }
    static s2y(o, e, l)
    {
        var r = 2 * l;
        return r <= 0 ? o : (e = e - l) + ((o - e) % r + r) % r
    }
    static i2y(o)
    {
        return Rotator_1.Rotator.Create(o.Pitch, o.Yaw, o.Roll)
    }
    static YSS(o, e, l)
    {
        l = l.GetComponent(259)?.VehicleMovement?.Velocity;
        l = l ? new UE.Vector(l.X, l.Y, l.Z) : void 0;
        ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
        {
            ClientReason: "LoopTeleportVolume.LoopTeleport.InVehicle",
            TargetPosition: o.ToUeVector(),
            TargetRotation: e,
            TargetSpeed: l,
            TeleportMode: 1,
            NeedRequestToServer: !1,
            NeedWaitStreaming: !1
        })
    }
    static zSS(o, e)
    {
        ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
        {
            ClientReason: "LoopTeleportVolume.LoopTeleport",
            TargetPosition: o.ToUeVector(),
            TargetRotation: e,
            TeleportMode: 1,
            KeepCameraRelativeRotation: !0,
            KeepSpeedRelativeRotation: !0,
            NeedRequestToServer: !1,
            NeedWaitStreaming: !1
        })
    }
    static XSS()
    {
        var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        o = o?.Valid ? o.Entity?.GetComponent(252) : void 0;
        if (!0 === o?.IsOnVehicle && "Motorcycle" === o.VehicleType) return o.VehicleEntity
    }
    static Jky(e)
    {
        var l = GlobalData_1.GlobalData.World;
        if (l)
        {
            var o = new UE.VectorDouble(e.Center.X, e.Center.Y, e.Center.Z);
            r = Rotator_1.Rotator.ZeroRotator;
            t = new UE.VectorDouble(e.Extent.X, e.Extent.Y, e.Extent.Z);
            p = (UE.KismetSystemLibrary.D_DrawDebugBox(l, o, t, LoopTeleportVolumeController._2y, r, 0, LoopTeleportVolumeController.u2y), e.Center.X - e.Extent.X);
            n = e.Center.X + e.Extent.X;
            u = e.Center.Y - e.Extent.Y;
            m = e.Center.Y + e.Extent.Y;
            L = e.Center.Z - e.Extent.Z;
            a = e.Center.Z + e.Extent.Z;
            i = LoopTeleportVolumeController.g8M(2 * e.Extent.X);
            for (let o = 1; o < i;
                ++o)
            {
                var C = p + 2 * e.Extent.X * o / i;
                LoopTeleportVolumeController.f8M(l, C, u, L, C, u, a, LoopTeleportVolumeController._2y), LoopTeleportVolumeController.f8M(l, C, m, L, C, m, a, LoopTeleportVolumeController._2y)
            }
            var V = LoopTeleportVolumeController.g8M(2 * e.Extent.Y);
            for (let o = 1; o < V;
                ++o)
            {
                var T = u + 2 * e.Extent.Y * o / V;
                LoopTeleportVolumeController.f8M(l, p, T, L, p, T, a, LoopTeleportVolumeController._2y), LoopTeleportVolumeController.f8M(l, n, T, L, n, T, a, LoopTeleportVolumeController._2y)
            }
            t = e.BufferDistance;
            if (0 < t)
            {
                var _ = new UE.VectorDouble(e.Extent.X + t, e.Extent.Y + t, e.Extent.Z + t);
                c = (UE.KismetSystemLibrary.D_DrawDebugBox(l, o, _, LoopTeleportVolumeController.c2y, r, 0, LoopTeleportVolumeController.u2y), e.Center.X - _.X);
                s = e.Center.X + _.X;
                d = e.Center.Y - _.Y;
                v = e.Center.Y + _.Y;
                g = e.Center.Z - _.Z;
                f = LoopTeleportVolumeController.g8M(2 * _.Z);
                for (let o = 1; o < f;
                    ++o)
                {
                    var E = g + 2 * _.Z * o / f;
                    LoopTeleportVolumeController.f8M(l, c, d, E, s, d, E, LoopTeleportVolumeController.c2y), LoopTeleportVolumeController.f8M(l, s, d, E, s, v, E, LoopTeleportVolumeController.c2y), LoopTeleportVolumeController.f8M(l, s, v, E, c, v, E, LoopTeleportVolumeController.c2y), LoopTeleportVolumeController.f8M(l, c, v, E, c, d, E, LoopTeleportVolumeController.c2y)
                }
            }
        }
    }
    static g8M(o)
    {
        var e;
        return o <= LoopTeleportVolumeController.C8M ? 1 : (e = Math.ceil(o / LoopTeleportVolumeController.p8M); o = Math.floor(o / LoopTeleportVolumeController.C8M), Math.min(o, Math.max(LoopTeleportVolumeController.v8M, e)))
    }
    static f8M(o, e, l, r, t, p, n, u)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(o, new UE.VectorDouble(e, l, r), new UE.VectorDouble(t, p, n), u, 0, LoopTeleportVolumeController.u2y)
    }
    static h2y(o, e, l)
    {
        var r, t;
        p = GlobalData_1.GlobalData.World;
        p && (l = UE.KismetMathLibrary.GetForwardVector(l.ToUeRotator()); r = LoopTeleportVolumeController.d2y; t = new UE.VectorDouble(o.X, o.Y, o.Z); o = new UE.VectorDouble(o.X + l.X * r, o.Y + l.Y * r, o.Z + l.Z * r), UE.KismetSystemLibrary.D_DrawDebugLine(p, t, o, LoopTeleportVolumeController.m2y, LoopTeleportVolumeController.g2y, LoopTeleportVolumeController.u2y); t = new UE.VectorDouble(e.X, e.Y, e.Z); o = new UE.VectorDouble(e.X + l.X * r, e.Y + l.Y * r, e.Z + l.Z * r), UE.KismetSystemLibrary.D_DrawDebugLine(p, t, o, LoopTeleportVolumeController.f2y, LoopTeleportVolumeController.g2y, LoopTeleportVolumeController.u2y))
    }
    static jqM()
    {
        LoopTeleportVolumeController.S9M(), LoopTeleportVolumeController.g9M(), LoopTeleportVolumeController.Zip();
        var o = LoopTeleportVolumeController.Yky.size;
        e = LoopTeleportVolumeController.ETM();
        LoopTeleportVolumeController.Yky.clear(), LoopTeleportVolumeController._cS.clear();
        LoopTeleportVolumeController.zky = 0;
        LoopTeleportVolumeController.FqM = !1, LoopTeleportVolumeController.PauseTick(), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 已重置循环 Volume 世界运行时状态, Tick 已暂停", ["RuntimeCountBeforeClear", o], ["EnabledVolumeBeforeClear", e?.GetName() ?? "None"])
    }
    static qFt()
    {
        LoopTeleportVolumeController.HqM(), LoopTeleportVolumeController.jqM(), LoopTeleportVolumeController.TIS.clear(), LoopTeleportVolumeController.h9M.clear()
    }
}(exports.LoopTeleportVolumeController = LoopTeleportVolumeController).Yky = new Map;
LoopTeleportVolumeController._cS = new Map;
LoopTeleportVolumeController.DebugDraw = !1;
LoopTeleportVolumeController.ITM = !0;
LoopTeleportVolumeController.a2y = 300;
LoopTeleportVolumeController.zky = 0;
LoopTeleportVolumeController.A2 = 1500;
LoopTeleportVolumeController._D = new Map;
LoopTeleportVolumeController.FqM = !1;
LoopTeleportVolumeController.fXy = void 0;
LoopTeleportVolumeController.c9M = !1;
LoopTeleportVolumeController.d9M = !1;
LoopTeleportVolumeController.m9M = !1;
LoopTeleportVolumeController.v9M = 4n;
LoopTeleportVolumeController.p9M = 0n;
LoopTeleportVolumeController.C9M = 4;
LoopTeleportVolumeController.f9M = void 0;
LoopTeleportVolumeController.TIS = new Map;
LoopTeleportVolumeController.h9M = new Map;
LoopTeleportVolumeController.bpr = () =>
{
    for (var [, o] of LoopTeleportVolumeController.Yky) o.Entered = !1
};
LoopTeleportVolumeController.SYi = () =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 收到 BeforeLoadMap, 开始清理旧世界运行时", ["RuntimeCountBeforeClear", LoopTeleportVolumeController.Yky.size], ["AwaitingFirstTick", LoopTeleportVolumeController.FqM]), LoopTeleportVolumeController.HqM(), LoopTeleportVolumeController.jqM()
};
LoopTeleportVolumeController.nye = () =>
{
    var o = LoopTeleportVolumeController.VqM();
    if (o)
    {
        var l = o.GetRegisteredLoopTeleportVolumes();
        for (let o = 0; e = l.Num(); o < e;
            ++o) LoopTeleportVolumeController.C2y(l.Get(o))
    }
};
LoopTeleportVolumeController.FWe = () =>
{
    LoopTeleportVolumeController.d9M = !0, LoopTeleportVolumeController.u9M()
};
LoopTeleportVolumeController.C2y = o =>
{
    o?.IsValid() && (LoopTeleportVolumeController.Yky.has(o) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] 收到循环 Volume 注册回调, runtime 已存在", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()], ["Enabled", LoopTeleportVolumeController.Yky.get(o).Enabled]) : LoopTeleportVolumeController.pIS(o))
};
LoopTeleportVolumeController.u2y = 10;
LoopTeleportVolumeController.v8M = 10;
LoopTeleportVolumeController.C8M = 100;
LoopTeleportVolumeController.p8M = 500;
LoopTeleportVolumeController.d2y = 500;
LoopTeleportVolumeController.g2y = 3;
LoopTeleportVolumeController._2y = new UE.LinearColor(0, 1, 0, 1);
LoopTeleportVolumeController.c2y = new UE.LinearColor(1, 1, 0, 1);
LoopTeleportVolumeController.m2y = new UE.LinearColor(0, .4, 1, 1);
LoopTeleportVolumeController.f2y = new UE.LinearColor(1, .2, .2, 1);
//# sourceMappingURL=LoopTeleportVolumeController.js.map
