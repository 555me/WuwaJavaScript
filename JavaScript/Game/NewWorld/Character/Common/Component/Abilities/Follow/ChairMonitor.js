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
class ChairMonitor
{
    constructor(t, i, e)
    {
        this.LRM = void 0;
        this.PRM = void 0;
        this.bRM = 0;
        this.DRM = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.URM = void 0;
        this.BRM = void 0;
        this.xRM = void 0;
        this.kRM = !1;
        this.GRM = void 0;
        this.etn = (t, i, e, r, s, o) =>
        {
            var h = this.fLM(i);
            this.CLM("BeginOverlap", i, e, h), h && (this.PRM.SetChairSpaceOccupied(this.LRM, !0); this.PRM.ExitSitDownDueToOverlap())
        };
        this.itn = (t, i, e, r) =>
        {
            var s;
            this.LRM.Valid && (s = this.pLM(); this.CLM("EndOverlap", i, e; this.fLM(i)); this.PRM.SetChairSpaceOccupied(this.LRM, s))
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
        t.EnableOverlapCheck && this.qRM(t), t.EnableTickGroundCheck && this.FRM(t);
        this.NRM(t)
    }
    Dispose()
    {
        this.VRM();
        this.HRM();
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
            const e = i.D_AddComponentByClass(UE.BoxComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransformDouble, !1);
            e?.IsValid() ? (e.SetHiddenInGame(!0); e.SetMobility(2); e.SetCollisionProfileName(t.OverlapProfileName, !1); e.SetGenerateOverlapEvents(!0), e.IgnoreActorWhenMoving(i, !0), e.D_SetBoxExtent(new UE.VectorDouble(t.BoxHalfSizeX, t.BoxHalfSizeY, t.BoxHalfSizeZ), !1), e.D_K2_SetRelativeLocation(new UE.VectorDouble(0, 0, t.BoxCenterOffsetZ), !1, void 0, !1), e.OnComponentBeginOverlap.Add(this.etn), e.OnComponentEndOverlap.Add(this.itn); this.xRM = e, TimerSystem_1.TimerSystem.Next(() =>
            {
                var t;
                this.LRM.Valid && this.xRM === e && e.IsValid() && (t = this.pLM(); this.PRM.SetChairSpaceOccupied(this.LRM, t), t) && this.PRM.ExitSitDownDueToOverlap()
            })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairMonitor] 创建 overlap 检测 Box 失败")
        }
    }
    fLM(t)
    {
        return !(!t || !this.LRM.Valid || this.ORM(t) || !0 === (t = this.ftn(t))?.Valid && (t === this.LRM || (t = t.GetComponent(0)) && (t.IsRole() || t.IsPlayer())))
    }
    CLM(t, i, e, r)
    {
        if (i)
        {
            var s = [];
            o = [];
            h = [];
            if (e)
                for (let t = 0; t < 33;
                    ++t)
                {
                    var a = t;
                    switch (e.GetCollisionResponseToChannel(a))
                    {
                        case 2:
                            s.push(t);
                            break;
                        case 1:
                            o.push(t);
                            break;
                        case 0:
                            h.push(t)
                    }
                }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairMonitor] 椅子占用空间 overlap", ["Phase", t], ["IsOccupant", r], ["ChairId";
this.LRM.Id], ["Actor", i], ["ActorName";
i.GetName()], ["ActorClass";
i.GetClass().GetName()], ["Component", e], ["ComponentName", e?.GetName()], ["CollisionEnabled", e ? e.GetCollisionEnabled() : 0], ["CollisionObjectType", e ? e.GetCollisionObjectType() : 33], ["BlockChannels", s.join(",")], ["OverlapChannels", o.join(",")], ["IgnoreChannels", h.join(",")])
        }
    }
    pLM()
    {
        var t = this.xRM;
        if (t?.IsValid())
        {
            var i = (0, puerts_1.$ref)(void 0);
            e = (t.GetOverlappingActors(i), (0, puerts_1.$unref)(i));
            if (e)
                for (let t = 0; t < e.Num(); t++)
                    if (this.fLM(e.Get(t))) return !0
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
        }, i.TickGroundCheckIntervalMs))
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
}
exports.ChairMonitor = ChairMonitor;
//# sourceMappingURL=ChairMonitor.js.map
