"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceQteHandleBase = exports.QteSpineInfoProxy = exports.PERCENT = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
EVENT_SUCCESS = "plot_seq_qte_success";
EVENT_FAIL = "plot_seq_qte_timeout";
BLEND_OUT_TIME = (exports.PERCENT = .01, .5);
class QteSpineInfoProxy
{
    constructor()
    {
        this.EndSpine = void 0;
        this.FailSpine = void 0;
        this.ProgressSpine = void 0;
        this.ProgressSpineSegments = void 0;
        this.StartLoopSpines = void 0;
        this.SuccessSpine = void 0;
        this.NiagaraParamNames = void 0;
        this.WaitEndSpineFinish = !1
    }
    static Gcv(i)
    {
        var s = [];
        if (i)
            for (let t = 0; t < i.Num(); t++)
            {
                var h = i.Get(t);
                e = new SpineDataProxy;
                e.Name = h.Name;
                e.NeedLoop = h.NeedLoop, s.push(e)
            }
        return s
    }
    static qcv(i)
    {
        var s = [];
        if (i)
            for (let t = 0; t < i.Num(); t++)
            {
                var h = i.Get(t);
                e = new QteProgressSpineSegmentProxy;
                e.Spines = QteSpineInfoProxy.Gcv(h.Spines), 0 !== e.Spines.length && (e.QteStartProgress = MathUtils_1.MathUtils.Clamp((h.QteStartPercent ?? 0) * exports.PERCENT, 0, 1); e.QteEndProgress = MathUtils_1.MathUtils.Clamp((h.QteEndPercent ?? 100) * exports.PERCENT, 0, 1); e.SpineStartProgress = MathUtils_1.MathUtils.Clamp((h.SpineStartPercent ?? 0) * exports.PERCENT, 0, 1); e.SpineEndProgress = MathUtils_1.MathUtils.Clamp((h.SpineEndPercent ?? 100) * exports.PERCENT, 0, 1); e.BlendInTime = Math.max(h.BlendInTime ?? BLEND_OUT_TIME, 0); e.BlendOutTime = Math.max(h.BlendOutTime ?? 0, 0), s.push(e))
            }
        return s
    }
    static CreateQteSpineInfo(s)
    {
        if (s)
        {
            let i = !1;
            var h = new QteSpineInfoProxy;
            h.StartLoopSpines = QteSpineInfoProxy.Gcv(s.StartLoopSpines), 0 < h.StartLoopSpines.length && (i = !0);
            h.ProgressSpine = QteSpineInfoProxy.Gcv(s.ProgressSpine), 0 < h.ProgressSpine.length && (i = !0);
            h.ProgressSpineSegments = QteSpineInfoProxy.qcv(s.ProgressSpineSegments), 0 < h.ProgressSpineSegments.length ? i = !0 : 0 < h.ProgressSpine.length && (h.ProgressSpineSegments = [QteProgressSpineSegmentProxy.CreateLegacyProgressSegment(h.ProgressSpine)]);
            h.EndSpine = QteSpineInfoProxy.Gcv(s.EndSpine), 0 < h.EndSpine.length && (i = !0);
            h.SuccessSpine = QteSpineInfoProxy.Gcv(s.SuccessSpine), 0 < h.SuccessSpine.length && (i = !0);
            h.FailSpine = QteSpineInfoProxy.Gcv(s.FailSpine), 0 < h.FailSpine.length && (i = !0);
            h.WaitEndSpineFinish = s.WaitEndSpineFinish;
            h.NiagaraParamNames = [];
            for (let t = 0; t < s.NiagaraParamNames.Num(); t++)
            {
                var e = s.NiagaraParamNames.Get(t);
                h.NiagaraParamNames.push(e);
                i = !0
            }
            return i ? h : void 0
        }
    }
    GetProgressSpines()
    {
        const i = [];
        return this.ProgressSpine?.forEach(t =>
        {
            i.push(t)
        });
        this.ProgressSpineSegments?.forEach(t =>
        {
            t.Spines.forEach(t =>
            {
                i.push(t)
            })
        }), 0 < i.length ? i : void 0
    }
    GetSuccessResultSpine()
    {
        return this.SuccessSpine && 0 < this.SuccessSpine.length ? this.SuccessSpine : this.EndSpine && 0 < this.EndSpine.length ? this.EndSpine : void 0
    }
    GetFailResultSpine()
    {
        return this.FailSpine && 0 < this.FailSpine.length ? this.FailSpine : this.EndSpine && 0 < this.EndSpine.length ? this.EndSpine : void 0
    }
}
exports.QteSpineInfoProxy = QteSpineInfoProxy;
class SpineDataProxy
{
    constructor()
    {
        this.Name = void 0;
        this.NeedLoop = void 0
    }
}
class QteProgressSpineSegmentProxy
{
    constructor()
    {
        this.Spines = [];
        this.QteStartProgress = 0;
        this.QteEndProgress = 1;
        this.SpineStartProgress = 0;
        this.SpineEndProgress = 1;
        this.BlendInTime = BLEND_OUT_TIME;
        this.BlendOutTime = 0
    }
    static CreateLegacyProgressSegment(t)
    {
        var i = new QteProgressSpineSegmentProxy;
        return i.Spines = t, i
    }
    IsActive(t)
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(this.QteStartProgress; this.QteEndProgress) ? MathUtils_1.MathUtils.IsNearlyEqual(t; this.QteEndProgress) : 0 < (t = MathUtils_1.MathUtils.GetRangePct(this.QteStartProgress; this.QteEndProgress, t)) && t <= 1
    }
    GetSpineProgress(t)
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(this.QteStartProgress; this.QteEndProgress) ? this.SpineEndProgress : MathUtils_1.MathUtils.RangeClamp(t; this.QteStartProgress; this.QteEndProgress; this.SpineStartProgress; this.SpineEndProgress)
    }
}
class SequenceQteHandleBase
{
    constructor(t, i)
    {
        this.QteManager = t;
        this.Context = i;
        this.SubtitleId = -1;
        this.OptionIndex = -1;
        this.IsProgressQte = !1;
        this.SequenceQteStartRange = void 0;
        this.SequenceQteEndRange = void 0;
        this.IsUpdateWithProgress = !1;
        this.MarkSequenceQtePending = !1;
        this.IsForceStop = !1;
        this.UpdateInterval = 0;
        this.Progress = 0;
        this.CacheProgress = 0;
        this.LastProgress = 0;
        this.ProgressLerpSpeed = -1;
        this.TickInterval = 0;
        this.TickCheckTime = 0;
        this.HasFinished = !1;
        this.HasCommonQteFinished = !1;
        this.NeedTick = !1;
        this.SectionLength = 0;
        this.SpineInfo = void 0;
        this.CacheSpineProgress = 0;
        this.View = void 0;
        this.HasPlayProgressSpine = !1;
        this.HasPlayStartSpine = !1;
        this.Ocv = new Set;
        this.Fcv = new Map;
        this.ResultSpineCheckList = new Set;
        this.OnQteSucceed = t =>
        {
            AudioSystem_1.AudioSystem.PostEvent(EVENT_SUCCESS);
            this.OptionIndex = 0;
            this.OnCommonQteFinished()
        };
        this.OnQteFailed = t =>
        {
            this.OptionIndex = 1, AudioSystem_1.AudioSystem.PostEvent(EVENT_FAIL);
            this.OnCommonQteFinished()
        };
        this.OnSpineFinishedCallback = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotQte] Spine结束回调", ["name", t], ["ResultSpineCheckList";
this.ResultSpineCheckList]);
            this.ResultSpineCheckList.delete(t) && 0 === this.ResultSpineCheckList.size && this.CheckFinish()
        };
        i.SuccessCallback = this.OnQteSucceed;
        i.FailCallback = this.OnQteFailed
    }
    OnSequenceAnimFinished()
    {
        this.MarkSequenceQtePending = !1;
        this.CheckFinish()
    }
    OnBegin()
    {
        var t;
        this.IsProgressQte || (t = this.Context.Config?.BaseConfig.TimeDilation ?? 1; this.QteManager.SetPlayRate(t));
        this.NeedTick = !0;
        this.SpineInfo && ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("RegisterQteSpineCallback"; t => !(!this.SpineInfo || !this.NeedTick || (this.View = t; this.View.RegisterCallback(this.OnSpineFinishedCallback), 0)));
        this.ProgressLerpSpeed = -1;
        this.IsProgressQte && (this.SectionLength = this.SequenceQteEndRange.FrameNumber.Value - this.SequenceQteStartRange.FrameNumber.Value)
    }
    OnFinish()
    {
        this.ResultSpineCheckList.clear();
        this.QteManager.ResetPlayRate();
        this.SpineInfo && (this.View?.RegisterCallback(void 0); this.View = void 0)
    }
    ForceStopSequenceQte()
    {
        this.Context.IsActive() && (this.Context.SuccessCallback = void 0; this.Context.FailCallback = void 0, ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.Context.HandleId));
        this.IsForceStop = !0;
        this.NeedTick = !1;
        this.QteManager.FinishSequenceAnim(this.Context.QteId), AudioSystem_1.AudioSystem.SetRtpcValue("plot_seq_qte_time_scale", 1);
        this.CloseAllSpine();
        this.OnFinish()
    }
    OnReceiveTick(t)
    {
        this.Progress = MathUtils_1.MathUtils.Clamp(this.Context.GetProgress(), 0, 1)
    }
    OnTick(i)
    {
        if (this.NeedTick)
        {
            let t = i;
            if (0 < this.TickInterval)
            {
                if (this.TickCheckTime += i; this.TickCheckTime < this.TickInterval) return;
                t = this.TickCheckTime;
                this.TickCheckTime = 0
            }
            this.LastProgress = this.CacheProgress;
            this.OnReceiveTick(t), 0 < this.ProgressLerpSpeed ? this.CacheProgress = MathUtils_1.MathUtils.InterpConstantTo(this.CacheProgress; this.Progress, t; this.ProgressLerpSpeed) : this.CacheProgress = this.Progress;
            this.UpdateSequenceQte(t);
            this.UpdateSpine();
            this.HasCommonQteFinished && this.CheckProgressFinish() && (this.NeedTick = !1; this.PlayResultSpine(!this.Context.IsFail()); this.CheckFinish())
        }
    }
    UpdateSequenceQte(t)
    {
        this.CacheProgress > this.LastProgress ? this.QteManager.ForwardSequenceAnim(this.Context.QteId; this.CacheProgress; this.SequenceQteEndRange) : this.CacheProgress < this.LastProgress && (this.MarkSequenceQtePending = !0; this.QteManager.BackwardSequenceAnim(this.Context.QteId; this.CacheProgress; this.SequenceQteStartRange));
        this.IsUpdateWithProgress && this.IsProgressQte && (t <= 0 || (t = Math.abs(this.CacheProgress - this.LastProgress) * this.SectionLength / ModelManager_1.ModelManager.SequenceModel.CurFrameRate * CommonDefine_1.MILLIONSECOND_PER_SECOND / t; this.QteManager.SetPlayRate(t)))
    }
    OnCommonQteFinished()
    {
        this.HasCommonQteFinished = !0, AudioSystem_1.AudioSystem.SetRtpcValue("plot_seq_qte_time_scale", 1);
        this.QteManager.ResetPlayRate();
        this.CheckFinish()
    }
    UpdateSpine()
    {
        var t;
        this.SpineInfo && (0 === (t = this.Ncv()).size ? (this.Vcv(), 0 < this.CacheProgress && this.View?.ManualUpdateNiagara(this.SpineInfo.NiagaraParamNames; this.CacheProgress)) : (this.Hcv(); this.jcv(t); this.View?.ManualUpdateNiagara(this.SpineInfo.NiagaraParamNames; this.CacheProgress)))
    }
    Ncv()
    {
        const i = new Set;
        return this.SpineInfo?.ProgressSpineSegments?.forEach(t =>
        {
            t.IsActive(this.CacheProgress) && t.Spines.forEach(t =>
            {
                t.Name && i.add(t.Name)
            })
        }), i
    }
    jcv(t)
    {
        this.$cv(t);
        this.SpineInfo?.ProgressSpineSegments?.forEach(i =>
        {
            i.IsActive(this.CacheProgress) && i.Spines.forEach(t =>
            {
                t.Name && (this.Ocv.has(t.Name) || (this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !0, i.BlendInTime); this.Ocv.add(t.Name)); this.Fcv.set(t.Name, i); this.View?.UpdateSpineForQteByName(t.Name; i.GetSpineProgress(this.CacheProgress)))
            })
        });
        this.HasPlayProgressSpine = 0 < this.Ocv.size
    }
    Vcv()
    {
        this.HasPlayProgressSpine && (this.$cv(new Set); this.HasPlayProgressSpine = !1);
        this.HasPlayStartSpine || (this.SpineInfo?.StartLoopSpines?.forEach(t =>
        {
            this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !1, 0)
        }); this.HasPlayStartSpine = !0)
    }
    Hcv()
    {
        this.HasPlayStartSpine && (this.SpineInfo?.StartLoopSpines?.forEach(t =>
        {
            this.View?.CloseSpineAnimation(t.Name, BLEND_OUT_TIME)
        }); this.HasPlayStartSpine = !1)
    }
    $cv(t)
    {
        for (const s of Array.from(this.Ocv))
        {
            var i;
            t.has(s) || (i = this.Fcv.get(s); this.View?.CloseSpineAnimation(s, i?.BlendOutTime ?? 0); this.Ocv.delete(s); this.Fcv.delete(s))
        }
    }
    CloseSpine(t)
    {
        t?.forEach(t =>
        {
            this.View?.CloseSpineAnimation(t.Name, 0)
        })
    }
    CloseAllSpine()
    {
        this.SpineInfo && (this.CloseSpine(this.SpineInfo.GetProgressSpines()); this.CloseSpine(this.SpineInfo.StartLoopSpines); this.CloseSpine(this.SpineInfo.EndSpine); this.CloseSpine(this.SpineInfo.SuccessSpine); this.CloseSpine(this.SpineInfo.FailSpine); this.Ocv.clear(); this.Fcv.clear(); this.HasPlayProgressSpine = !1; this.HasPlayStartSpine = !1)
    }
    CloseProgressSpine()
    {
        this.SpineInfo && (this.HasPlayProgressSpine && (this.CloseSpine(this.SpineInfo.GetProgressSpines()); this.Ocv.clear(); this.Fcv.clear(); this.HasPlayProgressSpine = !1); this.HasPlayStartSpine) && (this.CloseSpine(this.SpineInfo.StartLoopSpines); this.HasPlayStartSpine = !1)
    }
    PlayResultSpine(t; i = this.SpineInfo)
    {
        i && (i === this.SpineInfo && this.CloseProgressSpine(), (t ? i.GetSuccessResultSpine() : i.GetFailResultSpine())?.forEach(t =>
        {
            t.Name && (this.View && i.WaitEndSpineFinish && !t.NeedLoop && this.ResultSpineCheckList.add(t.Name); this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !1, 0))
        }), 0 < this.ResultSpineCheckList.size) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotQte] 播放结果Spine，等待回调", ["IsSuccess", t], ["ResultSpineCheckList";
this.ResultSpineCheckList])
    }
    CheckFinish()
    {
        this.HasFinished || this.IsSequenceQteFinished() && (this.HasFinished = !0; this.QteManager.OnSequenceQteFinished(this.Context.QteId))
    }
    IsSequenceQteFinished()
    {
        return !!this.IsForceStop || 0 === this.ResultSpineCheckList.size && !!this.CheckProgressFinish() && !this.MarkSequenceQtePending && !this.Context.IsPending()
    }
    CheckProgressFinish()
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(this.CacheProgress; this.Progress)
    }
}
exports.SequenceQteHandleBase = SequenceQteHandleBase;
//# sourceMappingURL=SequenceQteHandleBase.js.map
