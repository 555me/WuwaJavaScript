"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AirCurrentHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
Net_1 = require("../../../../../Core/Net/Net");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ICommon_1 = require("../../../../../UniverseEditor/Interface/ICommon");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
BulletController_1 = require("../../../../NewWorld/Bullet/BulletController");
CharacterUnifiedStateTypes_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
AreaFunctionTypes_1 = require("../AreaFunctionTypes");
var EAirCurrentState;
! function (t)
{
    t[t.Free = 0] = "Free";
    t[t.InWind = 1] = "InWind"
}(EAirCurrentState = EAirCurrentState ||
{});
const MIN_VALID_HEIGHT = -1e6;
class AirCurrentInstance
{
    constructor(t, e)
    {
        this.Lo = t;
        this.awi = e;
        this.Vx0 = Vector_1.Vector.Create(0, 0, 0);
        this.Hx0 = Vector_1.Vector.Create(0, 0, 0);
        this.jx0 = Vector_1.Vector.Create(0, 0, 0);
        this.$x0 = Transform_1.Transform.Create();
        this.Wx0 = Transform_1.Transform.Create();
        this.ac = EAirCurrentState.Free;
        this.Kx0 = 0;
        this.Qx0 = !1;
        this.Xx0 = 0;
        this.Yx0 = void 0;
        this.zx0 = !1;
        this.kCv = !1
    }
    OnEnter()
    {
        this.ac = EAirCurrentState.Free;
        this.zx0 = !1;
        this.kCv = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AirCurrent] OnEnter", ["functionId";
this.awi], ["currentAreaId", ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId ?? 0], ["sourceAreaId";
this.Rhv() ?? 0], ["ExitZ";
this.Lo.ExitEffectHeight], ["EnterZ";
this.Lo.EffectiveHeight], ["FallZ";
this.Lo.FallTeleportHeight], ["TopZ";
this.Lo.TopTeleportHeight ?? "n/a"], ["hasCharCfg", !!this.Lo.Character], ["hasMotorCfg", !!this.Lo.Motor])
    }
    Rhv()
    {
        var e = ModelManager_1.ModelManager.AreaModel?.AreaInfo?.AreaId;
        if (e)
        {
            let t = e;
            for (; 0 !== t;)
            {
                var r = ConfigManager_1.ConfigManager.AreaConfig?.GetAreaInfo(t);
                if (r?.FunctionIDs?.has(this.awi)) return t;
                t = r?.Father ?? 0
            }
        }
    }
    OnTick(t)
    {
        var e, r;
        i = (0, AreaFunctionTypes_1.getLocalRoleEntity)();
        i && (e = i.GetComponent(1)) && (e = e.ActorLocationProxy.Z; this.GCv(e) && this.qCv(); r = this.Jx0(i, e); this.Zx0(r, e); this.eB0(i))
    }
    OnLeave(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AirCurrent] OnLeave", ["functionId";
this.awi], ["reason", t], ["state", EAirCurrentState[this.ac]], ["hasBullet", 0 !== this.Kx0], ["motorWindOn";
this.Qx0]);
        this.tB0(t)
    }
    Jx0(t, e)
    {
        var r = this.Lo.TopTeleportHeight;
        if (e > this.Lo.FallTeleportHeight && (void 0 === r || e < r) && (this.zx0 = !1), void 0 !== r && r <= e) this.rB0();
        else if (!(e >= this.Lo.ExitEffectHeight))
        {
            if (e > this.Lo.EffectiveHeight) return this.ac === EAirCurrentState.InWind ? EAirCurrentState.InWind : EAirCurrentState.Free;
            if (e > this.Lo.FallTeleportHeight) return this.iB0(t) || this.Mmp(t) ? EAirCurrentState.InWind : EAirCurrentState.Free;
            this.rB0()
        }
        return EAirCurrentState.Free
    }
    Zx0(t, e)
    {
        t !== this.ac && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AirCurrent] Transit", ["functionId";
this.awi], ["from", EAirCurrentState[this.ac]], ["to", EAirCurrentState[t]], ["Z", e.toFixed(1)]); this.ac === EAirCurrentState.InWind && t === EAirCurrentState.Free && this.tB0("Transit"); this.ac = t)
    }
    eB0(t)
    {
        this.ac === EAirCurrentState.InWind && (this.Mmp(t) ? (this.oB0(); this.nB0(t)) : this.iB0(t) ? (this.sB0(); this.aB0(t)) : this.tB0("NoCarrierState"))
    }
    GCv(t)
    {
        return t > this.Lo.FallTeleportHeight && t <= this.Lo.EffectiveHeight
    }
    qCv()
    {
        this.kCv || (this.kCv = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "AirCurrent"))
    }
    iB0(t)
    {
        return !!this.Lo.Character && t.GetComponent(190)?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Glide
    }
    Mmp(t)
    {
        return !!this.Lo.Motor && !(!(t = t.GetComponent(247))?.IsDriver || "Motorcycle" !== t.VehicleType || !(t = t.VehicleEntity) || 5 !== t.GetComponent(271)?.MotorSubState)
    }
    aB0(e)
    {
        if (0 !== this.Kx0)
        {
            if (EntitySystem_1.EntitySystem.Get(this.Kx0)?.Valid) return;
            this.Kx0 = 0
        }
        var r = this.Lo.Character;
        if (r)
        {
            var i = BulletController_1.BulletController.GetSceneBulletOwner();
            if (i?.Valid && i.Entity)
            {
                e = e.GetComponent(1);
                if (e)
                {
                    let t;
                    r.Range && (this.Vx0.Set(r.Range.X ?? 0, r.Range.Y ?? 0, r.Range.Z ?? 0); t = this.Vx0);
                    this.Wx0.FromUeTransform(e.ActorTransform), r.Offset && (this.Hx0.Set(r.Offset.X ?? 0, r.Offset.Y ?? 0, r.Offset.Z ?? 0); this.Wx0.TransformPositionNoScale(this.Hx0; this.jx0); this.Wx0.SetLocation(this.jx0));
                    var n, o;
                    i = BulletController_1.BulletController.CreateBulletCustomTarget(i.Entity, r.BulletId.toString(); this.Wx0.ToUeTransform(), t ?
                    {
                        Size: t
                    } : void 0);
                    i ? (this.Kx0 = i.Id, (n = i.GetComponent(184)?.Owner)?.IsValid() && e.Owner ? ((o = BulletController_1.BulletController.GetActionCenter().CreateBulletActionInfo(14)).IsParentActor = !0; o.Actor = e.Owner; o.LocationRule = 1; o.RotationRule = 1; o.ScaleRule = 1; o.WeldSimulatedBodies = !1, BulletController_1.BulletController.GetActionRunner().AddAction(i.GetBulletInfo(), o)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] EnsureWindBullet AttachActor 跳过(bulletActor 或 playerActor 无效)", ["bulletEntityId", i.Id], ["hasBulletActor", !!n?.IsValid()], ["hasPlayerActor", !!e.Owner])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] 风场子弹创建失败", ["bulletId", r.BulletId])
                }
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] SceneBulletOwner 不可用,本次跳过", ["functionId";
this.awi])
        }
    }
    oB0()
    {
        0 !== this.Kx0 && (BulletController_1.BulletController.DestroyBullet(this.Kx0, !1); this.Kx0 = 0)
    }
    nB0(t)
    {
        var e, r, i, n;
        this.Qx0 || (e = this.Lo.Motor) && (t = t.GetComponent(247)?.VehicleEntity) && (r = t.GetComponent(283)) && (i = t.GetComponent(1)?.Owner?.D_GetTransform()) && (this.$x0.FromUeTransform(i); this.$x0.GetLocation().Z = this.Lo.FallTeleportHeight; i = this.$x0.ToUeTransform(); n = {
            Type: 0,
            Direction: e.Direction,
            Offset: e.Offset,
            WindFieldDepth: e.WindFieldDepth,
            MaxAdditionalSpeed: e.MaxAdditionalSpeed,
            SpeedCurve: e.SpeedCurve,
            SpeedTolerance: e.SpeedTolerance
        }, r.StartWindField(t.Id, i, n); this.Qx0 = !0; this.Xx0 = t.Id; this.Yx0 = r, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Area", 101, "[AirCurrent] EnsureMotorWindField StartWindField", ["functionId";
this.awi], ["motorEntityId", t.Id], ["depth", n.WindFieldDepth], ["maxAddSpeed", e.MaxAdditionalSpeed])
    }
    sB0()
    {
        var t;
        this.Qx0 && ((t = this.Yx0)?.Valid && t.EndWindField(this.Xx0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AirCurrent] RemoveMotorWindField EndWindField", ["functionId";
this.awi], ["motorEntityId";
this.Xx0], ["windCompValid", !!t?.Valid]); this.Qx0 = !1; this.Xx0 = 0; this.Yx0 = void 0)
    }
    rB0()
    {
        var t;
        this.zx0 || (this.zx0 = !0; t = (0, AreaFunctionTypes_1.getLocalRoleEntity)()?.GetComponent(1)?.ActorLocationProxy.Z, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AirCurrent] RequestTeleport 发起拉回请求", ["functionId";
this.awi], ["playerZ", t?.toFixed(1) ?? "n/a"], ["fallZ";
this.Lo.FallTeleportHeight], ["topZ";
this.Lo.TopTeleportHeight ?? "n/a"]), (t = Protocol_1.Aki.Protocol.ECs.create()).x9n = Protocol_1.Aki.Protocol.v4s.Proto_StrongWindField; t.s90 = this.Lo.FallTeleportTransitionConfigId, Net_1.Net.Call(15466, t; t =>
        {
            t = t?.Q4n;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Area", 101, "[AirCurrent] RequestTeleport 回包", ["functionId";
this.awi], ["errorCode", t ?? "undefined"]), void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] RequestTeleport 回包为空", ["functionId";
this.awi]) : t !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && t !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t, 21402)
        }))
    }
    tB0(t)
    {
        (0 !== this.Kx0 || this.Qx0) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Area", 101, "[AirCurrent] LeaveInWind", ["reason", t]);
        this.oB0();
        this.sB0()
    }
}
class AirCurrentHandler
{
    constructor()
    {
        this.Type = ICommon_1.EAreaFunctionType.AirCurrent
    }
    Create(t, e)
    {
        if (Math.min(t.FallTeleportHeight, t.EffectiveHeight, t.ExitEffectHeight) < MIN_VALID_HEIGHT) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] 配置非法:高度不能低于 MIN_VALID_HEIGHT", ["functionId", e], ["minHeight", MIN_VALID_HEIGHT]);
        else if (t.EffectiveHeight >= t.ExitEffectHeight) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] 配置非法:EffectiveHeight 必须小于 ExitEffectHeight", ["functionId", e]);
        else if (t.FallTeleportHeight >= t.EffectiveHeight) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] 配置非法:FallTeleportHeight 必须小于 EffectiveHeight", ["functionId", e]);
        else
        {
            if (!(void 0 !== t.TopTeleportHeight && t.TopTeleportHeight <= t.ExitEffectHeight)) return new AirCurrentInstance(t, e);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 101, "[AirCurrent] 配置非法:TopTeleportHeight 必须大于 ExitEffectHeight", ["functionId", e])
        }
    }
}
exports.AirCurrentHandler = AirCurrentHandler;
//# sourceMappingURL=AirCurrentHandler.js.map
