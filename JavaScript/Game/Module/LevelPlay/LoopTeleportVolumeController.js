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
    static SetDebugDraw(o)
    {
        LoopTeleportVolumeController.DebugDraw = o
    }
    static GetVolumeById(o)
    {
        return LoopTeleportVolumeController.kiS.get(o)
    }
    static SetVolumeEnabled(o, e)
    {
        var r;
        o?.IsValid() ? !(r = LoopTeleportVolumeController.BdS(o)) || e && !LoopTeleportVolumeController.yrM(o) || (r.SetEnabled(e), e || (r.Entered = !1), LoopTeleportVolumeController.kdS(o, e), LoopTeleportVolumeController.GdS(), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] SetVolumeEnabled 已切换循环 Volume 开关", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()], ["Enabled", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] SetVolumeEnabled 传入的 Volume 无效")
    }
    static yrM(o)
    {
        var e = LoopTeleportVolumeController.SrM();
        return void 0 === e || e === o || (Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 已存在启用中的循环 Volume, 禁止同时开启多个, 拒绝本次开启", ["请求开启的 Actor";
o.GetName()], ["请求开启的 VolumeId";
o.GetVolumeId()], ["已启用的 Actor";
e.GetName()], ["已启用的 VolumeId";
e.GetVolumeId()]), !1)
    }
    static SrM()
    {
        for (var [, o] of LoopTeleportVolumeController.jby)
            if (o.Enabled && o.Volume?.IsValid()) return o.Volume
    }
    static IsFeatureEnabled()
    {
        return LoopTeleportVolumeController.MrM
    }
    static SetFeatureEnabled(o)
    {
        LoopTeleportVolumeController.MrM = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 80, "[LoopTeleportVolumeController] SetFeatureEnabled 已切换循环传送功能开关", ["Enabled", o])
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, LoopTeleportVolumeController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, LoopTeleportVolumeController.bpr), LoopTeleportVolumeController.PauseTick(), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, LoopTeleportVolumeController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, LoopTeleportVolumeController.bpr), LoopTeleportVolumeController.qFt(), !0
    }
    static OnTick(r)
    {
        if (LoopTeleportVolumeController.MrM && !ModelManager_1.ModelManager.TeleportModel.IsTeleport && 0 !== LoopTeleportVolumeController.jby.size)
        {
            var l = LoopTeleportVolumeController.LuS();
            t = l ? l.GetComponent(255) : Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (t?.Valid)
            {
                t.ResetLocationCachedTime();
                var p, n, u, a;
                i = t.ActorLocationProxy;
                t = t.ActorRotationProxy;
                m = (0 < LoopTeleportVolumeController.$by && (LoopTeleportVolumeController.$by -= r), LoopTeleportVolumeController.$by <= 0);
                let o = 0;
                e = void 0;
                for ([, p] of LoopTeleportVolumeController.jby) p.Volume?.IsValid() && p.Enabled && (LoopTeleportVolumeController.DebugDraw && LoopTeleportVolumeController.Wby(p), LoopTeleportVolumeController.Kby(p, i) && (o++; p.Entered = !0), m) && void 0 === e && p.Entered && (n = p.Volume.IsLoopAxisX() ? LoopTeleportVolumeController.Qby(i.X, p.Center.X, p.Extent.X, p.BufferDistance) : 0; u = p.Volume.IsLoopAxisY() ? LoopTeleportVolumeController.Qby(i.Y, p.Center.Y, p.Extent.Y, p.BufferDistance) : 0; a = p.Volume.IsLoopAxisZ() ? LoopTeleportVolumeController.Qby(i.Z, p.Center.Z, p.Extent.Z, p.BufferDistance) : 0; 0 === n && 0 === u && 0 === a || (e = p));
                1 < o && Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 玩家同时处于多个循环 Volume 内, 约定各循环区域应互不相交, 请检查场景摆放", ["同时处于的 Volume 数量", o]), void 0 !== e && (r = LoopTeleportVolumeController.Xby(e, i); t = LoopTeleportVolumeController.Yby(t), LoopTeleportVolumeController.$by = LoopTeleportVolumeController.tPy, LoopTeleportVolumeController.DebugDraw && LoopTeleportVolumeController.iPy(i, r, t), l ? LoopTeleportVolumeController.wuS(r, t, l) : LoopTeleportVolumeController.buS(r, t), LoopTeleportVolumeController.OdS(e.Volume.GetVolumeId(), r))
            }
        }
    }
    static OdS(e, o)
    {
        if (0 !== e)
        {
            const r = LoopTeleportVolumeFunctionByVolumeId_1.configLoopTeleportVolumeFunctionByVolumeId.GetConfigList(e);
            if (r && 0 !== r.length)
            {
                const l = Vector_1.Vector.Create(o.X, o.Y, o.Z);
                o = new Protocol_1.Aki.Protocol.IuS;
                o.hdS = e, Net_1.Net.Call(17374, o; o =>
                {
                    o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 循环传送功能请求返回错误码", ["VolumeId", e], ["ErrorCode", o.Q4n], ["ResponseMessageId", 18393]) : LoopTeleportVolumeController.qdS(o.ldS, r, l) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 循环传送功能请求无响应", ["VolumeId", e])
                })
            }
        }
    }
    static qdS(o, e, r)
    {
        if (o && 0 !== o.length)
            for (const p of e)
            {
                var l;
                t = p.Id;
                o.includes(t) && (l = p.ClientLogic) && (l = LoopTeleportVolumeController.FdS(l, t)) && 0 !== l.length && LoopTeleportVolumeController.NdS(l, r, t)
            }
    }
    static FdS(o, e)
    {
        var r = LoopTeleportVolumeController.VdS.get(e);
        if (r) return r;
        try
        {
            var l = JSON.parse(o);
            return LoopTeleportVolumeController.VdS.set(e, l), l
        }
        catch (o)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] ClientLogic JSON 解析失败", ["FunctionId", e], ["Error", o instanceof Error ? o.message : String(o)])
        }
    }
    static NdS(o, e, r)
    {
        for (const l of o) "PlayEffect" === l.Type ? LoopTeleportVolumeController.HdS(l.EffectConfig, e, r) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] 未支持的客户端逻辑类型, 已忽略", ["FunctionId", r], ["Type", l.Type])
    }
    static HdS(o, e, r)
    {
        var l = o.Path;
        if (l) switch (o.Type)
        {
            case "ScreenEffect":
                ModelManager_1.ModelManager.ScreenEffectModel?.PlayScreenEffect(l);
                break;
            case "MpcEffect":
                var t = Transform_1.Transform.Create(Quat_1.Quat.IdentityProxy, Vector_1.Vector.Create(e.X, e.Y, e.Z), Vector_1.Vector.OneVectorProxy);
                EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t.ToUeTransform(), l, "[LoopTeleportVolumeController.PlayEffect]", void 0, 3);
                break;
            default:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] 未支持的特效类型, 已忽略", ["FunctionId", r], ["EffectType", o.Type])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] 特效路径为空, 跳过播放", ["FunctionId", r], ["EffectType", o.Type])
    }
    static Jby()
    {
        var o = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(Global_1.Global.BaseCharacter, UE.KuroLevelPlaySubsystem.StaticClass());
        return o?.IsValid() ? o : void 0
    }
    static BdS(o)
    {
        var e = LoopTeleportVolumeController.jby.get(o);
        return e || (e = new LoopVolumeRuntime(o), LoopTeleportVolumeController.jdS(e) ? (LoopTeleportVolumeController.jby.set(o, e), e) : void 0)
    }
    static jdS(o)
    {
        var e;
        r = o.Volume;
        return !(!r?.IsValid() || ((e = r.GetBoundsVolume())?.IsValid() ? (o.BoundsVolume = e, !LoopTeleportVolumeController.Zby(o) || (0 !== (e = r.GetVolumeId()) && (void 0 !== (o = LoopTeleportVolumeController.kiS.get(e)) && o !== r ? Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] VolumeId 重复, 保留先注册的 Volume, 请检查配置", ["VolumeId", e], ["保留的 Actor";
o.GetName()], ["忽略的 Actor";
r.GetName()]) : LoopTeleportVolumeController.kiS.set(e, r)), 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] BoundsVolume 未设置或无效, 无法接管循环区域", ["Actor";
r.GetName()], ["VolumeId";
r.GetVolumeId()]), 1)))
    }
    static kdS(o, e)
    {
        var r = o.GetDynamicStreamingSource();
        r?.IsValid() ? r.SetMasterEnabled(e) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] DynamicStreamingSource 无效, 无法应用流送源开关", ["Actor";
o.GetName()], ["VolumeId";
o.GetVolumeId()])
    }
    static GdS()
    {
        let o = !1;
        for (var [, e] of LoopTeleportVolumeController.jby)
            if (e.Enabled && e.Volume?.IsValid())
            {
                o = !0;
                break
            } o ? LoopTeleportVolumeController.ResumeTick() : LoopTeleportVolumeController.PauseTick()
    }
    static Zby(o)
    {
        var e, r;
        l = o.BoundsVolume;
        return !!l?.IsValid() && (e = (0, puerts_1.$ref)(void 0); r = (0, puerts_1.$ref)(void 0), l.D_GetActorBounds(!1, e, r), o.Center.FromUeVector((0, puerts_1.$unref)(e)), o.Extent.FromUeVector((0, puerts_1.$unref)(r)), o.Extent.X <= 0 || o.Extent.Y <= 0 || o.Extent.Z <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("World", 80, "[LoopTeleportVolumeController] 区域尺寸无效", ["Actor", o.Volume.GetName()], ["VolumeId", o.Volume.GetVolumeId()], ["Extent", o.Extent]), !1) : ((l = o.Volume.GetBufferDistance()) < 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("World", 80, "[LoopTeleportVolumeController] BufferDistance 为负, 重置为 0", ["Actor", o.Volume.GetName()], ["VolumeId", o.Volume.GetVolumeId()], ["BufferDistance", l]); o.BufferDistance = 0) : o.BufferDistance = l, !0))
    }
    static Kby(o, e)
    {
        var r = !o.Volume.IsLoopAxisX() || Math.abs(e.X - o.Center.X) <= o.Extent.X;
        l = !o.Volume.IsLoopAxisY() || Math.abs(e.Y - o.Center.Y) <= o.Extent.Y;
        e = !o.Volume.IsLoopAxisZ() || Math.abs(e.Z - o.Center.Z) <= o.Extent.Z;
        return r && l && e
    }
    static Qby(o, e, r, l)
    {
        return e + r + l < o ? 1 : o < e - r - l ? -1 : 0
    }
    static Xby(o, e)
    {
        var r = o.Volume.IsLoopAxisX() ? LoopTeleportVolumeController.ePy(e.X, o.Center.X, o.Extent.X) : e.X;
        l = o.Volume.IsLoopAxisY() ? LoopTeleportVolumeController.ePy(e.Y, o.Center.Y, o.Extent.Y) : e.Y;
        o = o.Volume.IsLoopAxisZ() ? LoopTeleportVolumeController.ePy(e.Z, o.Center.Z, o.Extent.Z) : e.Z;
        return Vector_1.Vector.Create(r, l, o)
    }
    static ePy(o, e, r)
    {
        var l = 2 * r;
        return l <= 0 ? o : (e = e - r) + ((o - e) % l + l) % l
    }
    static Yby(o)
    {
        return Rotator_1.Rotator.Create(o.Pitch, o.Yaw, o.Roll)
    }
    static wuS(o, e, r)
    {
        r = r.GetComponent(257)?.VehicleMovement?.Velocity;
        r = r ? new UE.Vector(r.X, r.Y, r.Z) : void 0;
        ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
        {
            ClientReason: "LoopTeleportVolume.LoopTeleport.InVehicle",
            TargetPosition: o.ToUeVector(),
            TargetRotation: e,
            TargetSpeed: r,
            TeleportMode: 1,
            NeedRequestToServer: !1,
            NeedWaitStreaming: !1
        })
    }
    static buS(o, e)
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
    static LuS()
    {
        var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        o = o?.Valid ? o.Entity?.GetComponent(250) : void 0;
        if (!0 === o?.IsOnVehicle && "Motorcycle" === o.VehicleType) return o.VehicleEntity
    }
    static Wby(o)
    {
        var e, r, l;
        t = GlobalData_1.GlobalData.World;
        t && (e = new UE.VectorDouble(o.Center.X, o.Center.Y, o.Center.Z); r = Rotator_1.Rotator.ZeroRotator; l = new UE.VectorDouble(o.Extent.X, o.Extent.Y, o.Extent.Z), UE.KismetSystemLibrary.D_DrawDebugBox(t, e, l, LoopTeleportVolumeController.oPy, r, 0, LoopTeleportVolumeController.nPy), 0 < (l = o.BufferDistance)) && (o = new UE.VectorDouble(o.Extent.X + l, o.Extent.Y + l, o.Extent.Z + l), UE.KismetSystemLibrary.D_DrawDebugBox(t, e, o, LoopTeleportVolumeController.sPy, r, 0, LoopTeleportVolumeController.nPy))
    }
    static iPy(o, e, r)
    {
        var l, t;
        p = GlobalData_1.GlobalData.World;
        p && (r = UE.KismetMathLibrary.GetForwardVector(r.ToUeRotator()); l = LoopTeleportVolumeController.aPy; t = new UE.VectorDouble(o.X, o.Y, o.Z); o = new UE.VectorDouble(o.X + r.X * l, o.Y + r.Y * l, o.Z + r.Z * l), UE.KismetSystemLibrary.D_DrawDebugLine(p, t, o, LoopTeleportVolumeController.hPy, LoopTeleportVolumeController.lPy, LoopTeleportVolumeController.nPy); t = new UE.VectorDouble(e.X, e.Y, e.Z); o = new UE.VectorDouble(e.X + r.X * l, e.Y + r.Y * l, e.Z + r.Z * l), UE.KismetSystemLibrary.D_DrawDebugLine(p, t, o, LoopTeleportVolumeController._Py, LoopTeleportVolumeController.lPy, LoopTeleportVolumeController.nPy))
    }
    static qFt()
    {
        LoopTeleportVolumeController.Jby()?.OnLoopTeleportVolumeRegistered.Clear(), LoopTeleportVolumeController.jby.clear(), LoopTeleportVolumeController.kiS.clear(), LoopTeleportVolumeController.VdS.clear(), LoopTeleportVolumeController.$by = 0, LoopTeleportVolumeController.PauseTick()
    }
}(exports.LoopTeleportVolumeController = LoopTeleportVolumeController).jby = new Map;
LoopTeleportVolumeController.kiS = new Map;
LoopTeleportVolumeController.DebugDraw = !1;
LoopTeleportVolumeController.MrM = !0;
LoopTeleportVolumeController.tPy = 300, LoopTeleportVolumeController.$by = 0;
LoopTeleportVolumeController.VdS = new Map;
LoopTeleportVolumeController.bpr = () =>
{
    for (var [, o] of LoopTeleportVolumeController.jby) o.Entered = !1
};
LoopTeleportVolumeController.nye = () =>
{
    LoopTeleportVolumeController.qFt();
    var o = LoopTeleportVolumeController.Jby();
    if (o)
    {
        o.OnLoopTeleportVolumeRegistered.Clear(), o.OnLoopTeleportVolumeRegistered.Add(LoopTeleportVolumeController.uPy);
        var r = o.GetRegisteredLoopTeleportVolumes();
        for (let o = 0; e = r.Num(); o < e;
            ++o) LoopTeleportVolumeController.uPy(r.Get(o))
    }
};
LoopTeleportVolumeController.uPy = o =>
{
    !o?.IsValid() || LoopTeleportVolumeController.jby.has(o) || LoopTeleportVolumeController.BdS(o)
};
LoopTeleportVolumeController.nPy = 10;
LoopTeleportVolumeController.aPy = 500;
LoopTeleportVolumeController.lPy = 3;
LoopTeleportVolumeController.oPy = new UE.LinearColor(0, 1, 0, 1);
LoopTeleportVolumeController.sPy = new UE.LinearColor(1, 1, 0, 1);
LoopTeleportVolumeController.hPy = new UE.LinearColor(0, .4, 1, 1);
LoopTeleportVolumeController._Py = new UE.LinearColor(1, .2, .2, 1);
//# sourceMappingURL=LoopTeleportVolumeController.js.map
