"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairMonitor = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
Global_1 = require("../../../../../../Global");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
RoleTriggerController_1 = require("../../../../Role/RoleTriggerController");
ChairSummonEvaluator_1 = require("./ChairSummonEvaluator");
DISTANCE_CHECK_INTERVAL_MS = 500;
MAX_OVERLAP_OCCUPANT_COUNT = 10;
class ChairMonitor
{
    constructor(t, i, e)
    {
        this.cHM = void 0;
        this.dHM = void 0;
        this.mHM = 0;
        this.EWM = 0;
        this.gHM = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.fHM = void 0;
        this.CHM = void 0;
        this.IWM = new Map;
        this.pHM = void 0;
        this.TWM = void 0;
        this.RWM = void 0;
        this.vHM = !1;
        this.SHM = void 0;
        this.etn = (t, i, e, r, s, o) =>
        {
            var h = this.A$M(i);
            this.U$M("BeginOverlap", i, e, h), h && i && this.wWM(i)
        };
        this.itn = (t, i, e, r) =>
        {
            this.cHM.Valid && i && (this.U$M("EndOverlap", i, e; this.A$M(i)); this.LWM(i))
        };
        this.cHM = t;
        this.dHM = i;
        this.mHM = e
    }
    static Create(t, i, e, r)
    {
        t = new ChairMonitor(t, e, r);
        return t.AU(i), t
    }
    AU(t)
    {
        this.EWM = t.OverlapDuration, t.EnableOverlapCheck && this.MHM(t), t.EnableTickGroundCheck && this.EHM(t);
        this.IHM(t);
        this.PWM(t)
    }
    Dispose()
    {
        this.THM();
        this.RHM();
        this.bWM();
        this.DWM();
        var t = this.pHM;
        t?.IsValid() && (t.OnComponentBeginOverlap.Remove(this.etn), t.OnComponentEndOverlap.Remove(this.itn), t.K2_DestroyComponent(t));
        this.pHM = void 0;
        this.gHM.Dispose()
    }
    MHM(t)
    {
        var i = this.cHM.GetComponent(1)?.Owner;
        if (i?.IsValid())
        {
            const h = i.D_AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransformDouble, !1);
            h?.IsValid() ? (h.SetHiddenInGame(!0); h.SetMobility(2); h.SetCollisionProfileName(t.OverlapProfileName, !1); h.SetGenerateOverlapEvents(!0), h.IgnoreActorWhenMoving(i, !0), h.D_SetBoxExtent(new UE.VectorDouble(t.BoxHalfSizeX, t.BoxHalfSizeY, t.BoxHalfSizeZ), !1), h.D_K2_SetRelativeLocation(new UE.VectorDouble(0, 0, t.BoxCenterOffsetZ), !1, void 0, !1), h.OnComponentBeginOverlap.Add(this.etn), h.OnComponentEndOverlap.Add(this.itn); this.pHM = h, TimerSystem_1.TimerSystem.Next(() =>
            {
                if (this.cHM.Valid && this.pHM === h && h.IsValid())
                {
                    var t = (0, puerts_1.$ref)(void 0);
                    i = (0, puerts_1.$ref)(void 0);
                    e = (UE.KuroCollisionLibrary.GetOverlappingComponents(h, t, i), (0, puerts_1.$unref)(t));
                    if (e)
                        for (let t = 0; t < e.Num(); t++)
                        {
                            var r = e.Get(t);
                            s = r?.GetOwner();
                            o = this.A$M(s);
                            this.U$M("InitialOverlap", s, r, o), o && s && this.wWM(s)
                        }
                }
            })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 创建 overlap 检测 Box 失败")
        }
    }
    wWM(t)
    {
        var i;
        this.IWM.has(t) || (this.IWM.size >= MAX_OVERLAP_OCCUPANT_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairMonitor] 占用空间非玩家 Actor 数量超过上限, 不再创建驻留计时器", ["Max", MAX_OVERLAP_OCCUPANT_COUNT], ["Actor", t], ["ActorName";
t.GetName()]) : this.EWM <= 0 ? (this.IWM.set(t, void 0); this.dHM.SetChairSpaceOccupied(this.cHM, !0, t, t); this.dHM.ExitSitDownDueToOverlap()) : (i = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.IWM.has(t) && (this.AWM(t) ? (this.IWM.set(t, void 0); this.dHM.SetChairSpaceOccupied(this.cHM, !0, t, t); this.dHM.ExitSitDownDueToOverlap()) : (this.UWM(t); this.dHM.SetChairSpaceOccupied(this.cHM; this.BWM(), t; this.JWM())))
        }; this.EWM)) ? this.IWM.set(t, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 驻留过滤定时器创建失败, 该 Actor 退化为立即判定占用", ["OverlapDuration";
this.EWM]); this.IWM.set(t, void 0); this.dHM.SetChairSpaceOccupied(this.cHM, !0, t, t); this.dHM.ExitSitDownDueToOverlap()))
    }
    LWM(t)
    {
        !this.IWM.has(t) || this.AWM(t) || (this.UWM(t); this.dHM.SetChairSpaceOccupied(this.cHM; this.BWM(), t; this.JWM()))
    }
    UWM(t)
    {
        var i = this.IWM.get(t);
        i && TimerSystem_1.TimerSystem.Remove(i);
        this.IWM.delete(t)
    }
    BWM()
    {
        for (const t of this.IWM.values())
            if (void 0 === t) return !0;
        return !1
    }
    JWM()
    {
        for (var [t, i] of this.IWM)
            if (void 0 === i) return t
    }
    DWM()
    {
        for (const t of this.IWM.values()) t && TimerSystem_1.TimerSystem.Remove(t);
        this.IWM.clear()
    }
    A$M(t)
    {
        return !(!t || !this.cHM.Valid || this.yHM(t) || !0 === (t = this.ftn(t))?.Valid && (t === this.cHM || (t = t.GetComponent(0)) && (t.IsRole() || t.IsPlayer())))
    }
    U$M(t, i, e, r)
    {
        var s, o, h, a, n;
        i && (s = this.ZWM(e); o = this.eKM(e); h = e?.D_GetComponentBounds(); a = this.pHM?.IsValid() ? this.pHM : void 0; n = this.ZWM(a), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 椅子占用空间 overlap", ["Phase", t], ["IsOccupant", r], ["ChairId";
this.cHM.Id], ["Actor", i], ["ActorName";
i.GetName()], ["ActorClass";
i.GetClass().GetName()], ["Component", e], ["ComponentName", e?.GetName()], ["Shape", o], ["Bounds", h], ["BoundsBoxExtent", h?.BoxExtent], ["BoundsSphereRadius", h?.SphereRadius], ["CollisionEnabled", e ? e.GetCollisionEnabled() : 0], ["CollisionObjectType", e ? e.GetCollisionObjectType() : 33], ["BlockChannels", s.Block.join(",")], ["OverlapChannels", s.Overlap.join(",")], ["IgnoreChannels", s.Ignore.join(",")], ["Box", a], ["BoxName", a?.GetName()], ["BoxCollisionEnabled", a ? a.GetCollisionEnabled() : 0], ["BoxCollisionObjectType", a ? a.GetCollisionObjectType() : 33], ["BoxBlockChannels", n.Block.join(",")], ["BoxOverlapChannels", n.Overlap.join(",")], ["BoxIgnoreChannels", n.Ignore.join(",")])
    }
    ZWM(i)
    {
        var e = [];
        r = [];
        s = [];
        if (i)
            for (let t = 0; t < 33;
                ++t)
            {
                var o = t;
                h = t.toString();
                switch (i.GetCollisionResponseToChannel(o))
                {
                    case 2:
                        e.push(h);
                        break;
                    case 1:
                        r.push(h);
                        break;
                    case 0:
                        s.push(h)
                }
            }
        return {
            Block: e,
            Overlap: r,
            Ignore: s
        }
    }
    eKM(t)
    {
        var i;
        return t instanceof UE.CapsuleComponent ? `Capsule(HalfHeight=${t.GetScaledCapsuleHalfHeight()};
Radius=${t.GetScaledCapsuleRadius()})` : t instanceof UE.BoxComponent ? `Box(Extent=X=${(i=t.GetScaledBoxExtent()).X} Y=${i.Y} Z=${i.Z})` : t instanceof UE.SphereComponent ? `Sphere(Radius=${t.GetScaledSphereRadius()})` : "None"
    }
    AWM(i)
    {
        var t = this.pHM;
        if (t?.IsValid())
        {
            var e = (0, puerts_1.$ref)(void 0);
            r = (t.GetOverlappingActors(e), (0, puerts_1.$unref)(e));
            if (r)
                for (let t = 0; t < r.Num(); t++)
                    if (r.Get(t) === i) return !0
        }
        return !1
    }
    ftn(t)
    {
        var i = RoleTriggerController_1.RoleTriggerController.GetMyRoleTriggerOrUndefined();
        return i && t === i ? !0 === Global_1.Global.BaseCharacter?.IsValid() ? ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId)?.Entity : void 0 : ModelManager_1.ModelManager.CreatureModel.GetEntityByChildActor(t)?.Entity
    }
    yHM(i)
    {
        var e = this.cHM.GetComponent(1)?.Owner;
        if (e?.IsValid())
        {
            if (i === e) return !0;
            let t = i.GetAttachParentActor();
            for (; t;)
            {
                if (t === e) return !0;
                t = t.GetAttachParentActor()
            }
            var r = this.cHM.GetComponent(224)?.GetAllActorsInSceneInteractionLevel();
            if (r)
                for (let t = 0; t < r.Num(); t++)
                    if (r.Get(t) === i) return !0
        }
        return !1
    }
    EHM(i)
    {
        i.TickGroundCheckIntervalMs <= 0 || (this.SHM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            var t;
            this.cHM.Valid && !this.vHM && (t = this.gHM.EvaluateTickGroundCheck(this.cHM, i)) && (this.vHM = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] Tick 地检失败, 召回椅子", ["FailReason", t]); this.dHM.RecallChairDueToTickGroundCheck())
        }, i.TickGroundCheckIntervalMs); this.SHM) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] Tick 地检定时器创建失败, 检测未启用", ["IntervalMs", i.TickGroundCheckIntervalMs])
    }
    THM()
    {
        this.SHM && (TimerSystem_1.TimerSystem.Remove(this.SHM); this.SHM = void 0);
        this.vHM = !1
    }
    IHM(t)
    {
        this.fHM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.cHM.Valid && this.Yqr(t)
        }, DISTANCE_CHECK_INTERVAL_MS)
    }
    RHM()
    {
        this.wHM();
        this.fHM && (TimerSystem_1.TimerSystem.Remove(this.fHM); this.fHM = void 0)
    }
    Yqr(t)
    {
        var i = this.cHM.GetComponent(1);
        e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        r = e?.GetComponent(1);
        if (i && r)
        {
            const s = Vector_1.Vector.DistSquared(i.ActorLocationProxy, r.ActorLocationProxy);
            i = s <= t.HideDistanceSquared;
            r = e?.GetComponent(31);
            e = !0 === r?.IsSitDown && r.Chair === this.cHM;
            if (i || e) this.wHM();
            else if (!this.CHM)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 离开范围, 启动隐藏计时", ["Distance", Math.sqrt(s)]);
                const o = TimerSystem_1.TimerSystem.Delay(() =>
                {
                    this.CHM === o && (this.CHM = void 0);
                    this.cHM.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 离开范围计时结束, 隐藏椅子", ["Distance", Math.sqrt(s)]); this.dHM.HideChairDueToLeaveRange(this.cHM; this.mHM))
                }, t.HideDelayMs);
                this.CHM = o
            }
        }
    }
    wHM()
    {
        this.CHM && (TimerSystem_1.TimerSystem.Remove(this.CHM); this.CHM = void 0)
    }
    PWM(t)
    {
        !t.EnableTickCheckPlayerMovement || t.TickPlayerMoveCheckIntervalMs <= 0 || (this.TWM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.cHM.Valid && this.xWM(t)
        }, t.TickPlayerMoveCheckIntervalMs); this.TWM) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 玩家位移检测定时器创建失败, 检测未启用", ["IntervalMs", t.TickPlayerMoveCheckIntervalMs])
    }
    bWM()
    {
        this.RWM = void 0;
        this.TWM && (TimerSystem_1.TimerSystem.Remove(this.TWM); this.TWM = void 0)
    }
    xWM(t)
    {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        e = i?.GetComponent(1);
        e && (!0 === (i = i?.GetComponent(31))?.IsSitDown && i.Chair === this.cHM ? this.RWM ? (i = Vector_1.Vector.DistSquared(this.RWM, e.ActorLocationProxy)) <= t.PlayerMoveCheckLengthSquared || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 玩家坐下位移超过阈值, 退出坐下", ["Distance", Math.sqrt(i)]); this.RWM = void 0; this.dHM.ExitSitDownDueToPlayerMove()) : this.RWM = Vector_1.Vector.Create(e.ActorLocationProxy) : this.RWM = void 0)
    }
}
exports.ChairMonitor = ChairMonitor;
//# sourceMappingURL=ChairMonitor.js.map
