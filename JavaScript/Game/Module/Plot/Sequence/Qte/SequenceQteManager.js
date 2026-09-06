"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceQteManager = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Queue_1 = require("../../../../../Core/Container/Queue");
ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
SequenceQteContinuousClick_1 = require("./SequenceQteContinuousClick");
SequenceQteDrag_1 = require("./SequenceQteDrag");
SequenceQteGroup_1 = require("./SequenceQteGroup");
SequenceQteHandleBase_1 = require("./SequenceQteHandleBase");
SequenceQteLongPress_1 = require("./SequenceQteLongPress");
SequenceQteSelectOption_1 = require("./SequenceQteSelectOption");
QTE_REASON = "QTE";
eventSpineAnimTag = new UE.FName("EventSpineAnim");
class SequenceQteManager
{
    constructor()
    {
        this.utd = new Map;
        this.ctd = 2;
        this.QteManager = void 0;
        this.PendingOptionResult = new Map;
        this.jcd = 0;
        this.Wcd = new Queue_1.Queue;
        this.MPy = new Queue_1.Queue;
        this.G$y = new Set;
        this.J_ = e =>
        {
            if (this.q$y(); this.EPy(), 0 < this.utd.size)
                for (var [, t] of this.utd) t.OnTick(e);
            for (; !this.Wcd.Empty;)
            {
                var o = this.Wcd.Pop();
                this.hlm(o)
            }
        }
    }
    Init()
    {
        this.jcd = ControllerHolder_1.ControllerHolder.PlotController.AddAfterTick(this.J_);
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.MovieSceneDialogueSubsystem.StaticClass());
        this.QteManager = e.GetQteManager(), ObjectUtils_1.ObjectUtils.IsValid(this.QteManager) || (ControllerHolder_1.ControllerHolder.FlowController.LogError("QteManager异常"); this.QteManager = void 0)
    }
    Clear()
    {
        if (ControllerHolder_1.ControllerHolder.PlotController.RemoveAfterTick(this.jcd), 0 < this.utd.size)
            for (var [e, t] of this.utd) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 强制清理", ["QteId", e]), t.ForceStopSequenceQte();
        this.utd.clear();
        this.O$y();
        this.q$y();
        this.PendingOptionResult.clear();
        this.MPy.Clear();
        this.Wcd.Clear();
        this.QteManager = void 0
    }
    EnqueueQteStart(e)
    {
        this.MPy.Push(
        {
            Type: 0,
            Data: this.IPy(e)
        })
    }
    EnqueueQteAnimEnd(e)
    {
        this.MPy.Push(
        {
            Type: 1,
            QteId: e
        })
    }
    EnqueueQteRelease(e)
    {
        this.G$y.add(e)
    }
    IPy(e)
    {
        var t = !e.IsTriggerType;
        let o = void 0;
        n = void 0;
        return t && (o = new UE.FrameTime(e.StartFrame.FrameNumber, e.StartFrame.SubFrame), --(n = new UE.FrameTime(e.EndFrame.FrameNumber, e.EndFrame.SubFrame)).FrameNumber.Value),
        {
            QteId: e.QteId,
            SubtitleId: e.SubtitleId,
            IsProgress: t,
            IsGroupQte: e.IsGroupQte,
            StartFrame: o,
            EndFrame: n,
            AttachActor: e.AttachActor,
            SpineInfo: SequenceQteHandleBase_1.QteSpineInfoProxy.CreateQteSpineInfo(e.SpineInfo),
            IsUpdateWithProgress: e.IsUpdateWithProgress,
            SubQteParams: this.TPy(e.SubQteParams)
        }
    }
    TPy(t)
    {
        if (t && !(t.Num() <= 0))
        {
            var o = [];
            for (let e = 0; e < t.Num(); e++)
            {
                var n = t.Get(e);
                o.push(new SequenceQteGroup_1.MovieSceneSubQteParamsProxy(n.SubQteId, SequenceQteHandleBase_1.QteSpineInfoProxy.CreateQteSpineInfo(n.SpineInfo)))
            }
            return o
        }
    }
    RPy(e)
    {
        if (0 < this.utd.size)
        {
            for (const [, t] of this.utd) t.ForceStopSequenceQte(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] sequence qte 重叠");
            this.utd.clear()
        }
        const t = this.CreateQte(e.QteId, e.SubtitleId, e.IsProgress, e.IsGroupQte, e.StartFrame, e.EndFrame, e.AttachActor, e.SpineInfo, e.SubQteParams, e.IsUpdateWithProgress);
        t ? (t.SetEventSpineComponents(this.xRS()); this.utd.set(e.QteId, t), t.OnBegin(), ModelManager_1.ModelManager.SequenceModel.IsPlaying && (t.IsProgressQte ? ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer?.PauseOnNextFrame() : ControllerHolder_1.ControllerHolder.SequenceController.PauseSequence(QTE_REASON)); this.ctd = 2, ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1), ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.EnableInteractPlot(!1, !0, SequenceQteManager.$a0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 开始", ["QteId", e.QteId])) : (this.QteManager?.FinishQte(e.QteId), Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 失败", ["QteId", e.QteId]))
    }
    xRS()
    {
        var t = [];
        o = new Set;
        let n = 0;
        i = 0;
        var r = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.GetBindingByTag(eventSpineAnimTag, !0);
        if (r && 0 !== r.Num())
        {
            for (let e = 0; e < r.Num(); e++)
            {
                var a = r.Get(e);
                if (a?.IsA(UE.Actor.StaticClass()) && ObjectUtils_1.ObjectUtils.IsValid(a))
                {
                    var l = a.K2_GetComponentsByClass(UE.SpineSkeletonAnimationComponent.StaticClass());
                    0 === l.Num() && i++;
                    for (let e = 0; e < l.Num(); e++)
                    {
                        var s = l.Get(e);
                        s?.IsA(UE.SpineSkeletonAnimationComponent.StaticClass()) && ObjectUtils_1.ObjectUtils.IsValid(s) && (o.has(s = s) || (o.add(s), t.push(s)))
                    }
                }
                else n++
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] 获取EventSpineAnim组件", ["Count", t.length], ["InvalidBindingCount", n], ["ActorWithoutSpineCount", i])
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] 未找到EventSpineAnim绑定对象");
        return t
    }
    wPy(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Qte 动画结束回调", ["QteId", e]);
        e = this.utd.get(e);
        e && e.OnSequenceAnimFinished()
    }
    OnSequenceQteFinished(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Qte 结束回调");
        var t = this.utd.get(e);
        t && (-1 !== t.SubtitleId && this.PendingOptionResult.set(t.SubtitleId, t.OptionIndex); this.Wcd.Push(e))
    }
    hlm(e)
    {
        var t;
        o = this.utd.get(e);
        o && (ModelManager_1.ModelManager.SequenceModel.IsPlaying && (o.IsProgressQte ? ((t = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer)?.CleanPauseOnFrame(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 0"), t?.Play(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1")) : (this.FinishSequenceAnim(e), ControllerHolder_1.ControllerHolder.SequenceController.ResumeSequence(QTE_REASON))), o.OnFinish(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 完成", ["QteId", e]), ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.EnableInteractPlot(!0, !0, SequenceQteManager.$a0); this.utd.delete(e))
    }
    O$y()
    {
        for (; 0 < this.MPy.Size;)
        {
            var e = this.MPy.Pop();
            0 === e?.Type && this.G$y.add(e.Data.QteId)
        }
    }
    q$y()
    {
        var e = this.QteManager;
        if (ObjectUtils_1.ObjectUtils.IsValid(e))
            for (const t of this.G$y) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[FlowSequence][PlotQte] 尝试释放未接管的原生Qte", ["QteId", t]), e.FinishQte(t);
        this.G$y.clear()
    }
    EPy()
    {
        let e = this.MPy.Size;
        for (; 0 < e;)
        {
            e--;
            var t = this.MPy.Pop();
            t && (0 === t.Type ? this.RPy(t.Data) : this.wPy(t.QteId))
        }
    }
    ForwardSequenceAnim(e, t, o)
    {
        this.QteManager?.UpdateQte(e, !0, t), 0 !== this.ctd && (this.ctd = 0, o) && ModelManager_1.ModelManager.SequenceModel.IsPlaying && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 推进", ["QteId", e]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 0"), ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer.PlayTo(new UE.MovieSceneSequencePlaybackParams(o, 0, "", 0, 0)), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1"))
    }
    BackwardSequenceAnim(e, t, o)
    {
        this.utd.get(e) && (this.QteManager?.UpdateQte(e, !1, t), 1 !== this.ctd) && (this.ctd = 1, o) && ModelManager_1.ModelManager.SequenceModel.IsPlaying && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 回退", ["QteId", e]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 0"), ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer?.PlayTo(new UE.MovieSceneSequencePlaybackParams(o, 0, "", 0, 0)), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1"))
    }
    FinishSequenceAnim(e)
    {
        this.utd.get(e) && this.QteManager?.FinishQte(e)
    }
    SetPlayRate(e)
    {
        ModelManager_1.ModelManager.SequenceModel.IsPlaying && (ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer?.SetPlayRate(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 播放速度", ["PlayRate", e])
    }
    ResetPlayRate()
    {
        ModelManager_1.ModelManager.SequenceModel.IsPlaying && (ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer?.SetPlayRate(1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] Sequence Qte 播放速度重置")
    }
    CreateQte(e, t, o, n, i, r, a, l, s, u)
    {
        let _ = void 0;
        if (_ = n ? ControllerHolder_1.ControllerHolder.CommonQteController.StartQteGroup(e, void 0, void 0, 2,
            {
                AttachTarget: a
            }) : ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(e, void 0, void 0, 2,
            {
                AttachTarget: a
            }))
        {
            let e = void 0;
            return 2 === _.Type ? e = new SequenceQteLongPress_1.SequenceQteLongPress(this, _) : 1 === _.Type ? e = new SequenceQteContinuousClick_1.SequenceQteContinuousClick(this, _) : 4 === _.Type ? e = new SequenceQteSelectOption_1.SequenceQteSelectOption(this, _) : 5 === _.Type ? (e = new SequenceQteGroup_1.SequenceQteGroup(this, _)).SetSubQteParams(s) : e = new(3 === _.Type ? SequenceQteDrag_1.SequenceQteDrag : SequenceQteHandleBase_1.SequenceQteHandleBase)(this, _);
            e.SubtitleId = t;
            e.IsProgressQte = o;
            e.SequenceQteStartRange = i;
            e.SequenceQteEndRange = r;
            e.SpineInfo = l;
            e.IsUpdateWithProgress = u ?? !1, e
        }
    }
}(exports.SequenceQteManager = SequenceQteManager).$a0 = "SequenceQte";
//# sourceMappingURL=SequenceQteManager.js.map
