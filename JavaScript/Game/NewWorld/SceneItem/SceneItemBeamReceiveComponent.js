"use strict";
var SceneItemBeamReceiveComponent_1, __decorate = this && this.__decorate || function (e, t, i, s) {
    var h, n = arguments.length,
        r = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, s);
    else
        for (var o = e.length - 1; 0 <= o; o--)(h = e[o]) && (r = (n < 3 ? h(r) : 3 < n ? h(t, i, r) : h(t, i)) ||
            r);
    return 3 < n && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemBeamReceiveComponent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LevelGamePlayController_1 = require("../../LevelGamePlay/LevelGamePlayController"),
    BattleUiDefine_1 = require("../../Module/BattleUi/BattleUiDefine"),
    castingPerformTag = -308662637,
    stopCastingPerformTag = -1101371633;
let SceneItemBeamReceiveComponent = SceneItemBeamReceiveComponent_1 =
    class SceneItemBeamReceiveComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Lo = void 0, this.EIe = void 0, this.Hte = void 0, this.Lie = void 0, this
                .$mn = 0, this.Ymn = 0, this.Jmn = void 0, this.ywC = void 0, this.rmC = void 0, this.SwC = void 0,
                this.Rnn = () => {
                    var e;
                    this.Lo?.ReceiveTarget && ((e = this.Hte.GetReferenceActor(this.Lo.ReceiveTarget)) ? this.SwC =
                        e : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 93,
                            "[BeamReceiveComp] 限定光线接收对象不存在，将不设置接收对象限制", ["PbDataId", this.EIe?.GetPbDataId()], [
                                "CreatureDataId", this.EIe?.GetCreatureDataId()
                            ], ["ReceiveTarget", this.Lo.ReceiveTarget]))
                }, this.zmn = e => {
                    var t = this.EIe.GetEntityOnlineInteractType();
                    LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(t) && 1 !== this
                        .$mn && (this.ywC = e, (t = this.ywC?.Entity?.GetComponent(231)) && (this.rmC = t), this
                            .SwC ? (this.MwC() && this.EwC(), EventSystem_1.EventSystem.HasWithTarget(this.Entity,
                                    EventDefine_1.EEventName.BeamCastActorChange, this.IwC) || EventSystem_1
                                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                                    .BeamCastActorChange, this.IwC)) : this.EwC())
                }, this.IwC = () => {
                    var e;
                    this.SwC && this.rmC && ((e = this.SwC === this.rmC.GetBeamCastingActor(0)) && 0 === this.$mn ?
                        this.EwC() : e || 0 === this.$mn || this.TwC(!1, !0, this.ywC))
                }, this.idn = e => {
                    this.TwC(!0, !0, e)
                }, this.NBC = e => {
                    var t = this.EIe.GetEntityOnlineInteractType();
                    LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(t) && (this.$mn = 3,
                        this.Zmn(3), this.Jmn && TimerSystem_1.TimerSystem.Has(this.Jmn) && TimerSystem_1
                        .TimerSystem.Remove(this.Jmn), this.Jmn = void 0, this.edn(Protocol_1.Aki.Protocol._ks
                            .Proto_CompleteAction))
                }
        }
        OnInitData(e) {
            this.EIe = this.Entity.GetComponent(0);
            e = e.GetParam(SceneItemBeamReceiveComponent_1)[0];
            return e ? (this.Lo = e, this.Ymn = this.Lo.Duration * BattleUiDefine_1.SECOND_TO_MILLISECOND, !0) : (
                Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[BeamReceiveComp] 组件配置缺失", [
                    "PbDataId", this.EIe?.GetPbDataId()
                ]), !1)
        }
        OnActivate() {
            this.Hte = this.Entity.GetComponent(218), this.Lie = this.Entity.GetComponent(212), this.Hte
                .GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(this
                    .Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted, this.Rnn), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.BeamCastStart, this.zmn),
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.BeamCastStop, this
                    .idn)
        }
        OnEnd() {
            return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.BeamCastStart, this
                    .zmn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .BeamCastStart, this.zmn), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1
                    .EEventName.BeamCastStop, this.idn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.BeamCastStop, this.idn), EventSystem_1.EventSystem.HasWithTarget(this
                    .Entity, EventDefine_1.EEventName.BeamCastActorChange, this.IwC) && EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.BeamCastActorChange, this.IwC), this.rmC =
                void 0, !(this.SwC = void 0)
        }
        OnChangeTimeDilation(e) {
            this.Jmn && TimerSystem_1.TimerSystem.Has(this.Jmn) && (0 == (e = e * (this.Entity.GetComponent(136)
                    ?.CurrentTimeScale ?? 1)) ? TimerSystem_1.TimerSystem.IsPause(this.Jmn) || TimerSystem_1
                .TimerSystem.Pause(this.Jmn) : 0 < e && (TimerSystem_1.TimerSystem.IsPause(this.Jmn) &&
                    TimerSystem_1.TimerSystem.Resume(this.Jmn), TimerSystem_1.TimerSystem.ChangeDilation(this
                        .Jmn, e)))
        }
        Zmn(e) {
            switch (e) {
                case 0:
                    this.Lie?.HasTag(castingPerformTag) && this.Lie?.RemoveTag(castingPerformTag), this.Lie?.HasTag(
                            stopCastingPerformTag) || this.Lie?.AddTag(stopCastingPerformTag), this.Hte
                        ?.SetActiveTagSequencePlaybackProgress(GameplayTagUtils_1.GameplayTagUtils
                            .GetGameplayTagById(castingPerformTag), 1);
                    break;
                case 1:
                    this.Lie?.HasTag(stopCastingPerformTag) && this.Lie?.RemoveTag(stopCastingPerformTag), this.Lie
                        ?.HasTag(castingPerformTag) || this.Lie?.AddTag(castingPerformTag), this.Hte
                        ?.SetActiveTagSequenceDurationTime(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(
                            castingPerformTag), this.Lo.Duration), this.Hte?.SetActiveTagSequencePlaybackProgress(
                            GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(castingPerformTag), 0);
                    break;
                case 3:
                    this.Hte?.SetActiveTagSequencePlaybackProgress(GameplayTagUtils_1.GameplayTagUtils
                            .GetGameplayTagById(castingPerformTag), 1), this.Lie?.HasTag(castingPerformTag) && this
                        .Lie?.RemoveTag(castingPerformTag), this.Lie?.HasTag(stopCastingPerformTag) && this.Lie
                        ?.RemoveTag(stopCastingPerformTag)
            }
        }
        EwC() {
            3 !== this.$mn && (this.$mn = 1, this.Zmn(1), this.edn(Protocol_1.Aki.Protocol._ks.Proto_BeginAction),
                    this.Lo?.ReceiveCondition ? this.$mn = 2 : this.tdn(), this.rmC) && EventSystem_1.EventSystem
                .EmitWithTarget(this.Entity, EventDefine_1.EEventName.BeamReflectStart)
        }
        TwC(e, t, i) {
            var s = this.EIe.GetEntityOnlineInteractType();
            LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(s) && 0 !== this.$mn && (
                this.$mn = 0, this.Zmn(0), this.Jmn && TimerSystem_1.TimerSystem.Has(this.Jmn) && TimerSystem_1
                .TimerSystem.Remove(this.Jmn), e && (EventSystem_1.EventSystem.HasWithTarget(this.Entity,
                        EventDefine_1.EEventName.BeamCastActorChange, this.IwC) && EventSystem_1.EventSystem
                    .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.BeamCastActorChange, this.IwC), this
                    .rmC = void 0, this.ywC = void 0), this.Jmn = void 0, t && this.edn(Protocol_1.Aki.Protocol
                    ._ks.Proto_StopAction), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                    .EEventName.BeamReflectStop))
        }
        tdn() {
            var e;
            3 !== this.$mn && (0 === this.Ymn ? this.NBC(this.ywC) : this.Jmn && TimerSystem_1.TimerSystem.Has(this
                .Jmn) || (this.Jmn = TimerSystem_1.TimerSystem.Delay(() => {
                this.NBC(this.ywC)
            }, this.Ymn), this.Jmn && (e = this.Entity.GetComponent(136)
                ?.CurrentTimeScale ?? 1, 0 == (e = this.TimeDilation * e) ? TimerSystem_1.TimerSystem
                .Pause(this.Jmn) : 0 < e && TimerSystem_1.TimerSystem.ChangeDilation(this.Jmn, e))))
        }
        OnNotifyBeamReceive(e) {
            e.SDC ? this.MwC() && this.tdn() : (this.TwC(!1, !1, this.ywC), this.$mn = 2)
        }
        edn(t) {
            var e = Protocol_1.Aki.Protocol.Cgs.create();
            e.F4n = this.EIe.GetCreatureDataId(), e.c6n = t, Net_1.Net.Call(21737, e, e => {
                e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "SceneItem", 39, "[BeamReceiveComp] 请求执行光线接收行为出错", ["PbDataId", this.EIe
                        ?.GetPbDataId()
                    ], ["CreatureDataId", this.EIe?.GetCreatureDataId()], ["EntityBeamReceiveType", t],
                    ["Response", e])
            })
        }
        MwC() {
            return !!this.rmC && this.rmC.GetBeamCastingActor(0) === this.SwC
        }
        GetBeamReceiveActions(e) {
            switch (e) {
                case Protocol_1.Aki.Protocol._ks.Proto_BeginAction:
                    return this.Lo?.BeginActions;
                case Protocol_1.Aki.Protocol._ks.Proto_CompleteAction:
                    return this.Lo?.CompleteActions;
                case Protocol_1.Aki.Protocol._ks.Proto_StopAction:
                    return this.Lo?.StopActions;
                default:
                    return
            }
        }
        GetBeamReceiveDirection() {
            if (this.rmC) return this.rmC.GetBeamCastWorldDir(0)
        }
        GetBeamReceiveEndPoint() {
            if (this.rmC) return this.rmC.GetBeamCastEndPoint(0)
        }
        CanReceiveBeam() {
            return 0 !== this.$mn
        }
    };
SceneItemBeamReceiveComponent = SceneItemBeamReceiveComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)
    (229)
], SceneItemBeamReceiveComponent), exports.SceneItemBeamReceiveComponent = SceneItemBeamReceiveComponent;
//# sourceMappingURL=SceneItemBeamReceiveComponent.js.map
