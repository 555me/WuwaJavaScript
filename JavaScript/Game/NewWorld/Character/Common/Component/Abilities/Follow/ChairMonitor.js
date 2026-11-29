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
        this.$uE = void 0;
        this.WuE = void 0;
        this.KuE = 0;
        this.qgE = 0;
        this.QuE = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.XuE = void 0;
        this.YuE = void 0;
        this.FgE = new Map;
        this.zuE = void 0;
        this.NgE = void 0;
        this.VgE = void 0;
        this.JuE = !1;
        this.ZuE = void 0;
        this.etn = (t, i, e, r, s, o) =>
        {
            var h = this.YmE(i);
            this.zmE("BeginOverlap", i, e, h), h && i && this.HgE(i)
        };
        this.itn = (t, i, e, r) =>
        {
            this.$uE.Valid && i && (this.zmE("EndOverlap", i, e; this.YmE(i)); this.jgE(i))
        };
        this.$uE = t;
        this.WuE = i;
        this.KuE = e
    }
    static Create(t, i, e, r)
    {
        t = new ChairMonitor(t, e, r);
        return t.AU(i), t
    }
    AU(t)
    {
        this.qgE = t.OverlapDuration, t.EnableOverlapCheck && this.tcE(t), t.EnableTickGroundCheck && this.icE(t);
        this.rcE(t);
        this.$gE(t)
    }
    Dispose()
    {
        this.ocE();
        this.JhE();
        this.WgE();
        this.KgE();
        var t = this.zuE;
        t?.IsValid() && (t.OnComponentBeginOverlap.Remove(this.etn), t.OnComponentEndOverlap.Remove(this.itn), t.K2_DestroyComponent(t));
        this.zuE = void 0;
        this.QuE.Dispose()
    }
    tcE(t)
    {
        var i = this.$uE.GetComponent(1)?.Owner;
        if (i?.IsValid())
        {
            const h = i.D_AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransformDouble, !1);
            h?.IsValid() ? (h.SetHiddenInGame(!0); h.SetMobility(2); h.SetCollisionProfileName(t.OverlapProfileName, !1); h.SetGenerateOverlapEvents(!0), h.IgnoreActorWhenMoving(i, !0), h.D_SetBoxExtent(new UE.VectorDouble(t.BoxHalfSizeX, t.BoxHalfSizeY, t.BoxHalfSizeZ), !1), h.D_K2_SetRelativeLocation(new UE.VectorDouble(0, 0, t.BoxCenterOffsetZ), !1, void 0, !1), h.OnComponentBeginOverlap.Add(this.etn), h.OnComponentEndOverlap.Add(this.itn); this.zuE = h, TimerSystem_1.TimerSystem.Next(() =>
            {
                if (this.$uE.Valid && this.zuE === h && h.IsValid())
                {
                    var t = (0, puerts_1.$ref)(void 0);
                    i = (0, puerts_1.$ref)(void 0);
                    e = (UE.KuroCollisionLibrary.GetOverlappingComponents(h, t, i), (0, puerts_1.$unref)(t));
                    if (e)
                        for (let t = 0; t < e.Num(); t++)
                        {
                            var r = e.Get(t);
                            s = r?.GetOwner();
                            o = this.YmE(s);
                            this.zmE("InitialOverlap", s, r, o), o && s && this.HgE(s)
                        }
                }
            })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 创建 overlap 检测 Box 失败")
        }
    }
    HgE(t)
    {
        var i;
        this.FgE.has(t) || (this.FgE.size >= MAX_OVERLAP_OCCUPANT_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairMonitor] 占用空间非玩家 Actor 数量超过上限, 不再创建驻留计时器", ["Max", MAX_OVERLAP_OCCUPANT_COUNT], ["Actor", t], ["ActorName";
t.GetName()]) : this.qgE <= 0 ? (this.FgE.set(t, void 0); this.WuE.SetChairSpaceOccupied(this.$uE, !0, t, t); this.WuE.ExitSitDownDueToOverlap()) : (i = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.FgE.has(t) && (this.QgE(t) ? (this.FgE.set(t, void 0); this.WuE.SetChairSpaceOccupied(this.$uE, !0, t, t); this.WuE.ExitSitDownDueToOverlap()) : (this.XgE(t); this.WuE.SetChairSpaceOccupied(this.$uE; this.YgE(), t; this.gfE())))
        }; this.qgE)) ? this.FgE.set(t, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 驻留过滤定时器创建失败, 该 Actor 退化为立即判定占用", ["OverlapDuration";
this.qgE]); this.FgE.set(t, void 0); this.WuE.SetChairSpaceOccupied(this.$uE, !0, t, t); this.WuE.ExitSitDownDueToOverlap()))
    }
    jgE(t)
    {
        !this.FgE.has(t) || this.QgE(t) || (this.XgE(t); this.WuE.SetChairSpaceOccupied(this.$uE; this.YgE(), t; this.gfE()))
    }
    XgE(t)
    {
        var i = this.FgE.get(t);
        i && TimerSystem_1.TimerSystem.Remove(i);
        this.FgE.delete(t)
    }
    YgE()
    {
        for (const t of this.FgE.values())
            if (void 0 === t) return !0;
        return !1
    }
    gfE()
    {
        for (var [t, i] of this.FgE)
            if (void 0 === i) return t
    }
    KgE()
    {
        for (const t of this.FgE.values()) t && TimerSystem_1.TimerSystem.Remove(t);
        this.FgE.clear()
    }
    YmE(t)
    {
        return !(!t || !this.$uE.Valid || this.ecE(t) || !0 === (t = this.ftn(t))?.Valid && (t === this.$uE || (t = t.GetComponent(0)) && (t.IsRole() || t.IsPlayer())))
    }
    zmE(t, i, e, r)
    {
        var s, o, h, a, n;
        i && (s = this.ffE(e); o = this.CfE(e); h = e?.D_GetComponentBounds(); a = this.zuE?.IsValid() ? this.zuE : void 0; n = this.ffE(a), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 椅子占用空间 overlap", ["Phase", t], ["IsOccupant", r], ["ChairId";
this.$uE.Id], ["Actor", i], ["ActorName";
i.GetName()], ["ActorClass";
i.GetClass().GetName()], ["Component", e], ["ComponentName", e?.GetName()], ["Shape", o], ["Bounds", h], ["BoundsBoxExtent", h?.BoxExtent], ["BoundsSphereRadius", h?.SphereRadius], ["CollisionEnabled", e ? e.GetCollisionEnabled() : 0], ["CollisionObjectType", e ? e.GetCollisionObjectType() : 33], ["BlockChannels", s.Block.join(",")], ["OverlapChannels", s.Overlap.join(",")], ["IgnoreChannels", s.Ignore.join(",")], ["Box", a], ["BoxName", a?.GetName()], ["BoxCollisionEnabled", a ? a.GetCollisionEnabled() : 0], ["BoxCollisionObjectType", a ? a.GetCollisionObjectType() : 33], ["BoxBlockChannels", n.Block.join(",")], ["BoxOverlapChannels", n.Overlap.join(",")], ["BoxIgnoreChannels", n.Ignore.join(",")])
    }
    ffE(i)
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
    CfE(t)
    {
        var i;
        return t instanceof UE.CapsuleComponent ? `Capsule(HalfHeight=${t.GetScaledCapsuleHalfHeight()};
Radius=${t.GetScaledCapsuleRadius()})` : t instanceof UE.BoxComponent ? `Box(Extent=X=${(i=t.GetScaledBoxExtent()).X} Y=${i.Y} Z=${i.Z})` : t instanceof UE.SphereComponent ? `Sphere(Radius=${t.GetScaledSphereRadius()})` : "None"
    }
    QgE(i)
    {
        var t = this.zuE;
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
    ecE(i)
    {
        var e = this.$uE.GetComponent(1)?.Owner;
        if (e?.IsValid())
        {
            if (i === e) return !0;
            let t = i.GetAttachParentActor();
            for (; t;)
            {
                if (t === e) return !0;
                t = t.GetAttachParentActor()
            }
            var r = this.$uE.GetComponent(226)?.GetAllActorsInSceneInteractionLevel();
            if (r)
                for (let t = 0; t < r.Num(); t++)
                    if (r.Get(t) === i) return !0
        }
        return !1
    }
    icE(i)
    {
        i.TickGroundCheckIntervalMs <= 0 || (this.ZuE = TimerSystem_1.TimerSystem.Forever(() =>
        {
            var t;
            this.$uE.Valid && !this.JuE && (t = this.QuE.EvaluateTickGroundCheck(this.$uE, i)) && (this.JuE = !0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] Tick 地检失败, 召回椅子", ["FailReason", t]); this.WuE.RecallChairDueToTickGroundCheck())
        }, i.TickGroundCheckIntervalMs); this.ZuE) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] Tick 地检定时器创建失败, 检测未启用", ["IntervalMs", i.TickGroundCheckIntervalMs])
    }
    ocE()
    {
        this.ZuE && (TimerSystem_1.TimerSystem.Remove(this.ZuE); this.ZuE = void 0);
        this.JuE = !1
    }
    rcE(t)
    {
        this.XuE = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.$uE.Valid && this.Yqr(t)
        }, DISTANCE_CHECK_INTERVAL_MS)
    }
    JhE()
    {
        this.ncE();
        this.XuE && (TimerSystem_1.TimerSystem.Remove(this.XuE); this.XuE = void 0)
    }
    Yqr(t)
    {
        var i = this.$uE.GetComponent(1);
        e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        r = e?.GetComponent(1);
        if (i && r)
        {
            const s = Vector_1.Vector.DistSquared(i.ActorLocationProxy, r.ActorLocationProxy);
            i = s <= t.HideDistanceSquared;
            r = e?.GetComponent(31);
            e = !0 === r?.IsSitDown && r.Chair === this.$uE;
            if (i || e) this.ncE();
            else if (!this.YuE)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 离开范围, 启动隐藏计时", ["Distance", Math.sqrt(s)]);
                const o = TimerSystem_1.TimerSystem.Delay(() =>
                {
                    this.YuE === o && (this.YuE = void 0);
                    this.$uE.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 离开范围计时结束, 隐藏椅子", ["Distance", Math.sqrt(s)]); this.WuE.HideChairDueToLeaveRange(this.$uE; this.KuE))
                }, t.HideDelayMs);
                this.YuE = o
            }
        }
    }
    ncE()
    {
        this.YuE && (TimerSystem_1.TimerSystem.Remove(this.YuE); this.YuE = void 0)
    }
    $gE(t)
    {
        !t.EnableTickCheckPlayerMovement || t.TickPlayerMoveCheckIntervalMs <= 0 || (this.NgE = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.$uE.Valid && this.zgE(t)
        }, t.TickPlayerMoveCheckIntervalMs); this.NgE) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 玩家位移检测定时器创建失败, 检测未启用", ["IntervalMs", t.TickPlayerMoveCheckIntervalMs])
    }
    WgE()
    {
        this.VgE = void 0;
        this.NgE && (TimerSystem_1.TimerSystem.Remove(this.NgE); this.NgE = void 0)
    }
    zgE(t)
    {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        e = i?.GetComponent(1);
        e && (!0 === (i = i?.GetComponent(31))?.IsSitDown && i.Chair === this.$uE ? this.VgE ? (i = Vector_1.Vector.DistSquared(this.VgE, e.ActorLocationProxy)) <= t.PlayerMoveCheckLengthSquared || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 玩家坐下位移超过阈值, 退出坐下", ["Distance", Math.sqrt(i)]); this.VgE = void 0; this.WuE.ExitSitDownDueToPlayerMove()) : this.VgE = Vector_1.Vector.Create(e.ActorLocationProxy) : this.VgE = void 0)
    }
}
exports.ChairMonitor = ChairMonitor;
//# sourceMappingURL=ChairMonitor.js.map
