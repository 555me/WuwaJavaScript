"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowSequence = exports.INVALID_INDEX = exports.FINISH_INDEX = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    HoldingHandsController_1 = require("../../HoldHands/HoldingHandsController"),
    MovementLockController_1 = require("../../MovementLock/MovementLockController"),
    TeleportController_1 = require("../../Teleport/TeleportController"),
    PlotController_1 = require("../PlotController"),
    SequenceController_1 = require("../Sequence/SequenceController"),
    FlowNetworks_1 = require("./FlowNetworks");
exports.FINISH_INDEX = -1, exports.INVALID_INDEX = -2;
class FlowSequence {
    constructor() {
        this.f$i = !1, this.p$i = !1, this.v$i = void 0, this.M$i = new Map, this.E$i = exports.INVALID_INDEX, this
            .S$i = void 0, this.nx = void 0, this.y$i = !1, this.I$i = !1, this.T$i = !1, this.L$i = 0, this.D$i =
            void 0, this.R$i = [], this.Djs = new Map, this.Ajs = new Map, this.SubtitleActionPromise = void 0, this
            .OptionActionPromise = void 0, this.fkl = new Map, this.L9_ = new Map, this.Q9u = void 0, this.njc =
            new Array, this.U$i = -1, this.A$i = !1, this.owt = e => {
                e *= 1e3;
                e > TimerSystem_1.MIN_TIME && e < TimerSystem_1.MAX_TIME ? this.Q9u = TimerSystem_1.TimerSystem
                    .Delay(() => {
                        ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), this.Q9u = void 0
                    }, e) : ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence] Seq开始播放允许跳过", ["time", e])
            }, this.P$i = () => {
                this.nx.CurTalkId = -1, this.nx.CurOptionId = -1, this.nx.CurSubActionId = 0, this.nx.CurShowTalk =
                    void 0, this.nx.CurShowTalkActionId = 0, ModelManager_1.ModelManager.PlotModel.GrayOptionMap
                    .clear(), ModelManager_1.ModelManager.PlotModel.CurShowTalk = void 0, ModelManager_1
                    .ModelManager.PlotModel.OptionEnable = !0, ControllerHolder_1.ControllerHolder.FlowController
                    .EnableSkip(!1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequencePlay,
                        this.owt), this.Clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                        "[FlowSequence] 停止"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .PlotEndShowTalk), ControllerHolder_1.ControllerHolder.FlowController.RunNextAction()
            }, this.x$i = e => {
                var t;
                this.SubtitleActionPromise && (t = this.SubtitleActionPromise, this.SubtitleActionPromise = void 0,
                    t.SetResult()), this.T$i && e && (this.w$i() ? this.OnSelectOption(ControllerHolder_1
                        .ControllerHolder.FlowController.GetRecommendedOption(this.S$i)) : this.L$i >= this.v$i
                    .TalkItems.length ? this.OnSequenceStop() : (t = this.v$i.TalkItems[this.L$i].Id, this
                        .OnSubtitleStart(t), this.OnSubtitleEnd(t)))
            }, this.B$i = e => {
                var t;
                this.OptionActionPromise && (t = this.OptionActionPromise, this.OptionActionPromise = void 0, t
                    .SetResult()), e && this.T$i && (this.L$i >= this.v$i.TalkItems.length ? this
                    .OnSequenceStop() : (t = this.v$i.TalkItems[this.L$i].Id, this.OnSubtitleStart(t), this
                        .OnSubtitleEnd(t)))
            }, this.OnSequenceStop = () => {
                this.b$i(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence] Seq播放完毕"), this
                    .p$i = !1, this.Stop()
            }
    }
    get IsInit() {
        return this.f$i
    }
    get IsPlaying() {
        return this.p$i
    }
    Clear() {
        this.f$i = !1, this.p$i = !1, this.v$i = void 0, this.M$i.clear(), this.E$i = exports.INVALID_INDEX, this
            .S$i = void 0, this.nx = void 0, this.y$i = !1, this.I$i = !1, this.T$i = !1, this.L$i = void 0, this
            .D$i = void 0, this.R$i.length = 0, this.Djs.clear(), this.Ajs.clear(), this.U$i = -1, this.A$i = !1,
            this.fkl.clear(), this.L9_.clear(), this.Q9u?.Remove(), this.Q9u = void 0, this.njc.length = 0, Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "清理引用数据-FlowSequence")
    }
    Init(e, t) {
        this.Clear(), this.v$i = e, !this.v$i || StringUtils_1.StringUtils.IsEmpty(this.v$i.SequenceDataAsset) ?
            ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence] 配置错误") : (this.v$i
                .TalkSequence?.forEach((e, t) => {
                    e.forEach(e => {
                        this.M$i.has(e) ? ControllerHolder_1.ControllerHolder.FlowController.LogError(
                            "[FlowSequence] 初始化分段时Id重复") : this.M$i.set(e, t)
                    })
                }), this.nx = t, this.nx.CurTalkId = -1, this.nx.CurOptionId = -1, this.nx.CurSubActionId = 0, this
                .E$i = 0, this.L$i = 0, this.f$i = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .PlotSequencePlay, this.owt))
    }
    Start(e) {
        if (this.IsInit && !this.IsPlaying) {
            this.p$i = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence] 开始"), "LevelA" ===
                ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? ModelManager_1.ModelManager
                .SequenceModel.Type = 0 : "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel &&
                (ModelManager_1.ModelManager.SequenceModel.Type = 1), ControllerHolder_1.ControllerHolder
                .PlotController.PlotViewManager.EmitPlotStartShowTalk(this.v$i), ModelManager_1.ModelManager
                .PlotModel.CurShowTalk = this.v$i;
            const i = new Array,
                o = (this.v$i.TalkFrameEvents?.forEach(e => {
                    var t;
                    i.push(e.FrameEvent), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.has(e
                        .Position?.TalkItemId) ? (t = ModelManager_1.ModelManager.SequenceModel
                        .FrameEventsMap.get(e.Position.TalkItemId)) && (t.add(e.FrameEvent.EventKey),
                        ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.set(e.Position
                            .TalkItemId, t)) : ((t = new Set)
                        .add(e.FrameEvent.EventKey), ModelManager_1.ModelManager.SequenceModel
                        .FrameEventsMap.set(e.Position.TalkItemId, t))
                }), []);
            var t;
            "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && this.v$i.TalkItems?.forEach(
                e => {
                    e.TidTalk && e.PlayVoice && o.push(e.TidTalk)
                }), this.nx.IsBackground ? (SequenceController_1.SequenceController.ManualFinish(),
                SequenceController_1.SequenceController.LoadData({
                    Path: this.v$i.SequenceDataAsset,
                    ResetCamera: this.v$i.ResetCamera,
                    FrameEvents: i
                }, () => {
                    this.Skip()
                })) : (t = "ControlEntity" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel,
                SequenceController_1.SequenceController.Play({
                    Path: this.v$i.SequenceDataAsset,
                    ResetCamera: this.v$i.ResetCamera,
                    FrameEvents: i,
                    SeqBlendAnim: this.v$i.SeqBlendAnim
                }, o, this.OnSequenceStop, !t, !0, this.nx.IsWaitRenderData, 1, e, t))
        }
    }
    Stop(e = 0) {
        this.IsInit && (this.IsPlaying && (this.p$i = !1, SequenceController_1.SequenceController.ManualFinish()),
            this.q$i()
            .finally(this.P$i))
    }
    async q$i() {
        if (await PlotController_1.PlotController.CheckFormation(), await PlotController_1.PlotController
            .CheckSwitchSubLevel(), 2 === MovementLockController_1.MovementLockController.LockMode &&
            await ControllerHolder_1.ControllerHolder.GameModeController?.ResetStreamingSourceAttachment(), this
            .T$i && !ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) {
            var e = this.S$i ? this.M$i.get(this.S$i.Id) : 0;
            0 <= e && e < this.R$i.length && this.R$i[e] && (ModelManager_1.ModelManager.PlotModel.IsFadeIn = !0),
                this.D$i && ((e = e < this.D$i.length ? this.D$i[e] : void 0) ? (Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Plot", 26, "SaveFinalPos", ["transform", e]), await TeleportController_1
                    .TeleportController.TeleportToPositionNoLoading(e.GetLocation()
                        .ToUeVector(), e.GetRotation()
                        .Rotator()
                        .ToUeRotator(), "FlowSequence.Stop", !1), FlowNetworks_1.FlowNetworks
                    .RequestSeqEndPosition(this.nx, e.GetLocation(), e.GetRotation()
                        .Rotator())) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26,
                    "剧情SeqDA的FinalPos未配置，跳过时最终位置将不准确，联系策划修改"));
            for (const s of this.njc) {
                var t, i, o = ModelManager_1.ModelManager.HoldingHandsModel.GetRelation(s.toString());
                o && (t = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(o.Leader?.Entity), i =
                        ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(o.Follower?.Entity), t) && i &&
                    HoldingHandsController_1.HoldingHandsController.RequestHoldHands(o.Key, t, i, o.LeaderHandType,
                        !1, !1, "FlowSequence结束")
            }
        }
    }
    Skip() {
        if (this.IsInit && this.IsPlaying && !this.T$i) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence] 执行跳过"), this.T$i = !0, 0 !==
                ModelManager_1.ModelManager.SequenceModel.CurFinalPos?.length && (this.D$i = Object.assign([],
                    ModelManager_1.ModelManager.SequenceModel.CurFinalPos)), ModelManager_1.ModelManager
                .SequenceModel.IsFadeEnd.forEach(e => {
                    this.R$i.push(e)
                }), ModelManager_1.ModelManager.SequenceModel.FrameEvents.forEach((e, t) => {
                    this.Ajs.set(t, e)
                }), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.forEach((e, t) => {
                    this.Djs.set(t, e)
                }), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.forEach((e, t) => {
                    this.Djs.set(t, e)
                });
            for (const t of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1
                .ControllerHolder.CreatureController.SetEntityEnable(t, !0, "显示NPC", !1);
            var e;
            ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear(), ModelManager_1.ModelManager
                .SequenceModel.PlotBindingVehicle?.Entity && (ControllerHolder_1.ControllerHolder.CreatureController
                    .SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !0,
                        "Plot enable vehicle", !1), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle =
                    void 0);
            for (const i of ModelManager_1.ModelManager.SequenceModel.NpcGroupPerform) this.njc.push(i);
            if (SequenceController_1.SequenceController.ManualFinish(), this.p$i = !1, 0 < this.fkl.size)
                for (const o of this.fkl.keys()) this.OnQteEnd(o);
            this.y$i ? this.OnSubtitleEnd(this.S$i.Id) : this.w$i() && !this.I$i ? (this
                    .RunSequenceFrameEventsWhenSkip(this.S$i?.Id), this.OnSelectOption(ControllerHolder_1
                        .ControllerHolder.FlowController.GetRecommendedOption(this.S$i))) : this.L$i >= this.v$i
                .TalkItems.length ? (this.RunSequenceFrameEventsWhenSkip(this.S$i?.Id), this.OnSequenceStop()) : (
                    this.RunSequenceFrameEventsWhenSkip(this.S$i?.Id), e = this.v$i.TalkItems[this.L$i].Id, this
                    .OnSubtitleStart(e), this.OnSubtitleEnd(e))
        }
    }
    w$i() {
        return !!this.S$i?.Options && 0 < this.S$i?.Options?.length
    }
    b$i() {
        this.A$i && !this.I$i && ControllerHolder_1.ControllerHolder.FlowController.LogError("遗漏选项", [
            "Miss TalkItem Id", this.U$i
        ]), this.U$i = this.S$i?.Id ?? -1, this.A$i = this.w$i()
    }
    OnJumpTalk(t) {
        this.IsInit && (this.E$i = this.M$i.get(t) ?? exports.FINISH_INDEX, SequenceController_1.SequenceController
            .SetNextSequenceIndex(this.E$i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                "[FlowSequence] JumpTalk设置下个分支Seq", ["NextIndex", this.E$i]), this.L$i = this.v$i.TalkItems
            .findIndex(e => e.Id === t), this.T$i) && (this.OnSubtitleStart(t), this.OnSubtitleEnd(t))
    }
    OnFinishTalk() {
        this.IsInit && (this.E$i = exports.FINISH_INDEX, SequenceController_1.SequenceController
            .SetNextSequenceIndex(this.E$i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                "[FlowSequence] FinishTalk设置结束"), this.T$i) && this.OnSequenceStop()
    }
    OnSubtitleStart(t) {
        var e;
        this.IsInit && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[FlowSequence][Subtitle] 字幕显示", [
                "talkId", t
            ]), e = this.v$i.TalkItems.find(e => e.Id === t), this.GetNextTalkItem()
            .Id !== t && (ControllerHolder_1.ControllerHolder.FlowController.LogError(
                "[FlowSequence][Subtitle] Seq字幕顺序与编辑器对不上", ["talkId", t], ["SeqIndex", ModelManager_1
                    .ModelManager.SequenceModel.SubSeqIndex
                ], ["index in seq", this.L$i]), this.L$i = this.v$i.TalkItems.indexOf(e)), this.L$i++, e ||
            ControllerHolder_1.ControllerHolder.FlowController.LogError(
                "[FlowSequence][Subtitle] 依赖编辑器的Seq找不到字幕", ["talkItem.ID", t]), this.y$i = !0, this.nx
            .CurTalkId = t, this.nx.CurOptionId = -1, this.S$i = e, this.b$i(), this.I$i = !1)
    }
    OnSubtitleEnd(e) {
        return this.T$i && this.RunSequenceFrameEventsWhenSkip(e), !(!this.IsInit || !this.y$i || (void 0 !== e &&
            this.S$i.Id !== e ? (ControllerHolder_1.ControllerHolder.FlowController.LogError(
                "[FlowSequence] 结束对话Id错误", ["id", e], ["cur", this.S$i.Id]), 1) : (this.y$i = !1, this
                .SubtitleActionPromise = new CustomPromise_1.CustomPromise, Log_1.Log.CheckInfo() && Log_1
                .Log.Info("Plot", 26, "[FlowSequence][Subtitle] 字幕关闭"), this.G$i(this.S$i.Actions, this
                .x$i), 0)))
    }
    OnQteStart(t) {
        var e = this.v$i.TalkItems.find(e => e.Id === t);
        this.GetNextTalkItem()
            .Id !== t && (ControllerHolder_1.ControllerHolder.FlowController.LogError(
                "[FlowSequence][Subtitle] Qte在Seq中顺序与编辑器不符合", ["id", t], ["SeqIndex", ModelManager_1
                    .ModelManager.SequenceModel.SubSeqIndex
                ], ["index in seq", this.L$i]), this.L$i = this.v$i.TalkItems.indexOf(e)), this.L$i++;
        return this.fkl.set(t, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26,
            "[FlowSequence][Subtitle] Qte开启", ["id", t]), e.QteId
    }
    OnQteExecute(t, i) {
        var o = this.fkl.get(t);
        if (o && (this.L9_.set(t, -1), o.Options) && 0 !== o.Options.length)
            for (let e = 0; e < o.Options.length; e++) {
                var s = o.Options[e];
                if (s.TypeParams) switch (s.TypeParams.Type) {
                    case "QteSucceed":
                        i && (this.w9_(o, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 26,
                            "[FlowSequence][Subtitle] Qte成功执行", ["id", t], ["optionIndex", e]);
                        break;
                    case "QteFailed":
                        i || (this.w9_(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26,
                            "[FlowSequence][Subtitle] Qte失败执行", ["id", t], ["optionIndex", e]));
                        break;
                    case "QteSucceedDelayExec":
                        i && this.L9_.set(t, e);
                        break;
                    case "QteFailedDelayExec":
                        i || this.L9_.set(t, e)
                }
            }
    }
    OnQteEnd(e) {
        if (this.fkl.has(e)) {
            if (!this.L9_.has(e)) {
                if (!this.T$i) return;
                this.OnQteExecute(e, !1)
            }
            var t = this.fkl.get(e),
                i = this.L9_.get(e);
            this.L9_.delete(e), this.fkl.delete(e), -1 !== i && (this.w9_(t, i), Log_1.Log.CheckInfo()) && Log_1.Log
                .Info("Plot", 26, "[FlowSequence][Subtitle] Qte关闭", ["id", e], ["delay option index", i], [
                    "delay no more", this.T$i
                ])
        }
    }
    OnSelectOption(e) {
        if (!this.IsInit) return !1;
        if (-1 !== this.nx.CurOptionId || this.I$i) return !1;
        this.I$i = !0;
        var t, i, o = this.S$i;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[FlowSequence] 选择选项", ["index", e]), i = e < (
            t = o.Options?.length ?? 0) ? o.Options[e].Actions : void 0, t <= e ? (ControllerHolder_1
            .ControllerHolder.FlowController.LogError("[FlowSequence] 选项超出下标"), !1) : (ControllerHolder_1
            .ControllerHolder.FlowController.SelectOption(o.Id, e), this.OptionActionPromise =
            new CustomPromise_1.CustomPromise, this.G$i(i, this.B$i), !0)
    }
    w9_(e, t) {
        e.Options && 0 !== e.Options.length && (ControllerHolder_1.ControllerHolder.FlowController.SelectOption(e
            .Id, t), this.G$i(e.Options[t].Actions, void 0, !0))
    }
    G$i(e, t, i = !1) {
        ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(e, e => {
            t?.(e)
        }, i)
    }
    CreateSubtitleFromTalkItem(t) {
        var e;
        if (this.IsInit) return (e = this.v$i.TalkItems.find(e => e.Id === t)) || ControllerHolder_1
            .ControllerHolder.FlowController.LogError("[FlowSequence] 剧情Seq找不到字幕", ["talkId", t]), e
    }
    GetNextTalkItem() {
        return void 0 !== this.L$i && void 0 !== this.v$i && 0 < this.v$i.TalkItems.length && this.v$i.TalkItems
            .length > this.L$i ? this.v$i.TalkItems[this.L$i] : void 0
    }
    RunSequenceFrameEventsWhenSkip(i) {
        if (i) {
            let e = void 0;
            (e = this.Djs.has(i) ? this.Djs.get(i) : e) && e.forEach(e => {
                var t = this.Ajs.get(e);
                t && 0 !== t.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                        "RunSequenceFrameEventsWhenSkip", ["id", i], ["key", e]), ControllerHolder_1
                    .ControllerHolder.FlowController.ExecuteSubActions(t, () => {}))
            })
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "RunSequenceFrameEventsWhenSkip 但id为空")
    }
    GetAllQte() {
        const t = new Array;
        return this.v$i?.TalkItems.forEach(e => {
            "QTE" === e.Type && t.push(e.QteId)
        }), t
    }
}
exports.FlowSequence = FlowSequence;
//# sourceMappingURL=FlowSequence.js.map
