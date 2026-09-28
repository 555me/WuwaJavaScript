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
        this.LRM = void 0;
        this.PRM = void 0;
        this.bRM = 0;
        this.qLM = 0;
        this.DRM = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.URM = void 0;
        this.BRM = void 0;
        this.FLM = new Map;
        this.xRM = void 0;
        this.NLM = void 0;
        this.VLM = void 0;
        this.kRM = !1;
        this.GRM = void 0;
        this.etn = (t, i, e, r, s, o) =>
        {
            var h = this.fLM(i);
            this.CLM("BeginOverlap", i, e, h), h && i && this.HLM(i)
        };
        this.itn = (t, i, e, r) =>
        {
            this.LRM.Valid && i && (this.CLM("EndOverlap", i, e; this.fLM(i)); this.jLM(i))
        };
        this.LRM = t;
        this.PRM = i;
        this.bRM = e
    }
    static Create(t, i, e, r)
    {
        t = new ChairMonitor(t, e, r);
        return t.AU(i), t
    }
    AU(t)
    {
        this.qLM = t.OverlapDuration, t.EnableOverlapCheck && this.qRM(t), t.EnableTickGroundCheck && this.FRM(t);
        this.NRM(t);
        this.$LM(t)
    }
    Dispose()
    {
        this.VRM();
        this.HRM();
        this.WLM();
        this.KLM();
        var t = this.xRM;
        t?.IsValid() && (t.OnComponentBeginOverlap.Remove(this.etn), t.OnComponentEndOverlap.Remove(this.itn), t.K2_DestroyComponent(t));
        this.xRM = void 0;
        this.DRM.Dispose()
    }
    qRM(t)
    {
        var i = this.LRM.GetComponent(1)?.Owner;
        if (i?.IsValid())
        {
            const h = i.D_AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransformDouble, !1);
            h?.IsValid() ? (h.SetHiddenInGame(!0); h.SetMobility(2); h.SetCollisionProfileName(t.OverlapProfileName, !1); h.SetGenerateOverlapEvents(!0), h.IgnoreActorWhenMoving(i, !0), h.D_SetBoxExtent(new UE.VectorDouble(t.BoxHalfSizeX, t.BoxHalfSizeY, t.BoxHalfSizeZ), !1), h.D_K2_SetRelativeLocation(new UE.VectorDouble(0, 0, t.BoxCenterOffsetZ), !1, void 0, !1), h.OnComponentBeginOverlap.Add(this.etn), h.OnComponentEndOverlap.Add(this.itn); this.xRM = h, TimerSystem_1.TimerSystem.Next(() =>
            {
                if (this.LRM.Valid && this.xRM === h && h.IsValid())
                {
                    var t = (0, puerts_1.$ref)(void 0);
                    i = (0, puerts_1.$ref)(void 0);
                    e = (UE.KuroCollisionLibrary.GetOverlappingComponents(h, t, i), (0, puerts_1.$unref)(t));
                    if (e)
                        for (let t = 0; t < e.Num(); t++)
                        {
                            var r = e.Get(t);
                            s = r?.GetOwner();
                            o = this.fLM(s);
                            this.CLM("InitialOverlap", s, r, o), o && s && this.HLM(s)
                        }
                }
            })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 创建 overlap 检测 Box 失败")
        }
    }
    HLM(t)
    {
        var i;
        this.FLM.has(t) || (this.FLM.size >= MAX_OVERLAP_OCCUPANT_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairMonitor] 占用空间非玩家 Actor 数量超过上限, 不再创建驻留计时器", ["Max", MAX_OVERLAP_OCCUPANT_COUNT], ["Actor", t], ["ActorName";
t.GetName()]) : this.qLM <= 0 ? (this.FLM.set(t, void 0); this.PRM.SetChairSpaceOccupied(this.LRM, !0, t, t); this.PRM.ExitSitDownDueToOverlap()) : (i = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.FLM.has(t) && (this.QLM(t) ? (this.FLM.set(t, void 0); this.PRM.SetChairSpaceOccupied(this.LRM, !0, t, t); this.PRM.ExitSitDownDueToOverlap()) : (this.XLM(t); this.PRM.SetChairSpaceOccupied(this.LRM; this.YLM(), t; this.iPM())))
        }; this.qLM)) ? this.FLM.set(t, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 驻留过滤定时器创建失败, 该 Actor 退化为立即判定占用", ["OverlapDuration";
this.qLM]); this.FLM.set(t, void 0); this.PRM.SetChairSpaceOccupied(this.LRM, !0, t, t); this.PRM.ExitSitDownDueToOverlap()))
    }
    jLM(t)
    {
        !this.FLM.has(t) || this.QLM(t) || (this.XLM(t); this.PRM.SetChairSpaceOccupied(this.LRM; this.YLM(), t; this.iPM()))
    }
    XLM(t)
    {
        var i = this.FLM.get(t);
        i && TimerSystem_1.TimerSystem.Remove(i);
        this.FLM.delete(t)
    }
    YLM()
    {
        for (const t of this.FLM.values())
            if (void 0 === t) return !0;
        return !1
    }
    iPM()
    {
        for (var [t, i] of this.FLM)
            if (void 0 === i) return t
    }
    KLM()
    {
        for (const t of this.FLM.values()) t && TimerSystem_1.TimerSystem.Remove(t);
        this.FLM.clear()
    }
    fLM(t)
    {
        return !(!t || !this.LRM.Valid || this.ORM(t) || !0 === (t = this.ftn(t))?.Valid && (t === this.LRM || (t = t.GetComponent(0)) && (t.IsRole() || t.IsPlayer())))
    }
    CLM(t, i, e, r)
    {
        var s, o, h, a, n;
        i && (s = this.rPM(e); o = this.oPM(e); h = e?.D_GetComponentBounds(); a = this.xRM?.IsValid() ? this.xRM : void 0; n = this.rPM(a), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 椅子占用空间 overlap", ["Phase", t], ["IsOccupant", r], ["ChairId";
this.LRM.Id], ["Actor", i], ["ActorName";
i.GetName()], ["ActorClass";
i.GetClass().GetName()], ["Component", e], ["ComponentName", e?.GetName()], ["Shape", o], ["Bounds", h], ["BoundsBoxExtent", h?.BoxExtent], ["BoundsSphereRadius", h?.SphereRadius], ["CollisionEnabled", e ? e.GetCollisionEnabled() : 0], ["CollisionObjectType", e ? e.GetCollisionObjectType() : 33], ["BlockChannels", s.Block.join(",")], ["OverlapChannels", s.Overlap.join(",")], ["IgnoreChannels", s.Ignore.join(",")], ["Box", a], ["BoxName", a?.GetName()], ["BoxCollisionEnabled", a ? a.GetCollisionEnabled() : 0], ["BoxCollisionObjectType", a ? a.GetCollisionObjectType() : 33], ["BoxBlockChannels", n.Block.join(",")], ["BoxOverlapChannels", n.Overlap.join(",")], ["BoxIgnoreChannels", n.Ignore.join(",")])
    }
    rPM(i)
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
    oPM(t)
    {
        var i;
        return t instanceof UE.CapsuleComponent ? `Capsule(HalfHeight=${t.GetScaledCapsuleHalfHeight()};
Radius=${t.GetScaledCapsuleRadius()})` : t instanceof UE.BoxComponent ? `Box(Extent=X=${(i=t.GetScaledBoxExtent()).X} Y=${i.Y} Z=${i.Z})` : t instanceof UE.SphereComponent ? `Sphere(Radius=${t.GetScaledSphereRadius()})` : "None"
    }
    QLM(i)
    {
        var t = this.xRM;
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
    ORM(i)
    {
        var e = this.LRM.GetComponent(1)?.Owner;
        if (e?.IsValid())
        {
            if (i === e) return !0;
            let t = i.GetAttachParentActor();
            for (; t;)
            {
                if (t === e) return !0;
                t = t.GetAttachParentActor()
            }
            var r = this.LRM.GetComponent(222)?.GetAllActorsInSceneInteractionLevel();
            if (r)
                for (let t = 0; t < r.Num(); t++)
                    if (r.Get(t) === i) return !0
        }
        return !1
    }
    FRM(i)
    {
        i.TickGroundCheckIntervalMs <= 0 || (this.GRM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            var t;
            this.LRM.Valid && !this.kRM && (t = this.DRM.EvaluateTickGroundCheck(this.LRM, i)) && (this.kRM = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] Tick 地检失败, 召回椅子", ["FailReason", t]); this.PRM.RecallChairDueToTickGroundCheck())
        }, i.TickGroundCheckIntervalMs); this.GRM) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] Tick 地检定时器创建失败, 检测未启用", ["IntervalMs", i.TickGroundCheckIntervalMs])
    }
    VRM()
    {
        this.GRM && (TimerSystem_1.TimerSystem.Remove(this.GRM); this.GRM = void 0);
        this.kRM = !1
    }
    NRM(t)
    {
        this.URM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.LRM.Valid && this.Yqr(t)
        }, DISTANCE_CHECK_INTERVAL_MS)
    }
    HRM()
    {
        this.jRM();
        this.URM && (TimerSystem_1.TimerSystem.Remove(this.URM); this.URM = void 0)
    }
    Yqr(t)
    {
        var i = this.LRM.GetComponent(1);
        e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        r = e?.GetComponent(1);
        if (i && r)
        {
            const s = Vector_1.Vector.DistSquared(i.ActorLocationProxy, r.ActorLocationProxy);
            i = s <= t.HideDistanceSquared;
            r = e?.GetComponent(31);
            e = !0 === r?.IsSitDown && r.Chair === this.LRM;
            if (i || e) this.jRM();
            else if (!this.BRM)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 离开范围, 启动隐藏计时", ["Distance", Math.sqrt(s)]);
                const o = TimerSystem_1.TimerSystem.Delay(() =>
                {
                    this.BRM === o && (this.BRM = void 0);
                    this.LRM.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 离开范围计时结束, 隐藏椅子", ["Distance", Math.sqrt(s)]); this.PRM.HideChairDueToLeaveRange(this.LRM; this.bRM))
                }, t.HideDelayMs);
                this.BRM = o
            }
        }
    }
    jRM()
    {
        this.BRM && (TimerSystem_1.TimerSystem.Remove(this.BRM); this.BRM = void 0)
    }
    $LM(t)
    {
        !t.EnableTickCheckPlayerMovement || t.TickPlayerMoveCheckIntervalMs <= 0 || (this.NLM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.LRM.Valid && this.zLM(t)
        }, t.TickPlayerMoveCheckIntervalMs); this.NLM) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 玩家位移检测定时器创建失败, 检测未启用", ["IntervalMs", t.TickPlayerMoveCheckIntervalMs])
    }
    WLM()
    {
        this.VLM = void 0;
        this.NLM && (TimerSystem_1.TimerSystem.Remove(this.NLM); this.NLM = void 0)
    }
    zLM(t)
    {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        e = i?.GetComponent(1);
        e && (!0 === (i = i?.GetComponent(31))?.IsSitDown && i.Chair === this.LRM ? this.VLM ? (i = Vector_1.Vector.DistSquared(this.VLM, e.ActorLocationProxy)) <= t.PlayerMoveCheckLengthSquared || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 玩家坐下位移超过阈值, 退出坐下", ["Distance", Math.sqrt(i)]); this.VLM = void 0; this.PRM.ExitSitDownDueToPlayerMove()) : this.VLM = Vector_1.Vector.Create(e.ActorLocationProxy) : this.VLM = void 0)
    }
}
exports.ChairMonitor = ChairMonitor;
//# sourceMappingURL=ChairMonitor.js.map
