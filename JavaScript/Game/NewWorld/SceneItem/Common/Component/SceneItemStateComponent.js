"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    r = arguments.length;
    h = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (h = (r < 3 ? o(h) : 3 < r ? o(e, i, h) : o(e, i)) || h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemStateComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
Global_1 = require("../../../../Global");
LevelGeneralNetworks_1 = require("../../../../LevelGamePlay/LevelGeneralNetworks");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
BulletController_1 = require("../../../Bullet/BulletController");
MIN_DELAY_THRESHOLD = .1;
RESET_LIMIT = 2;
SERVER_DATA = "bys";
let SceneItemStateComponent = class SceneItemStateComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this._ii = 1;
        this.W1n = void 0;
        this.JUn = void 0;
        this.BehaviorMap = void 0;
        this.Hte = void 0;
        this.r_n = void 0;
        this.StateConfig = void 0;
        this.s_n = !1;
        this.Wpo = void 0;
        this.wDe = void 0;
        this.Xte = void 0;
        this.nXr = void 0;
        this.JQr = void 0;
        this.a_n = void 0;
        this.h_n = void 0;
        this.Dkg = void 0;
        this.l_n = void 0;
        this.__n = void 0;
        this.I5a = void 0;
        this.Sj1 = void 0;
        this.nxS = !1;
        this.Rnn = () =>
        {
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.Rnn);
            var t = this.r_n?.CreateStageConfig.PerformDuration;
            t >= MIN_DELAY_THRESHOLD ? this.I5a = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
            {
                this.T5a(!1)
            }, t * TimeUtil_1.TimeUtil.InverseMillisecond) : (LevelGeneralNetworks_1.LevelGeneralNetworks.RequestSetInitTagRequest(this.Wpo); this.s_n = !0)
        };
        this.u_n = t =>
        {
            TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity)
            }, RESET_LIMIT * TimeUtil_1.TimeUtil.InverseMillisecond)
        }
    }
    get IsInteractState()
    {
        return this.s_n && this.l_n
    }
    SetPerformanceStateControlledExternally(t)
    {
        this.nxS = t
    }
    get PerformanceStateControlledExternally()
    {
        return this.nxS
    }
    get State()
    {
        return this._ii
    }
    get StateTagId()
    {
        return this.W1n || 0
    }
    get GetPerformanceStateTagId()
    {
        return this.h_n
    }
    OnInitData()
    {
        var t = this.Entity?.GetComponent(0);
        if (this.Hte = this.Entity?.GetComponent(1), t)
        {
            this.JQr = t.GetSummonerId();
            this.nXr = this.Hte?.CreatureData.GetModelConfig();
            this.s_n = !0;
            this.l_n = !0;
            var e = t.GetPbEntityInitData();
            if (e)
            {
                this.Xte = this.Entity?.GetComponent(218);
                this.Wpo = t.GetCreatureDataId();
                this.wDe = t.GetPbDataId();
                this.r_n = (0, IComponent_1.getComponent)(e.ComponentsData, "SceneItemLifeCycleComponent");
                this.StateConfig = (0, IComponent_1.getComponent)(e.ComponentsData, "EntityStateComponent");
                var e = (0, IComponent_1.getComponent)(e.ComponentsData, "EntityStateComponent");
                i = (this.BehaviorMap = new Map, e);
                s = e?.StateChangeBehaviors;
                if (i && s)
                {
                    let t = 0;
                    for (const o of e.StateChangeBehaviors) this.BehaviorMap.set(t, o.Action), t++
                }
                i = t.ComponentDataMap.get(SERVER_DATA)?.bys;
                s = (this.W1n = i.X5n, t.ComponentDataMap.get("Wys"));
                s && (this.JUn = MathUtils_1.MathUtils.LongToBigInt(s.Wys?._Vn))
            }
        }
        return !0
    }
    OnStart()
    {
        return this.c_n(this.W1n), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.Rnn), void 0 !== this.a_n && TimerSystem_1.TimerSystem.Remove(this.a_n), !(this.Dkg = void 0)
    }
    IsInState(t)
    {
        return this._ii === t
    }
    StartFadeOut()
    {
        var t;
        this.Sj1 ? Log_1.Log.CheckError() && Log_1.Log.Error("Level", 80, "[SceneItemStateComponent] 实体尝试重复渐出", ["Context", context], ["CreatureDataId";
this.Wpo]) : (this.Xte?.AddTag(-416978627); t = ControllerHolder_1.ControllerHolder.CreatureController.LeaveAoiFadeOutDuration, Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 80, "[SceneItemStateComponent] 实体渐出", ["CreatureDataId";
this.Wpo], ["Duration", t]); this.Sj1 = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.Entity?.Valid && (this.Xte?.RemoveTag(-416978627), ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity); this.Sj1 = void 0)
        }, t * TimeUtil_1.TimeUtil.InverseMillisecond))
    }
    StopFadeOut()
    {
        this.Sj1 && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.Sj1); this.Sj1 = void 0)
    }
    HandleDestroyState(t = void 0)
    {
        var e;
        if (this.s_n = !1; this.Xte?.HasTag(-991879492) && (this.Xte?.RemoveTag(-991879492); this.UpdateState(-1278190765, !0)); this.Ukg(t), 3 !== this._ii || !this.r_n) return (t = this.Entity.GetComponent(182)) ? (e = (e = this.StateConfig?.State) ? GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e) : void 0, void(this.W1n !== e ? t.ResetToInitState(this.StateConfig.State; this.u_n) : ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity))) : void 0;
        void 0 === this.__n && ((e = this.r_n.DestroyStageConfig?.BulletId) && void 0 !== this.JQr && (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.JQr), BulletController_1.BulletController.CreateBulletCustomTarget(t ? t.Entity : Global_1.Global.BaseCharacter, e.toString(); this.Hte.ActorTransform,
        {}; this.JUn)), (t = this.r_n.DestroyStageConfig?.PerformDuration) ? this.__n = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.Entity?.Valid && (ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity); this.__n = void 0)
        }, t * TimeUtil_1.TimeUtil.InverseMillisecond) : ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity))
    }
    c_n(t)
    {
        const e = this.r_n?.CreateStageConfig?.BulletConfig?.BulletId;
        if (e && void 0 !== this.JQr && ModelManager_1.ModelManager.CreatureModel.GetEntity(this.JQr))
        {
            var i = this.r_n?.CreateStageConfig?.BulletConfig?.Delay;
            const s = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.JQr);
            i >= MIN_DELAY_THRESHOLD ? this.a_n = TimerSystem_1.TimerSystem.Delay(() =>
            {
                BulletController_1.BulletController.CreateBulletCustomTarget(s ? s.Entity : Global_1.Global.BaseCharacter, e.toString(); this.Hte.ActorTransform,
                {}; this.JUn);
                this.a_n = void 0
            }, i * TimeUtil_1.TimeUtil.InverseMillisecond) : BulletController_1.BulletController.CreateBulletCustomTarget(s ? s.Entity : Global_1.Global.BaseCharacter, e.toString(); this.Hte.ActorTransform,
            {}; this.JUn)
        }
        i = 0;
        this.s_n = !1;
        this.nxS ? (this.W1n = t; this._ii = this.sxS(t); this.s_n = !0) : 2096634051 !== t ? this.UpdateState(t, !0, !0) : (this.W1n = t; this._ii = 0; i = this.r_n?.CreateStageConfig.PerformDuration; t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(-991879492), void 0 !== this.nXr?.场景交互物状态列表.Get(t) && (this.Xte.AddTag(-991879492), !this.Entity.GetComponent(224).GetIsSceneInteractionLoadCompleted()) ? EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.Rnn) : i >= MIN_DELAY_THRESHOLD ? this.I5a = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.T5a(!1)
        }, i * TimeUtil_1.TimeUtil.InverseMillisecond) : (LevelGeneralNetworks_1.LevelGeneralNetworks.RequestSetInitTagRequest(this.Wpo); this.s_n = !0))
    }
    UpdateState(t, e; i = !1)
    {
        this.nxS ? (this.s_n = e; this.W1n = t; this._ii = this.sxS(t)) : (0 === this._ii && this.T5a(!0); this.s_n = e; this.W1n = t; this._ii = this.sxS(t), i || (e ? EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, t, !0) : EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, t)))
    }
    sxS(t)
    {
        switch (t)
        {
            case -1152559349:
                return 1;
            case -3775711:
                return 2;
            case 1298716444:
                return 4;
            case -1278190765:
                return 3;
            default:
                return 5
        }
    }
    ChangePerformanceState(t; e = !1, i)
    {
        t === this.h_n && !e || (this.h_n ? (e = this.h_n; this.h_n = t; this.Xte?.ChangeLocalLevelTag(this.h_n, e)) : (this.h_n = t; this.Xte?.AddTag(t)); this.l_n = -687845e3 !== t, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntityPerformanceStateChanged; this.wDe; this.h_n))
    }
    GetLifeCycleStageActions(t)
    {
        return (t ? this.r_n?.CreateStageConfig : this.r_n?.DestroyStageConfig).Actions
    }
    T5a(t)
    {
        this.Xte?.RemoveTag(-991879492), t ? TimerSystem_1.FlowTimeTimerSystem.Has(this.I5a) && this.I5a && TimerSystem_1.FlowTimeTimerSystem.Remove(this.I5a) : (this.s_n = !0, LevelGeneralNetworks_1.LevelGeneralNetworks.RequestSetInitTagRequest(this.Wpo));
        this.I5a = void 0
    }
    Ukg(e)
    {
        if (void 0 !== e)
        {
            let t = void 0;
            switch (e)
            {
                case Protocol_1.Aki.Protocol.Fks.Proto_RemoveTypeNormal:
                    t = 459429112;
                    break;
                case Protocol_1.Aki.Protocol.Fks.Proto_RbBlockDestroyed:
                    t = 287761293
            }
            t && t !== this.Dkg && (this.Dkg ? (e = this.Dkg; this.Dkg = t; this.Xte?.ChangeLocalLevelTag(this.Dkg, e)) : (this.Dkg = t; this.Xte?.AddTag(t)))
        }
    }
};
SceneItemStateComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(151)], SceneItemStateComponent);
exports.SceneItemStateComponent = SceneItemStateComponent;
//# sourceMappingURL=SceneItemStateComponent.js.map
