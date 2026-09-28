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
        this.IES = void 0;
        this.Zhn = !1;
        this.TES = [];
        this.RES = void 0;
        this.LES = !1;
        this.wES = void 0;
        this.bES = void 0;
        this.PES = 0;
        this.UIM = !1;
        this.AES = void 0;
        this.b1M = !1;
        this.DES = !1;
        this.UES = void 0;
        this.xES = void 0;
        this.BES = () =>
        {
            this.Zhn || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "玩家进入StreamingTrigger范围", ["EntityId";
this.Entity.Id]); this.Zhn = !0; this.IES && ("Conditional" === this.IES.Type ? this.kES(this.IES.StreamingSourceConfigs) : this.GES(this.IES.StreamingSourceConfig)))
        };
        this.OES = () =>
        {
            this.Zhn && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "玩家离开StreamingTrigger范围", ["EntityId";
this.Entity.Id]); this.Zhn = !1; this.qES(); this.GES(void 0))
        };
        this._ln = () =>
        {
            this.FES();
            this.gbm();
            this.NES()
        };
        this.R_ = (t, e, i) =>
        {
            0 !== this.PES && e.PbDataId === this.PES && this.NES()
        }
    }
    OnInitData(t)
    {
        var e = (this.Entity?.GetComponent(0))?.GetPbEntityInitData();
        return !!e && ((e = (0, IComponent_1.getComponent)(e.ComponentsData, "StreamingSourceTriggerPointComponent")) && (this.IES = e.StreamingSource; e = e.Radius; this.Znl = e && 0 < e ? e : TRIGGER_DEFAULT_RADIUS), !0)
    }
    OnActivate()
    {
        var t = this.Entity.GetComponent(138);
        t && (t.SetLogicRange(this.Znl), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.BES), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.OES))
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.BES) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.EnterLogicRange; this.BES), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.OES) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.LeaveLogicRange; this.OES);
        this.qES();
        this.GES(void 0);
        this.FES();
        this.VES(), !0
    }
    kES(t)
    {
        this.qES();
        var e = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
        for (const s of t)
        {
            var i = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(s.Condition, void 0, e);
            r = new ConditionalStreamingListenInfo(s, i);
            this.TES.push(r);
            for (const o of s.Condition.Conditions)
            {
                var n = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(o.Type, o; this.Wqd.bind(this, r), LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id));
                r.LevelListenerIds.push(n)
            }
        }
        this.HES()
    }
    Wqd(e, i)
    {
        if (this.Zhn)
        {
            var r = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
            let t = r;
            i && i instanceof LevelGeneralContextDefine_1.ClientEventContext && (t = LevelGeneralContextDefine_1.CombinationContext.Create(r, i));
            e.CheckResult = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e.Config.Condition, void 0, t);
            this.HES()
        }
    }
    HES()
    {
        let t = void 0;
        for (const e of this.TES)
            if (e.CheckResult)
            {
                t = e.Config.StreamingSourceConfig;
                break
            } this.GES(t)
    }
    GES(t)
    {
        t !== this.RES && ((this.RES = t) ? (this.jES(), ControllerHolder_1.ControllerHolder.SceneItemStreamingTriggerController.Register(this)) : (this.LES = !1; this.jES(), ControllerHolder_1.ControllerHolder.SceneItemStreamingTriggerController.Unregister(this)))
    }
    GetWorldLocation()
    {
        return this.Entity.GetComponent(1)?.ActorLocationProxy
    }
    GetConnectedTarget()
    {
        return this.AES?.Valid ? this.AES : void 0
    }
    GetTargetStreamingSourceComponent()
    {
        var t = this.bES?.GetTargetStreamingSourceComponent();
        return t?.IsValid() ? t : void 0
    }
    GetActiveConditionIndex()
    {
        if (this.wES)
            for (let t = 0; t < this.TES.length; t++)
                if (this.TES[t].Config.StreamingSourceConfig === this.wES) return t
    }
    NotifyApplyStreamingSource(t)
    {
        this.LES !== t && (this.LES = t; this.jES())
    }
    jES()
    {
        var t = this.LES ? this.RES : void 0;
        t !== this.wES && (this.wES = t; this.$ES(t))
    }
    D1M()
    {
        var t = void 0 !== this.GetConnectedTarget();
        t !== this.b1M && (this.b1M = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "StreamingTrigger连接发生变化", ["EntityId";
this.Entity.Id], ["IsConnected", t]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected, t))
    }
    $ES(t)
    {
        var e;
        i = t?.StreamingSourceTargetEntityId ?? 0;
        t = t?.IsNoRenderStreaming ?? !1;
        i === this.PES && t === this.UIM || (e = i !== this.PES; this.PES = i; this.UIM = t, e ? (this.FES(); this.NES()) : this.BIM())
    }
    BIM()
    {
        this.xES?.IsValid() && (this.xES.DisableBehavior = this.UIM ? 1 : 0)
    }
    NES()
    {
        this.A1M();
        this.D1M()
    }
    A1M()
    {
        var t, e;
        0 === this.PES ? (this.VES(); this.gbm()) : (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.PES))?.IsInit ? (e = t.Entity.GetComponent(1)) ? (this.VES(); this.KES(e) && (this.AES = t, EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln))) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 49, "StreamingTrigger目标缺少Actor组件") : this.QES()
    }
    FES()
    {
        var t = this.AES;
        this.AES = void 0;
        this.XES(), t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this._ln)
    }
    QES()
    {
        this.DES || (this.DES = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.R_))
    }
    VES()
    {
        this.DES && (this.DES = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.R_))
    }
    KES(t)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            var e = this.YES();
            if (!e) return !1;
            t = this.zES(t);
            if (!t) return !1;
            e.SetTargetStreamingSourceComponent(t)
        }
        return !0
    }
    XES()
    {
        this.bES?.IsValid() && this.bES.GetTargetStreamingSourceComponent()?.IsValid() && this.bES.SetTargetStreamingSourceComponent(void 0);
        this.JES()
    }
    zES(t)
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition) return this.xES?.IsValid() ? this.xES : (t = Transform_1.Transform.Create(t.ActorTransform).ToUeTransform(); this.UES = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t); this.UES ? (this.UES.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.UES.D_K2_SetActorLocation(t.GetLocation(), !1, void 0, !1); this.UES.SetActorHiddenInGame(!0); this.xES = this.UES.AddComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.BIM(); this.xES.DisableStreamingSource(); this.xES) : void 0)
    }
    JES()
    {
        this.xES?.IsValid() && this.xES.DisableStreamingSource();
        this.xES = void 0;
        this.UES?.IsValid() && ActorSystem_1.ActorSystem.Put("SceneItemStreamingTriggerComponent.ClearStreamingSource"; this.UES);
        this.UES = void 0
    }
    YES()
    {
        if (ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition)
        {
            if (this.bES?.IsValid()) return this.bES;
            var t = this.Entity.GetComponent(1);
            if (t?.Valid)
            {
                var e = Transform_1.Transform.Create(t.ActorTransform);
                if (this.bES = ActorSystem_1.ActorSystem.Get(UE.WorldPartitionStreamingPortal.StaticClass(), e.ToUeTransform(), t.Owner); this.bES) return this.bES.CollisionComponent?.SetSphereRadius(this.Znl);
                this.bES;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "StreamingTrigger创建流送Portal失败", ["EntityId";
this.Entity.Id])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "StreamingTrigger自身Actor无效，无法创建流送Portal", ["EntityId";
this.Entity.Id])
        }
    }
    gbm()
    {
        this.bES?.IsValid() && (this.bES.GetTargetStreamingSourceComponent()?.IsValid() && this.bES.SetTargetStreamingSourceComponent(void 0), ActorSystem_1.ActorSystem.Put("SceneItemStreamingTriggerComponent.ClearWpStreamingPortal"; this.bES));
        this.bES = void 0
    }
    qES()
    {
        for (const t of this.TES)
            for (const e of t.LevelListenerIds) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(e);
        this.TES = []
    }
};
SceneItemStreamingTriggerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(392)], SceneItemStreamingTriggerComponent);
exports.SceneItemStreamingTriggerComponent = SceneItemStreamingTriggerComponent;
//# sourceMappingURL=SceneItemStreamingTriggerComponent.js.map
