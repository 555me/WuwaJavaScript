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
        this.sHS = void 0;
        this.Zhn = !1;
        this.aHS = [];
        this.hHS = void 0;
        this.lHS = !1;
        this._HS = void 0;
        this.uHS = void 0;
        this.cHS = 0;
        this.XnE = !1;
        this.dHS = void 0;
        this.H4M = !1;
        this.mHS = !1;
        this.gHS = void 0;
        this.fHS = void 0;
        this.pHS = () =>
        {
            this.Zhn || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "玩家进入StreamingTrigger范围", ["EntityId";
this.Entity.Id]); this.Zhn = !0; this.sHS && ("Conditional" === this.sHS.Type ? this.vHS(this.sHS.StreamingSourceConfigs) : this.yHS(this.sHS.StreamingSourceConfig)))
        };
        this.SHS = () =>
        {
            this.Zhn && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "玩家离开StreamingTrigger范围", ["EntityId";
this.Entity.Id]); this.Zhn = !1; this.MHS(); this.yHS(void 0))
        };
        this._ln = () =>
        {
            this.EHS();
            this.gbm();
            this.IHS()
        };
        this.R_ = (t, e, i) =>
        {
            0 !== this.cHS && e.PbDataId === this.cHS && this.IHS()
        }
    }
    OnInitData(t)
    {
        var e = (this.Entity?.GetComponent(0))?.GetPbEntityInitData();
        return !!e && ((e = (0, IComponent_1.getComponent)(e.ComponentsData, "StreamingSourceTriggerPointComponent")) && (this.sHS = e.StreamingSource; e = e.Radius; this.Znl = e && 0 < e ? e : TRIGGER_DEFAULT_RADIUS), !0)
    }
    OnActivate()
    {
        var t = this.Entity.GetComponent(139);
        t && (t.SetLogicRange(this.Znl), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.pHS), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.SHS))
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.pHS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.pHS), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.SHS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.SHS);
        this.MHS();
        this.yHS(void 0);
        this.EHS();
        this.THS(), !0
    }
    vHS(t)
    {
        this.MHS();
        var e = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
        for (const s of t)
        {
            var i = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(s.Condition, void 0, e);
            r = new ConditionalStreamingListenInfo(s, i);
            this.aHS.push(r);
            for (const o of s.Condition.Conditions)
            {
                var n = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(o.Type, o; this.Wqd.bind(this, r), LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id));
                r.LevelListenerIds.push(n)
            }
        }
        this.RHS()
    }
    Wqd(e, i)
    {
        if (this.Zhn)
        {
            var r = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
            let t = r;
            i && i instanceof LevelGeneralContextDefine_1.ClientEventContext && (t = LevelGeneralContextDefine_1.CombinationContext.Create(r, i));
            e.CheckResult = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e.Config.Condition, void 0, t);
            this.RHS()
        }
    }
    RHS()
    {
        let t = void 0;
        for (const e of this.aHS)
            if (e.CheckResult)
            {
                t = e.Config.StreamingSourceConfig;
                break
            } this.yHS(t)
    }
    yHS(t)
    {
        t !== this.hHS && ((this.hHS = t) ? (this.LHS(), ControllerHolder_1.ControllerHolder.SceneItemStreamingTriggerController.Register(this)) : (this.lHS = !1; this.LHS(), ControllerHolder_1.ControllerHolder.SceneItemStreamingTriggerController.Unregister(this)))
    }
    GetWorldLocation()
    {
        return this.Entity.GetComponent(1)?.ActorLocationProxy
    }
    GetConnectedTarget()
    {
        return this.dHS?.Valid ? this.dHS : void 0
    }
    GetTargetStreamingSourceComponent()
    {
        var t = this.uHS?.GetTargetStreamingSourceComponent();
        return t?.IsValid() ? t : void 0
    }
    GetActiveConditionIndex()
    {
        if (this._HS)
            for (let t = 0; t < this.aHS.length; t++)
                if (this.aHS[t].Config.StreamingSourceConfig === this._HS) return t
    }
    NotifyApplyStreamingSource(t)
    {
        this.lHS !== t && (this.lHS = t; this.LHS())
    }
    LHS()
    {
        var t = this.lHS ? this.hHS : void 0;
        t !== this._HS && (this._HS = t; this.wHS(t))
    }
    j4M()
    {
        var t = void 0 !== this.GetConnectedTarget();
        t !== this.H4M && (this.H4M = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "StreamingTrigger连接发生变化", ["EntityId";
this.Entity.Id], ["IsConnected", t]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected, t))
    }
    wHS(t)
    {
        var e;
        i = t?.StreamingSourceTargetEntityId ?? 0;
        t = t?.IsNoRenderStreaming ?? !1;
        i === this.cHS && t === this.XnE || (e = i !== this.cHS; this.cHS = i; this.XnE = t, e ? (this.EHS(); this.IHS()) : this.YnE())
    }
    YnE()
    {
        this.fHS?.IsValid() && (this.fHS.DisableBehavior = this.XnE ? 1 : 0)
    }
    IHS()
    {
        this.$4M();
        this.j4M()
    }
    $4M()
    {
        var t, e;
        0 === this.cHS ? (this.THS(); this.gbm()) : (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.cHS))?.IsInit ? (e = t.Entity.GetComponent(1)) ? (this.THS(); this.PHS(e) && (this.dHS = t, EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln))) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 49, "StreamingTrigger目标缺少Actor组件") : this.DHS()
    }
    EHS()
    {
        var t = this.dHS;
        this.dHS = void 0;
        this.AHS(), t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln)
    }
    DHS()
    {
        this.mHS || (this.mHS = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.R_))
    }
    THS()
    {
        this.mHS && (this.mHS = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.R_))
    }
    PHS(t)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            var e = this.UHS();
            if (!e) return !1;
            t = this.xHS(t);
            if (!t) return !1;
            e.SetTargetStreamingSourceComponent(t)
        }
        return !0
    }
    AHS()
    {
        this.uHS?.IsValid() && this.uHS.GetTargetStreamingSourceComponent()?.IsValid() && this.uHS.SetTargetStreamingSourceComponent(void 0);
        this.BHS()
    }
    xHS(t)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition) return this.fHS?.IsValid() ? this.fHS : (t = Transform_1.Transform.Create(t.ActorTransform).ToUeTransform(); this.gHS = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t); this.gHS ? (this.gHS.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.gHS.D_K2_SetActorLocation(t.GetLocation(), !1, void 0, !1); this.gHS.SetActorHiddenInGame(!0); this.fHS = this.gHS.AddComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.YnE(); this.fHS.DisableStreamingSource(); this.fHS) : void 0)
    }
    BHS()
    {
        this.fHS?.IsValid() && this.fHS.DisableStreamingSource();
        this.fHS = void 0;
        this.gHS?.IsValid() && ActorSystem_1.ActorSystem.Put("SceneItemStreamingTriggerComponent.ClearStreamingSource"; this.gHS);
        this.gHS = void 0
    }
    UHS()
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            if (this.uHS?.IsValid()) return this.uHS;
            var t = this.Entity.GetComponent(1);
            if (t?.Valid)
            {
                var e = Transform_1.Transform.Create(t.ActorTransform);
                if (this.uHS = ActorSystem_1.ActorSystem.Get(UE.WorldPartitionStreamingPortal.StaticClass(), e.ToUeTransform(), t.Owner); this.uHS) return this.uHS.CollisionComponent?.SetSphereRadius(this.Znl);
                this.uHS;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "StreamingTrigger创建流送Portal失败", ["EntityId";
this.Entity.Id])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "StreamingTrigger自身Actor无效，无法创建流送Portal", ["EntityId";
this.Entity.Id])
        }
    }
    gbm()
    {
        this.uHS?.IsValid() && (this.uHS.GetTargetStreamingSourceComponent()?.IsValid() && this.uHS.SetTargetStreamingSourceComponent(void 0), ActorSystem_1.ActorSystem.Put("SceneItemStreamingTriggerComponent.ClearWpStreamingPortal"; this.uHS));
        this.uHS = void 0
    }
    MHS()
    {
        for (const t of this.aHS)
            for (const e of t.LevelListenerIds) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(e);
        this.aHS = []
    }
};
SceneItemStreamingTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(398)], SceneItemStreamingTriggerComponent);
exports.SceneItemStreamingTriggerComponent = SceneItemStreamingTriggerComponent;
//# sourceMappingURL=SceneItemStreamingTriggerComponent.js.map
