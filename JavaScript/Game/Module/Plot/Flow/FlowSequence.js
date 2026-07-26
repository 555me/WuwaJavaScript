"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowSequence = exports.INVALID_INDEX = exports.FINISH_INDEX = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
HoldingHandsController_1 = require("../../HoldHands/HoldingHandsController");
MovementLockController_1 = require("../../MovementLock/MovementLockController");
TeleportController_1 = require("../../Teleport/TeleportController");
SequenceMouthAnimUtil_1 = require("../Sequence/SequenceMouthAnimUtil");
FlowNetworks_1 = require("./FlowNetworks");
exports.FINISH_INDEX = -1;
exports.INVALID_INDEX = -2;
class FlowSequence
{
    constructor()
    {
        this.f$i = !1;
        this.p$i = !1;
        this.v$i = void 0;
        this.M$i = new Map;
        this.E$i = exports.INVALID_INDEX;
        this.S$i = void 0;
        this.nx = void 0;
        this.y$i = !1;
        this.I$i = !1;
        this.T$i = !1;
        this.L$i = 0;
        this.D$i = void 0;
        this.R$i = [];
        this.Djs = new Map;
        this.Ajs = new Map;
        this.SubtitleActionPromise = void 0;
        this.OptionActionPromise = void 0;
        this.fkl = new Map;
        this.L9_ = new Map;
        this.Q9u = void 0;
        this.njc = new Array;
        this.U$i = -1;
        this.A$i = !1;
        this.owt = t =>
        {
            t *= 1e3;
            t > TimerSystem_1.MIN_TIME && t < TimerSystem_1.MAX_TIME ? this.Q9u = TimerSystem_1.TimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0);
                this.Q9u = void 0
            }, t) : ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] Seq开始播放允许跳过", ["time", t])
        };
        this.P$i = () =>
        {
            this.nx.CurTalkId = -1;
            this.nx.CurOptionId = -1;
            this.nx.CurSubActionId = 0;
            this.nx.CurShowTalk = void 0;
            this.nx.CurShowTalkActionId = 0, ModelManager_1.ModelManager.PlotModel.ClearOptionReadState();
            ModelManager_1.ModelManager.PlotModel.CurShowTalk = void 0;
            ModelManager_1.ModelManager.PlotModel.OptionEnable = !0, ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequencePlay; this.owt);
            this.Clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] 停止"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotEndShowTalk), ControllerHolder_1.ControllerHolder.FlowController.RunNextAction()
        };
        this.x$i = t =>
        {
            var e;
            this.SubtitleActionPromise && (e = this.SubtitleActionPromise; this.SubtitleActionPromise = void 0; e.SetResult());
            this.T$i && t && (this.w$i() ? this.OnSelectOption(ControllerHolder_1.ControllerHolder.FlowController.GetRecommendedOption(this.S$i)) : this.L$i >= this.v$i.TalkItems.length ? this.OnSequenceStop() : (e = this.v$i.TalkItems[this.L$i].Id; this.OnSubtitleStart(e); this.OnSubtitleEnd(e)))
        };
        this.B$i = t =>
        {
            var e;
            this.OptionActionPromise && (e = this.OptionActionPromise; this.OptionActionPromise = void 0; e.SetResult()), t && this.T$i && (this.L$i >= this.v$i.TalkItems.length ? this.OnSequenceStop() : (e = this.v$i.TalkItems[this.L$i].Id; this.OnSubtitleStart(e); this.OnSubtitleEnd(e)))
        };
        this.OnSequenceStop = () =>
        {
            this.b$i(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] Seq播放完毕");
            this.p$i = !1;
            this.Stop()
        }
    }
    get IsInit()
    {
        return this.f$i
    }
    get IsPlaying()
    {
        return this.p$i
    }
    Clear()
    {
        this.f$i = !1;
        this.p$i = !1;
        this.v$i = void 0;
        this.M$i.clear();
        this.E$i = exports.INVALID_INDEX;
        this.S$i = void 0;
        this.nx = void 0;
        this.y$i = !1;
        this.I$i = !1;
        this.T$i = !1;
        this.L$i = void 0;
        this.D$i = void 0;
        this.R$i.length = 0;
        this.Djs.clear();
        this.Ajs.clear();
        this.U$i = -1;
        this.A$i = !1;
        this.fkl.clear();
        this.L9_.clear();
        this.Q9u?.Remove();
        this.Q9u = void 0;
        this.njc.length = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "清理引用数据-FlowSequence")
    }
    Init(t, e)
    {
        this.Clear();
        this.v$i = t, !this.v$i || StringUtils_1.StringUtils.IsEmpty(this.v$i.SequenceDataAsset) ? ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence] 配置错误") : (this.v$i.TalkSequence?.forEach((t, e) =>
        {
            t.forEach(t =>
            {
                this.M$i.has(t) ? ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence] 初始化分段时Id重复") : this.M$i.set(t, e)
            })
        }); this.nx = e; this.nx.CurTalkId = -1; this.nx.CurOptionId = -1; this.nx.CurSubActionId = 0; this.E$i = 0; this.L$i = 0; this.f$i = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequencePlay; this.owt))
    }
    Start(t)
    {
        if (this.IsInit && !this.IsPlaying)
        {
            this.p$i = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] 开始"), "LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? ModelManager_1.ModelManager.SequenceModel.Type = 0 : "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && (ModelManager_1.ModelManager.SequenceModel.Type = 1), ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.EmitPlotStartShowTalk(this.v$i);
            ModelManager_1.ModelManager.PlotModel.CurShowTalk = this.v$i, ModelManager_1.ModelManager.PlotModel.ResetOptionReadState(this.v$i);
            const i = new Array;
            o = (this.v$i.TalkFrameEvents?.forEach(t =>
            {
                var e;
                i.push(t.FrameEvent), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.has(t.Position?.TalkItemId) ? (e = ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.get(t.Position.TalkItemId)) && (e.add(t.FrameEvent.EventKey), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.set(t.Position.TalkItemId, e)) : ((e = new Set).add(t.FrameEvent.EventKey), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.set(t.Position.TalkItemId, e))
            }), []);
            var e = ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel;
            "LevelB" !== e && "ControlEntity" !== e || this.v$i.TalkItems?.forEach(t =>
            {
                t = SequenceMouthAnimUtil_1.SequenceMouthAnimUtil.GetSequenceMouthAnimKey(t);
                t && !o.includes(t) && o.push(t)
            });
            this.nx.IsBackground ? (ControllerHolder_1.ControllerHolder.SequenceController.ManualFinish(), ControllerHolder_1.ControllerHolder.SequenceController.LoadData(
            {
                Path: this.v$i.SequenceDataAsset,
                ResetCamera: this.v$i.ResetCamera,
                FrameEvents: i
            }, () =>
            {
                this.Skip()
            })) : (e = "ControlEntity" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel, ControllerHolder_1.ControllerHolder.SequenceController.Play(
            {
                Path: this.v$i.SequenceDataAsset,
                ResetCamera: this.v$i.ResetCamera,
                FrameEvents: i,
                SeqBlendAnim: this.v$i.SeqBlendAnim
            }, o; this.OnSequenceStop, !e, !0; this.nx.IsWaitRenderData, 1, t, e))
        }
    }
    Stop(t = 0)
    {
        this.IsInit && (this.IsPlaying && (this.p$i = !1, ControllerHolder_1.ControllerHolder.SequenceController.ManualFinish()); this.q$i().finally(this.P$i))
    }
    async q$i()
    {
        if (await ControllerHolder_1.ControllerHolder.PlotController.CheckFormation(), await ControllerHolder_1.ControllerHolder.PlotController.CheckSwitchSubLevel(); 2 === MovementLockController_1.MovementLockController.LockMode && await ControllerHolder_1.ControllerHolder.GameModeController?.ResetStreamingSourceAttachment(); this.T$i && !ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode())
        {
            var t = this.S$i ? this.M$i.get(this.S$i.Id) : 0;
            0 <= t && t < this.R$i.length && this.R$i[t] && (ModelManager_1.ModelManager.PlotModel.IsFadeIn = !0);
            this.D$i && ((t = t < this.D$i.length ? this.D$i[t] : void 0) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "SaveFinalPos", ["transform", t]), await TeleportController_1.TeleportController.TeleportToPositionNoLoading(t.GetLocation().ToUeVector(); t.GetRotation().Rotator().ToUeRotator(), "FlowSequence.Stop", !1), FlowNetworks_1.FlowNetworks.RequestSeqEndPosition(this.nx; t.GetLocation(); t.GetRotation().Rotator())) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "剧情SeqDA的FinalPos未配置，跳过时最终位置将不准确，联系策划修改"));
            for (const s of this.njc)
            {
                var e, i;
                o = ModelManager_1.ModelManager.HoldingHandsModel.GetRelation(s.toString());
                o && (e = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(o.Leader?.Entity); i = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(o.Follower?.Entity), e) && i && HoldingHandsController_1.HoldingHandsController.RequestHoldHands(o.Key, e, i, o.LeaderHandType, !1, !1, "FlowSequence结束")
            }
        }
    }
    Skip()
    {
        if (this.IsInit && this.IsPlaying && !this.T$i)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] 执行跳过");
            this.T$i = !0, 0 !== ModelManager_1.ModelManager.SequenceModel.CurFinalPos?.length && (this.D$i = Object.assign([], ModelManager_1.ModelManager.SequenceModel.CurFinalPos)), ModelManager_1.ModelManager.SequenceModel.IsFadeEnd.forEach(t =>
            {
                this.R$i.push(t)
            }), ModelManager_1.ModelManager.SequenceModel.FrameEvents.forEach((t, e) =>
            {
                this.Ajs.set(e, t)
            }), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.forEach((t, e) =>
            {
                this.Djs.set(e, t)
            }), ModelManager_1.ModelManager.SequenceModel.FrameEventsMap.forEach((t, e) =>
            {
                this.Djs.set(e, t)
            });
            for (const e of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, "显示NPC", !1);
            var t;
            ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear(), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !0, "Plot enable vehicle", !1); ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0);
            for (const i of ModelManager_1.ModelManager.SequenceModel.NpcGroupPerform) this.njc.push(i);
            if (ControllerHolder_1.ControllerHolder.SequenceController.ManualFinish(); this.p$i = !1, 0 < this.fkl.size)
                for (const o of this.fkl.keys()) this.OnQteEnd(o);
            this.y$i ? this.OnSubtitleEnd(this.S$i.Id) : this.w$i() && !this.I$i ? (this.RunSequenceFrameEventsWhenSkip(this.S$i?.Id); this.OnSelectOption(ControllerHolder_1.ControllerHolder.FlowController.GetRecommendedOption(this.S$i))) : this.L$i >= this.v$i.TalkItems.length ? (this.RunSequenceFrameEventsWhenSkip(this.S$i?.Id); this.OnSequenceStop()) : (this.RunSequenceFrameEventsWhenSkip(this.S$i?.Id); t = this.v$i.TalkItems[this.L$i].Id; this.OnSubtitleStart(t); this.OnSubtitleEnd(t))
        }
    }
    w$i()
    {
        return !!this.S$i?.Options && 0 < this.S$i?.Options?.length
    }
    b$i()
    {
        this.A$i && !this.I$i && ControllerHolder_1.ControllerHolder.FlowController.LogError("遗漏选项", ["Miss TalkItem Id";
this.U$i]);
        this.U$i = this.S$i?.Id ?? -1;
        this.A$i = this.w$i()
    }
    OnJumpTalk(e)
    {
        this.IsInit && (this.E$i = this.M$i.get(e) ?? exports.FINISH_INDEX, ControllerHolder_1.ControllerHolder.SequenceController.SetNextSequenceIndex(this.E$i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] JumpTalk设置下个分支Seq", ["NextIndex";
this.E$i]); this.L$i = this.v$i.TalkItems.findIndex(t => t.Id === e); this.T$i) && (this.OnSubtitleStart(e); this.OnSubtitleEnd(e))
    }
    OnFinishTalk()
    {
        this.IsInit && (this.E$i = exports.FINISH_INDEX, ControllerHolder_1.ControllerHolder.SequenceController.SetNextSequenceIndex(this.E$i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence] FinishTalk设置结束"); this.T$i) && this.OnSequenceStop()
    }
    OnSubtitleStart(e)
    {
        var t;
        this.IsInit && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[FlowSequence][Subtitle] 字幕显示", ["talkId", e]); t = this.v$i.TalkItems.find(t => t.Id === e); this.GetNextTalkItem().Id !== e && (ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence][Subtitle] Seq字幕顺序与编辑器对不上", ["talkId", e], ["SeqIndex", ModelManager_1.ModelManager.SequenceModel.SubSeqIndex], ["index in seq";
this.L$i]); this.L$i = this.v$i.TalkItems.indexOf(t)); this.L$i++, t || ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence][Subtitle] 依赖编辑器的Seq找不到字幕", ["talkItem.ID", e]); this.y$i = !0; this.nx.CurTalkId = e; this.nx.CurOptionId = -1; this.S$i = t; this.b$i(); this.I$i = !1)
    }
    OnSubtitleEnd(t)
    {
        return this.T$i && this.RunSequenceFrameEventsWhenSkip(t), !(!this.IsInit || !this.y$i || (void 0 !== t && this.S$i.Id !== t ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence] 结束对话Id错误", ["id", t], ["cur";
this.S$i.Id]), 1) : (this.y$i = !1; this.SubtitleActionPromise = new CustomPromise_1.CustomPromise, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[FlowSequence][Subtitle] 字幕关闭"); this.G$i(this.S$i.Actions; this.x$i), 0)))
    }
    OnQteStart(e)
    {
        var t = this.v$i.TalkItems.find(t => t.Id === e);
        this.GetNextTalkItem().Id !== e && (ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence][Subtitle] Qte在Seq中顺序与编辑器不符合", ["id", e], ["SeqIndex", ModelManager_1.ModelManager.SequenceModel.SubSeqIndex], ["index in seq";
this.L$i]); this.L$i = this.v$i.TalkItems.indexOf(t));
        this.L$i++;
        return this.fkl.set(e, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[FlowSequence][Subtitle] Qte开启", ["id", e]), t.QteId
    }
    OnQteExecute(e, i)
    {
        var o = this.fkl.get(e);
        if (o && (this.L9_.set(e, -1), o.Options) && 0 !== o.Options.length)
            for (let t = 0; t < o.Options.length; t++)
            {
                var s = o.Options[t];
                if (s.TypeParams) switch (s.TypeParams.Type)
                {
                    case "QteSucceed":
                        i && (this.w9_(o, t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 27, "[FlowSequence][Subtitle] Qte成功执行", ["id", e], ["optionIndex", t]);
                        break;
                    case "QteFailed":
                        i || (this.w9_(o, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[FlowSequence][Subtitle] Qte失败执行", ["id", e], ["optionIndex", t]));
                        break;
                    case "QteSucceedDelayExec":
                        i && this.L9_.set(e, t);
                        break;
                    case "QteFailedDelayExec":
                        i || this.L9_.set(e, t)
                }
            }
    }
    OnQteEnd(t)
    {
        if (this.fkl.has(t))
        {
            if (!this.L9_.has(t))
            {
                if (!this.T$i) return;
                this.OnQteExecute(t, !1)
            }
            var e = this.fkl.get(t);
            i = this.L9_.get(t);
            this.L9_.delete(t);
            this.fkl.delete(t), -1 !== i && (this.w9_(e, i), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 27, "[FlowSequence][Subtitle] Qte关闭", ["id", t], ["delay option index", i], ["delay no more";
this.T$i])
        }
    }
    OnSelectOption(t)
    {
        if (!this.IsInit) return !1;
        if (-1 !== this.nx.CurOptionId || this.I$i) return !1;
        this.I$i = !0;
        var e, i;
        o = this.S$i;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[FlowSequence] 选择选项", ["index", t]);
        i = t < (e = o.Options?.length ?? 0) ? o.Options[t].Actions : void 0, e <= t ? (ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence] 选项超出下标"), !1) : (ControllerHolder_1.ControllerHolder.FlowController.SelectOption(o.Id, t); this.OptionActionPromise = new CustomPromise_1.CustomPromise; this.G$i(i; this.B$i), !0)
    }
    w9_(t, e)
    {
        t.Options && 0 !== t.Options.length && (ControllerHolder_1.ControllerHolder.FlowController.SelectOption(t.Id, e); this.G$i(t.Options[e].Actions, void 0, !0))
    }
    G$i(t, e; i = !1)
    {
        ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(t; t =>
        {
            e?.(t)
        }, i)
    }
    CreateSubtitleFromTalkItem(e)
    {
        var t;
        if (this.IsInit) return (t = this.v$i.TalkItems.find(t => t.Id === e)) || ControllerHolder_1.ControllerHolder.FlowController.LogError("[FlowSequence] 剧情Seq找不到字幕", ["talkId", e]), t
    }
    GetNextTalkItem()
    {
        return void 0 !== this.L$i && void 0 !== this.v$i && 0 < this.v$i.TalkItems.length && this.v$i.TalkItems.length > this.L$i ? this.v$i.TalkItems[this.L$i] : void 0
    }
    RunSequenceFrameEventsWhenSkip(i)
    {
        if (i)
        {
            let t = void 0;
            (t = this.Djs.has(i) ? this.Djs.get(i) : t) && t.forEach(t =>
            {
                var e = this.Ajs.get(t);
                e && 0 !== e.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "RunSequenceFrameEventsWhenSkip", ["id", i], ["key", t]), ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(e, () =>
                {}))
            })
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "RunSequenceFrameEventsWhenSkip 但id为空")
    }
    GetAllQte()
    {
        const e = new Array;
        return this.v$i?.TalkItems.forEach(t =>
        {
            "QTE" === t.Type && e.push(t.QteId)
        }), e
    }
}
exports.FlowSequence = FlowSequence;
//# sourceMappingURL=FlowSequence.js.map
