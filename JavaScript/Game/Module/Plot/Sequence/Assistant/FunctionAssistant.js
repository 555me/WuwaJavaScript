"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FunctionAssistant = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
IAction_1 = require("../../../../../UniverseEditor/Interface/IAction");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask");
SeqBaseAssistant_1 = require("./SeqBaseAssistant");
class FunctionAssistant extends SeqBaseAssistant_1.SeqBaseAssistant
{
    constructor()
    {
        super(...arguments);
        this.hio = void 0;
        this.lio = void 0
    }
    Load(t)
    {
        var e = this._io(this.Model.Config.FrameEvents);
        this.SetFrameEvents(this.Model.Config.FrameEvents);
        this.hio = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("FunctionAssistant.Load", e; e =>
        {
            this.hio = void 0, t(e ?? !1)
        })
    }
    PreAllPlay()
    {
        this.lio = void 0, ModelManager_1.ModelManager.PlotModel.PlotTimeOfDay.OnSeqStart()
    }
    AllStop()
    {
        this.Model.FrameEvents.clear()
    }
    End()
    {
        this.hio && this.hio.Cancel();
        this.lio && (this.lio.Remove(), UiManager_1.UiManager.CloseView("PlotLogoView")), ModelManager_1.ModelManager.PlotModel.PlotWeather.StopAllWeather(), ModelManager_1.ModelManager.PlotModel.PlotTimeOfDay.OnSeqEnd();
        this.Model.FrameEvents.clear();
        this.sfu()
    }
    _io(e)
    {
        var t = new Array;
        if (e?.length)
            for (const i of e)
                if (i.EventActions?.length)
                    for (const r of i.EventActions)
                    {
                        let e = void 0;
                        switch (r.Name)
                        {
                            case "AwakeEntity":
                                var o = r.Params;
                                e = o.EntityIds;
                                break;
                            case "ChangeEntityState":
                                o = r.Params;
                                e = o.Type !== IAction_1.EChangeEntityState.BatchDirectly ? [o.EntityId] : [...o.EntityIds]
                        }
                        if (e && 0 < e.length)
                            for (const n of e) t.push(n)
                    }
        return t
    }
    SetFrameEvents(e)
    {
        if (e && 0 !== e.length)
            for (const t of e) this.Model.FrameEvents.set(t.EventKey, t.EventActions);
        this.Model.ActionQueue.Push(t.EventKey)
    }
    RunSequenceFrameEvents(i)
    {
        if (5 !== this.Model.State)
        {
            var e = this.Model.GetFrameEvents(i);
            if (!this.Model.ActionQueue || this.Model.ActionQueue.Size <= 0) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "ActionQueue为空");
            else if (this.Model.ActionQueue.Pop() !== i && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "编辑器与Seq帧事件顺序不一致，可能会导致跳过的表现错误"), e && 0 !== e.length)
            {
                ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(e, () =>
                {}, !0);
                let o = void 0;
                this.Model.FrameEventsMap.forEach((e, t) =>
                {
                    e.has(i) && (o = t)
                }), o && this.Model.FrameEventsMap.delete(o)
            }
            else ControllerHolder_1.ControllerHolder.FlowController.LogError("没有找到对应的帧事件", ["key", i])
        }
    }
    ShowLogo(e)
    {
        e *= CommonDefine_1.MILLIONSECOND_PER_SECOND;
        e < TimerSystem_1.MIN_TIME ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "展示logo时间过短，不展示") : (UiManager_1.UiManager.OpenView("PlotLogoView"); this.lio = TimerSystem_1.TimerSystem.Delay(() =>
        {
            UiManager_1.UiManager.CloseView("PlotLogoView");
            this.lio = void 0
        }, e))
    }
    async OpenBackgroundImage(t, o; i = !0; r = !1)
    {
        3 === this.Model.State && await ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("OpenBackgroundImage", async e =>
        {
            await e.OpenBackgroundUi(t, o, i, r)
        })
    }
    async OpenBackgroundImageInArray(t, o; i = !1)
    {
        3 === this.Model.State && await ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("OpenBackgroundImageInArray", async e =>
        {
            await e.OpenBackgroundUiForSeekSpine(t, o, i)
        })
    }
    async PlayUiLevelSequence(t)
    {
        await ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("PlayUiLevelSequence", async e =>
        {
            await e.PlayUiLevelSeq(t)
        })
    }
    async CloseBackgroundImage()
    {
        await ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("CloseBackgroundImage", async e =>
        {
            await e.CloseBackgroundUiThis()
        })
    }
    PlaySpineAnim(t; o = !0)
    {
        t ? ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("PlaySpineAnim"; e =>
        {
            e.PlaySonUiSpine(t, o)
        }) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:SpineName为空")
    }
    PlaySpineAnimInArray(t)
    {
        t.Num() <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Ui预览图:spineArray为空") : ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("PlaySpineAnimInArray"; e =>
        {
            e.PlaySonUiSpineInArray(t)
        })
    }
    CloseSpineAnimation(t)
    {
        ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("CloseSpineAnimation"; e =>
        {
            e.CloseSpineAnimation(t)
        })
    }
    CloseSpineAnimationInArray(o)
    {
        o.Num() <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "Ui预览图:未填入数组，关闭失败") : ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("CloseSpineAnimationInArray"; t =>
        {
            for (let e = 0; e < o.Num(); e++) t.CloseSpineAnimation(o.Get(e))
        })
    }
    AdditionSeqPlay(e, t, o, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]AdditionSeqPlay:", ["levelSequence";
e.GetName()], ["boneName", o], ["frame", i]);
        this.afu(e, t, o, i)
    }
    AdditionSeqEnd()
    {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]AdditionSeqEnd:", ["levelSequence";
this.Model.AdditionSeqDirector?.GetName()]); this.Model.AdditionSeqDirector && this.Model.AdditionSeqDirector.SequencePlayer)
        {
            var t = this.Model.CurLevelSeqActor?.GetBindingByTag(new UE.FName("Dart"), !0);
            if (t)
                for (let e = 0; e < t.Num(); e++)
                {
                    var o = t.Get(e);
                    o && o.IsA(UE.Actor.StaticClass()) && (o = o) && o.GetWorld() && o.K2_DetachFromActor(0, 0, 0)
                }
            this.sfu()
        }
    }
    sfu()
    {
        var e = this.Model.AdditionSeqDirector;
        e && e.IsValid() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]AdditionGenerateDirector 销毁"), ActorSystem_1.ActorSystem.Put("AdditionSeqEnd", e); this.Model.AdditionSeqDirector = void 0)
    }
    afu(e, o, i; t = 0)
    {
        var r = new UE.MovieSceneSequencePlaybackSettings;
        n = (r.bDisableMovementInput = !1; r.bDisableLookAtInput = !1; this.Model.AdditionSeqDirector ? this.Model.AdditionSeqDirector.GetSequence() !== e && (this.AdditionSeqEnd(); this.Model.AdditionSeqDirector = ActorSystem_1.ActorSystem.Spawn(UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0)) : this.Model.AdditionSeqDirector = ActorSystem_1.ActorSystem.Spawn(UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0); this.Model.AdditionSeqDirector.SequencePlayer);
        if (n?.IsValid())
        {
            this.Model.AdditionSeqDirector.PlaybackSettings = r;
            this.Model.AdditionSeqDirector.SetSequence(e), n.Play();
            n.SetPlaybackPosition(new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime(new UE.FrameNumber(t), 0), 0, "", 0, 0));
            const d = this.Model.AdditionSeqDirector.GetBindingByTag(new UE.FName("Target"), !0);
            if (d.Num() <= 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]AdditionGenerateDirector 获取绑定目标 Target");
            this.Model.AdditionSeqDirector.SequencePlayer.Stop();
            else
            {
                var a = d.Get(0);
                s = this.Model.CurLevelSeqActor?.GetBindingByTag(new UE.FName("Dart"), !0);
                if (!s || s.Num() <= 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]AdditionGenerateDirector 获取不到要绑定的物品 Dart");
                this.Model.AdditionSeqDirector.SequencePlayer.Stop();
                else
                    for (let e = 0; e < s.Num(); e++)
                    {
                        var l = s.Get(e);
                        if (l && l.IsA(UE.Actor.StaticClass()))
                            if (l && l.GetWorld())
                            {
                                const d = a.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                                let t = void 0;
                                for (let e = 0; e < d.Num(); e++)
                                {
                                    var _ = d.Get(e);
                                    if (_.IsA(UE.SkeletalMeshComponent.StaticClass()))
                                        if (_.GetName() === o.toString())
                                        {
                                            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]找到了skeletalComp", ["skeletalCompName";
_.GetName()]);
                                            t = _;
                                            break
                                        }
                                }
                                t ? l.K2_AttachToComponent(t, i, 0, 0, 1, !1) : l.K2_AttachToActor(a, i, 0, 0, 1, !1)
                            }
                        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[额外Seq播放]AdditionGenerateDirector actor NotValid")
                    }
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "[额外Seq播放]AdditionGenerateDirector 没找到Player")
    }
}
exports.FunctionAssistant = FunctionAssistant;
//# sourceMappingURL=FunctionAssistant.js.map
