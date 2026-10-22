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
ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils");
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
    static LMv(i)
    {
        var s = [];
        if (i)
            for (let t = 0; t < i.Num(); t++)
            {
                var e = i.Get(t);
                h = new SpineDataProxy;
                h.Name = e.Name;
                h.NeedLoop = e.NeedLoop, s.push(h)
            }
        return s
    }
    static wMv(i)
    {
        var s = [];
        if (i)
            for (let t = 0; t < i.Num(); t++)
            {
                var e = i.Get(t);
                h = new QteProgressSpineSegmentProxy;
                h.Spines = QteSpineInfoProxy.LMv(e.Spines), 0 !== h.Spines.length && (h.QteStartProgress = MathUtils_1.MathUtils.Clamp((e.QteStartPercent ?? 0) * exports.PERCENT, 0, 1); h.QteEndProgress = MathUtils_1.MathUtils.Clamp((e.QteEndPercent ?? 100) * exports.PERCENT, 0, 1); h.SpineStartProgress = MathUtils_1.MathUtils.Clamp((e.SpineStartPercent ?? 0) * exports.PERCENT, 0, 1); h.SpineEndProgress = MathUtils_1.MathUtils.Clamp((e.SpineEndPercent ?? 100) * exports.PERCENT, 0, 1); h.BlendInTime = Math.max(e.BlendInTime ?? BLEND_OUT_TIME, 0); h.BlendOutTime = Math.max(e.BlendOutTime ?? 0, 0), s.push(h))
            }
        return s
    }
    static CreateQteSpineInfo(s)
    {
        if (s)
        {
            let i = !1;
            var e = new QteSpineInfoProxy;
            e.StartLoopSpines = QteSpineInfoProxy.LMv(s.StartLoopSpines), 0 < e.StartLoopSpines.length && (i = !0);
            e.ProgressSpine = QteSpineInfoProxy.LMv(s.ProgressSpine), 0 < e.ProgressSpine.length && (i = !0);
            e.ProgressSpineSegments = QteSpineInfoProxy.wMv(s.ProgressSpineSegments), 0 < e.ProgressSpineSegments.length ? i = !0 : 0 < e.ProgressSpine.length && (e.ProgressSpineSegments = [QteProgressSpineSegmentProxy.CreateLegacyProgressSegment(e.ProgressSpine)]);
            e.EndSpine = QteSpineInfoProxy.LMv(s.EndSpine), 0 < e.EndSpine.length && (i = !0);
            e.SuccessSpine = QteSpineInfoProxy.LMv(s.SuccessSpine), 0 < e.SuccessSpine.length && (i = !0);
            e.FailSpine = QteSpineInfoProxy.LMv(s.FailSpine), 0 < e.FailSpine.length && (i = !0);
            e.WaitEndSpineFinish = s.WaitEndSpineFinish;
            e.NiagaraParamNames = [];
            for (let t = 0; t < s.NiagaraParamNames.Num(); t++)
            {
                var h = s.NiagaraParamNames.Get(t);
                e.NiagaraParamNames.push(h);
                i = !0
            }
            return i ? e : void 0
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
        this.bMv = new Set;
        this.PMv = new Map;
        this.ResultSpineCheckList = new Set;
        this.N4S = new Set;
        this.V4S = new Map;
        this.H4S = new Set;
        this.j4S = new Set;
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
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotQte] Spine结束回调", ["name", t], ["ResultSpineCheckList";
this.ResultSpineCheckList]);
            this.ResultSpineCheckList.delete(t) && 0 === this.ResultSpineCheckList.size && 0 === this.H4S.size && this.CheckFinish()
        };
        this.$4S = t =>
        {
            this.W4S(t, "Complete")
        };
        this.K4S = t =>
        {
            this.W4S(t, "Interrupt")
        };
        this.Q4S = t =>
        {
            this.W4S(t, "End")
        };
        this.X4S = t =>
        {
            this.W4S(t, "Dispose")
        };
        i.SuccessCallback = this.OnQteSucceed;
        i.FailCallback = this.OnQteFailed
    }
    SetEventSpineComponents(t)
    {
        this.N4S.clear();
        for (const i of t) ObjectUtils_1.ObjectUtils.IsValid(i) && this.N4S.add(i)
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
        this.Y4S(this.IsForceStop);
        this.N4S.clear();
        this.j4S.clear();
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
        var t = this.z4S();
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
        else t && this.CheckFinish()
    }
    UpdateSequenceQte(t)
    {
        this.CacheProgress > this.LastProgress ? this.QteManager.ForwardSequenceAnim(this.Context.QteId; this.CacheProgress; this.SequenceQteEndRange) : this.CacheProgress < this.LastProgress && (this.MarkSequenceQtePending = !0; this.QteManager.BackwardSequenceAnim(this.Context.QteId; this.CacheProgress; this.SequenceQteStartRange));
        this.IsUpdateWithProgress && this.IsProgressQte && (t <= 0 || (t = Math.abs(this.CacheProgress - this.LastProgress) * this.SectionLength / ModelManager_1.ModelManager.SequenceModel.CurFrameRate * CommonDefine_1.MILLIONSECOND_PER_SECOND / t; this.QteManager.SetPlayRate(t)))
    }
    W4S(i, t)
    {
        var s;
        i && (s = Array.from(this.V4S.values()).find(t => t.Track === i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] EventSpineAnim Track结束回调", ["Event", t], ["SpineName", s?.AnimationName], ["Duration", s?.Duration], ["Component", s?.Component], ["IsPending";
this.H4S.has(i)]), ObjectUtils_1.ObjectUtils.IsValid(i) && this.J4S(i); this.H4S.delete(i)) && 0 === this.ResultSpineCheckList.size && 0 === this.H4S.size && this.CheckFinish()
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
        this.SpineInfo && (0 === (t = this.AMv()).size ? (this.UMv(), 0 < this.CacheProgress && this.View?.ManualUpdateNiagara(this.SpineInfo.NiagaraParamNames; this.CacheProgress)) : (this.DMv(); this.xMv(t); this.View?.ManualUpdateNiagara(this.SpineInfo.NiagaraParamNames; this.CacheProgress)))
    }
    AMv()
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
    xMv(t)
    {
        this.BMv(t);
        this.SpineInfo?.ProgressSpineSegments?.forEach(i =>
        {
            i.IsActive(this.CacheProgress) && i.Spines.forEach(t =>
            {
                t.Name && (this.bMv.has(t.Name) || (this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !0, i.BlendInTime); this.Z4S(t.Name, t.NeedLoop ?? !1, !0, i.BlendInTime); this.bMv.add(t.Name)); this.PMv.set(t.Name, i); this.View?.UpdateSpineForQteByName(t.Name; i.GetSpineProgress(this.CacheProgress)); this.eVS(t.Name; i.GetSpineProgress(this.CacheProgress)))
            })
        });
        this.HasPlayProgressSpine = 0 < this.bMv.size
    }
    UMv()
    {
        this.HasPlayProgressSpine && (this.BMv(new Set); this.HasPlayProgressSpine = !1);
        this.HasPlayStartSpine || (this.SpineInfo?.StartLoopSpines?.forEach(t =>
        {
            this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !1, 0);
            this.Z4S(t.Name, t.NeedLoop ?? !1, !1, 0)
        }); this.HasPlayStartSpine = !0)
    }
    DMv()
    {
        this.HasPlayStartSpine && (this.CloseSpine(this.SpineInfo?.StartLoopSpines, BLEND_OUT_TIME); this.HasPlayStartSpine = !1)
    }
    BMv(t)
    {
        for (const s of Array.from(this.bMv))
        {
            var i;
            t.has(s) || (i = this.PMv.get(s); this.View?.CloseSpineAnimation(s, i?.BlendOutTime ?? 0); this.tVS(s, i?.BlendOutTime ?? 0); this.bMv.delete(s); this.PMv.delete(s))
        }
    }
    CloseSpine(t; i = 0)
    {
        t?.forEach(t =>
        {
            this.View?.CloseSpineAnimation(t.Name, i);
            this.tVS(t.Name, i)
        })
    }
    CloseAllSpine()
    {
        this.SpineInfo && (this.CloseSpine(this.SpineInfo.GetProgressSpines()); this.CloseSpine(this.SpineInfo.StartLoopSpines); this.CloseSpine(this.SpineInfo.EndSpine); this.CloseSpine(this.SpineInfo.SuccessSpine); this.CloseSpine(this.SpineInfo.FailSpine); this.bMv.clear(); this.PMv.clear(); this.HasPlayProgressSpine = !1; this.HasPlayStartSpine = !1)
    }
    CloseProgressSpine()
    {
        this.SpineInfo && (this.HasPlayProgressSpine && (this.CloseSpine(this.SpineInfo.GetProgressSpines()); this.bMv.clear(); this.PMv.clear(); this.HasPlayProgressSpine = !1); this.HasPlayStartSpine) && (this.CloseSpine(this.SpineInfo.StartLoopSpines); this.HasPlayStartSpine = !1)
    }
    PlayResultSpine(t; i = this.SpineInfo)
    {
        i && (i === this.SpineInfo && this.CloseProgressSpine(), (t ? i.GetSuccessResultSpine() : i.GetFailResultSpine())?.forEach(t =>
        {
            t.Name && (this.View && (this.View.RegisterCallback(this.OnSpineFinishedCallback) && i.WaitEndSpineFinish && !t.NeedLoop && this.ResultSpineCheckList.add(t.Name), !this.View.PlaySonUiSpine(t.Name, t.NeedLoop, !1, 0)) && this.ResultSpineCheckList.delete(t.Name); this.Z4S(t.Name, t.NeedLoop ?? !1, !1, 0, i.WaitEndSpineFinish && !t.NeedLoop))
        }), 0 < this.ResultSpineCheckList.size) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[PlotQte] 播放结果Spine，等待回调", ["IsSuccess", t], ["ResultSpineCheckList";
this.ResultSpineCheckList])
    }
    Z4S(i, s, e, h; o = !1)
    {
        if (i)
        {
            let t = 0;
            for (const r of Array.from(this.N4S))
            {
                var n;
                ObjectUtils_1.ObjectUtils.IsValid(r) ? r.HasAnimation(i) ? (this.iVS(r), (n = r.SetAnimation(0, i, s))?.isValidAnimation() && (n.SetMixDuration(h); n.SetTimeScale(e ? 0 : 1); this.V4S.set(r,
                {
                    Component: r,
                    Track: n,
                    AnimationName: i,
                    IsFrozen: e,
                    Duration: n.getAnimationDuration()
                }), o && (this.H4S.add(n), n.AnimationComplete.Add(this.$4S), n.AnimationInterrupt.Add(this.K4S), n.AnimationEnd.Add(this.Q4S), n.AnimationDispose.Add(this.X4S)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] EventSpineAnim Track开始播放", ["SpineName", i], ["Duration", n.getAnimationDuration()], ["Component", r], ["IsLoop", s], ["IsFrozen", e], ["TimeScale", e ? 0 : 1], ["WaitForFinish", o])) : t++ : (this.N4S.delete(r); this.iVS(r))
            }
            0 < t && !this.j4S.has(i) && (this.j4S.add(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] EventSpineAnim组件缺少动画", ["SpineName", i], ["ComponentCount", t])
        }
    }
    eVS(t, i)
    {
        for (const e of Array.from(this.V4S.values()))
        {
            var s;
            e.AnimationName === t && e.IsFrozen && ObjectUtils_1.ObjectUtils.IsValid(e.Component) && ObjectUtils_1.ObjectUtils.IsValid(e.Track) && e.Track.isValidAnimation() && (s = e.Duration * i, e.Track.SetTrackTime(s), e.Track.SetMixTime(s))
        }
    }
    tVS(t, i)
    {
        if (t)
            for (const e of Array.from(this.V4S.values()))
            {
                var s;
                e.AnimationName === t && (s = e.Component; this.iVS(s), ObjectUtils_1.ObjectUtils.IsValid(s)) && s.SetEmptyAnimation(0, i)
            }
    }
    Y4S(t)
    {
        for (const s of Array.from(this.V4S.values()))
        {
            var i = s.Component;
            this.iVS(i), t && ObjectUtils_1.ObjectUtils.IsValid(i) && i.SetEmptyAnimation(0, 0)
        }
        this.V4S.clear();
        this.H4S.clear()
    }
    iVS(t)
    {
        var i = this.V4S.get(t);
        i && (this.V4S.delete(t), ObjectUtils_1.ObjectUtils.IsValid(i.Track) && this.J4S(i.Track); this.H4S.delete(i.Track))
    }
    J4S(t)
    {
        t.AnimationComplete.Remove(this.$4S), t.AnimationInterrupt.Remove(this.K4S), t.AnimationEnd.Remove(this.Q4S), t.AnimationDispose.Remove(this.X4S)
    }
    z4S()
    {
        let t = !1;
        for (const s of Array.from(this.V4S.values()))
        {
            var i;
            ObjectUtils_1.ObjectUtils.IsValid(s.Component) && ObjectUtils_1.ObjectUtils.IsValid(s.Track) && s.Track.isValidAnimation() || (i = this.H4S.has(s.Track), t ||= i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[FlowSequence][PlotQte] EventSpineAnim Track失效", ["SpineName", s.AnimationName], ["Duration", s.Duration], ["Component", s.Component], ["WasPending", i]); this.iVS(s.Component); this.N4S.delete(s.Component))
        }
        return t
    }
    CheckFinish()
    {
        this.HasFinished || this.IsSequenceQteFinished() && (this.HasFinished = !0; this.QteManager.OnSequenceQteFinished(this.Context.QteId))
    }
    IsSequenceQteFinished()
    {
        return !!this.IsForceStop || 0 === this.ResultSpineCheckList.size && 0 === this.H4S.size && !!this.CheckProgressFinish() && !this.MarkSequenceQtePending && !this.Context.IsPending()
    }
    CheckProgressFinish()
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(this.CacheProgress; this.Progress)
    }
}
exports.SequenceQteHandleBase = SequenceQteHandleBase;
//# sourceMappingURL=SequenceQteHandleBase.js.map
