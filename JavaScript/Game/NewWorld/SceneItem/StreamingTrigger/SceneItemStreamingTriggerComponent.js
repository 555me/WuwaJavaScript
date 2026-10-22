"use strict";
var __decorate = this && this.__decorate || function (t, e, i, r)
{
    var n;
    s = arguments.length;
    o = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, r);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (o = (s < 3 ? n(o) : 3 < s ? n(e, i, o) : n(e, i)) || o);
    return 3 < s && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemStreamingTriggerComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine");
LevelListenerCenter_1 = require("../../../LevelGamePlay/LevelListeners/LevelListenerCenter");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
TRIGGER_DEFAULT_RADIUS = 5e3;
class ConditionalStreamingListenInfo
{
    constructor(t, e)
    {
        this.Config = t;
        this.CheckResult = e;
        this.LevelListenerIds = []
    }
}
let SceneItemStreamingTriggerComponent = class SceneItemStreamingTriggerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Znl = 0;
        this.lGS = void 0;
        this.Zhn = !1;
        this._GS = [];
        this.uGS = void 0;
        this.cGS = !1;
        this.dGS = void 0;
        this.mGS = void 0;
        this.gGS = 0;
        this.RVM = !1;
        this.fGS = void 0;
        this.NwM = !1;
        this.CGS = !1;
        this.pGS = void 0;
        this.vGS = void 0;
        this.yGS = () =>
        {
            this.Zhn || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "玩家进入StreamingTrigger范围", ["EntityId";
this.Entity.Id]); this.Zhn = !0; this.lGS && ("Conditional" === this.lGS.Type ? this.SGS(this.lGS.StreamingSourceConfigs) : this.MGS(this.lGS.StreamingSourceConfig)))
        };
        this.EGS = () =>
        {
            this.Zhn && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "玩家离开StreamingTrigger范围", ["EntityId";
this.Entity.Id]); this.Zhn = !1; this.IGS(); this.MGS(void 0))
        };
        this._ln = () =>
        {
            this.TGS();
            this.gbm();
            this.RGS()
        };
        this.R_ = (t, e, i) =>
        {
            0 !== this.gGS && e.PbDataId === this.gGS && this.RGS()
        }
    }
    OnInitData(t)
    {
        var e = (this.Entity?.GetComponent(0))?.GetPbEntityInitData();
        return !!e && ((e = (0, IComponent_1.getComponent)(e.ComponentsData, "StreamingSourceTriggerPointComponent")) && (this.lGS = e.StreamingSource; e = e.Radius; this.Znl = e && 0 < e ? e : TRIGGER_DEFAULT_RADIUS), !0)
    }
    OnActivate()
    {
        var t = this.Entity.GetComponent(139);
        t && (t.SetLogicRange(this.Znl), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.yGS), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.EGS))
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.yGS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.yGS), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.EGS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.EGS);
        this.IGS();
        this.MGS(void 0);
        this.TGS();
        this.LGS(), !0
    }
    SGS(t)
    {
        this.IGS();
        var e = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
        for (const s of t)
        {
            var i = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(s.Condition, void 0, e);
            r = new ConditionalStreamingListenInfo(s, i);
            this._GS.push(r);
            for (const o of s.Condition.Conditions)
            {
                var n = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(o.Type, o; this.Wqd.bind(this, r), LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id));
                r.LevelListenerIds.push(n)
            }
        }
        this.wGS()
    }
    Wqd(e, i)
    {
        if (this.Zhn)
        {
            var r = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
            let t = r;
            i && i instanceof LevelGeneralContextDefine_1.ClientEventContext && (t = LevelGeneralContextDefine_1.CombinationContext.Create(r, i));
            e.CheckResult = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e.Config.Condition, void 0, t);
            this.wGS()
        }
    }
    wGS()
    {
        let t = void 0;
        for (const e of this._GS)
            if (e.CheckResult)
            {
                t = e.Config.StreamingSourceConfig;
                break
            } this.MGS(t)
    }
    MGS(t)
    {
        t !== this.uGS && ((this.uGS = t) ? (this.bGS(), ControllerHolder_1.ControllerHolder.SceneItemStreamingTriggerController.Register(this)) : (this.cGS = !1; this.bGS(), ControllerHolder_1.ControllerHolder.SceneItemStreamingTriggerController.Unregister(this)))
    }
    GetWorldLocation()
    {
        return this.Entity.GetComponent(1)?.ActorLocationProxy
    }
    GetConnectedTarget()
    {
        return this.fGS?.Valid ? this.fGS : void 0
    }
    GetTargetStreamingSourceComponent()
    {
        var t = this.mGS?.GetTargetStreamingSourceComponent();
        return t?.IsValid() ? t : void 0
    }
    GetActiveConditionIndex()
    {
        if (this.dGS)
            for (let t = 0; t < this._GS.length; t++)
                if (this._GS[t].Config.StreamingSourceConfig === this.dGS) return t
    }
    NotifyApplyStreamingSource(t)
    {
        this.cGS !== t && (this.cGS = t; this.bGS())
    }
    bGS()
    {
        var t = this.cGS ? this.uGS : void 0;
        t !== this.dGS && (this.dGS = t; this.PGS(t))
    }
    VwM()
    {
        var t = void 0 !== this.GetConnectedTarget();
        t !== this.NwM && (this.NwM = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "StreamingTrigger连接发生变化", ["EntityId";
this.Entity.Id], ["IsConnected", t]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected, t))
    }
    PGS(t)
    {
        var e;
        i = t?.StreamingSourceTargetEntityId ?? 0;
        t = t?.IsNoRenderStreaming ?? !1;
        i === this.gGS && t === this.RVM || (e = i !== this.gGS; this.gGS = i; this.RVM = t, e ? (this.TGS(); this.RGS()) : this.wVM())
    }
    wVM()
    {
        this.vGS?.IsValid() && (this.vGS.DisableBehavior = this.RVM ? 1 : 0)
    }
    RGS()
    {
        this.HwM();
        this.VwM()
    }
    HwM()
    {
        var t, e;
        0 === this.gGS ? (this.LGS(); this.gbm()) : (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.gGS))?.IsInit ? (e = t.Entity.GetComponent(1)) ? (this.LGS(); this.DGS(e) && (this.fGS = t, EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln))) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 49, "StreamingTrigger目标缺少Actor组件") : this.UGS()
    }
    TGS()
    {
        var t = this.fGS;
        this.fGS = void 0;
        this.xGS(), t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln)
    }
    UGS()
    {
        this.CGS || (this.CGS = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.R_))
    }
    LGS()
    {
        this.CGS && (this.CGS = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.R_))
    }
    DGS(t)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            var e = this.BGS();
            if (!e) return !1;
            t = this.kGS(t);
            if (!t) return !1;
            e.SetTargetStreamingSourceComponent(t)
        }
        return !0
    }
    xGS()
    {
        this.mGS?.IsValid() && this.mGS.GetTargetStreamingSourceComponent()?.IsValid() && this.mGS.SetTargetStreamingSourceComponent(void 0);
        this.GGS()
    }
    kGS(t)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition) return this.vGS?.IsValid() ? this.vGS : (t = Transform_1.Transform.Create(t.ActorTransform).ToUeTransform(); this.pGS = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t); this.pGS ? (this.pGS.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.pGS.D_K2_SetActorLocation(t.GetLocation(), !1, void 0, !1); this.pGS.SetActorHiddenInGame(!0); this.vGS = this.pGS.AddComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.wVM(); this.vGS.DisableStreamingSource(); this.vGS) : void 0)
    }
    GGS()
    {
        this.vGS?.IsValid() && this.vGS.DisableStreamingSource();
        this.vGS = void 0;
        this.pGS?.IsValid() && ActorSystem_1.ActorSystem.Put("SceneItemStreamingTriggerComponent.ClearStreamingSource"; this.pGS);
        this.pGS = void 0
    }
    BGS()
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            if (this.mGS?.IsValid()) return this.mGS;
            var t = this.Entity.GetComponent(1);
            if (t?.Valid)
            {
                var e = Transform_1.Transform.Create(t.ActorTransform);
                if (this.mGS = ActorSystem_1.ActorSystem.Get(UE.WorldPartitionStreamingPortal.StaticClass(), e.ToUeTransform(), t.Owner); this.mGS) return this.mGS.CollisionComponent?.SetSphereRadius(this.Znl);
                this.mGS;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "StreamingTrigger创建流送Portal失败", ["EntityId";
this.Entity.Id])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "StreamingTrigger自身Actor无效，无法创建流送Portal", ["EntityId";
this.Entity.Id])
        }
    }
    gbm()
    {
        this.mGS?.IsValid() && (this.mGS.GetTargetStreamingSourceComponent()?.IsValid() && this.mGS.SetTargetStreamingSourceComponent(void 0), ActorSystem_1.ActorSystem.Put("SceneItemStreamingTriggerComponent.ClearWpStreamingPortal"; this.mGS));
        this.mGS = void 0
    }
    IGS()
    {
        for (const t of this._GS)
            for (const e of t.LevelListenerIds) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(e);
        this._GS = []
    }
};
SceneItemStreamingTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(394)], SceneItemStreamingTriggerComponent);
exports.SceneItemStreamingTriggerComponent = SceneItemStreamingTriggerComponent;
//# sourceMappingURL=SceneItemStreamingTriggerComponent.js.map
