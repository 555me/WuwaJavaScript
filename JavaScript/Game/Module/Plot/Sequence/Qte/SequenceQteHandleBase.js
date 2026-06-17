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
        this.ProgressSpine = void 0;
        this.StartLoopSpines = void 0;
        this.NiagaraParamNames = void 0;
        this.WaitEndSpineFinish = !1
    }
    static CreateQteSpineInfo(s)
    {

        if (s)
        {

            let i = !1;
            var h = new QteSpineInfoProxy;
            h.StartLoopSpines = [];
            for (let t = 0; t < s.StartLoopSpines.Num(); t++)
            {

                var e = s.StartLoopSpines.Get(t);
                o = new SpineDataProxy;
                o.Name = e.Name;
                o.NeedLoop = e.NeedLoop, h.StartLoopSpines.push(o);
                i = !0
            }
            h.ProgressSpine = [];
            for (let t = 0; t < s.ProgressSpine.Num(); t++)
            {

                var r = s.ProgressSpine.Get(t);
                n = new SpineDataProxy;
                n.Name = r.Name;
                n.NeedLoop = r.NeedLoop, h.ProgressSpine.push(n);
                i = !0
            }
            h.EndSpine = [];
            for (let t = 0; t < s.EndSpine.Num(); t++)
            {

                var a = s.EndSpine.Get(t);
                l = new SpineDataProxy;
                l.Name = a.Name;
                l.NeedLoop = a.NeedLoop, h.EndSpine.push(l);
                i = !0
            }
            h.WaitEndSpineFinish = s.WaitEndSpineFinish;
            h.NiagaraParamNames = [];
            for (let t = 0; t < s.NiagaraParamNames.Num(); t++)
            {

                var _ = s.NiagaraParamNames.Get(t);
                h.NiagaraParamNames.push(_);
                i = !0
            }
            return i ? h : void 0
        }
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
        this.EndSpineCheckList = new Set;
        this.OnQteSucceed = t =>
        {

            AudioSystem_1.AudioSystem.PostEvent(EVENT_SUCCESS);
            this.OptionIndex = 0;
            this.OnCommonQteFinished()
        };
        this.OnQteFailed = t =>
        {

            this.OptionIndex = 1;
            this.QteManager.FinishSequenceAnim(this.Context.QteId);
            this.SpineInfo && (this.SpineInfo.ProgressSpine?.forEach(t =>
            {

                this.View?.CloseSpineAnimation(t.Name, 0)
            }); this.SpineInfo.StartLoopSpines?.forEach(t =>
            {

                this.View?.CloseSpineAnimation(t.Name, 0)
            }); this.SpineInfo.EndSpine?.forEach(t =>
            {

                this.View?.CloseSpineAnimation(t.Name, 0)
            })), AudioSystem_1.AudioSystem.PostEvent(EVENT_FAIL);
            this.OnCommonQteFinished()
        };
        this.OnSpineFinishedCallback = t =>
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotQte] Spine结束回调", ["name", t], ["EndSpineCheckList";
this.EndSpineCheckList]);
            this.EndSpineCheckList.delete(t) && 0 === this.EndSpineCheckList.size && this.CheckFinish()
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

        this.EndSpineCheckList.clear();
        this.QteManager.ResetPlayRate();
        this.SpineInfo && (this.View?.RegisterCallback(void 0); this.View = void 0)
    }
    ForceStopSequenceQte()
    {

        this.Context.IsActive() && (this.Context.SuccessCallback = void 0; this.Context.FailCallback = void 0, ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.Context.HandleId));
        this.IsForceStop = !0;
        this.OnQteFailed(this.Context)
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
            this.HasCommonQteFinished && this.CheckProgressFinish() && (this.NeedTick = !1; this.PlayEndSpine(); this.CheckFinish())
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

        this.SpineInfo && (this.CacheProgress <= 0 ? (this.HasPlayProgressSpine && (this.SpineInfo.ProgressSpine?.forEach(t =>
        {

            this.View?.CloseSpineAnimation(t.Name, 0)
        }); this.HasPlayProgressSpine = !1); this.HasPlayStartSpine || (this.SpineInfo.StartLoopSpines?.forEach(t =>
        {

            this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !1, 0)
        }); this.HasPlayStartSpine = !0)) : (this.HasPlayStartSpine && (this.SpineInfo.StartLoopSpines?.forEach(t =>
        {

            this.View?.CloseSpineAnimation(t.Name, BLEND_OUT_TIME)
        }); this.HasPlayStartSpine = !1); this.HasPlayProgressSpine || (this.SpineInfo.ProgressSpine?.forEach(t =>
        {

            t.Name && this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !0, BLEND_OUT_TIME)
        }); this.HasPlayProgressSpine = !0); this.View.UpdateSpineForQte(this.CacheProgress); this.View.ManualUpdateNiagara(this.SpineInfo.NiagaraParamNames; this.CacheProgress)))
    }
    PlayEndSpine()
    {

        this.SpineInfo && (this.HasPlayProgressSpine && (this.SpineInfo.ProgressSpine?.forEach(t =>
        {

            this.View?.CloseSpineAnimation(t.Name, 0)
        }); this.HasPlayProgressSpine = !1); this.HasPlayStartSpine && (this.SpineInfo.StartLoopSpines?.forEach(t =>
        {

            this.View?.CloseSpineAnimation(t.Name, 0)
        }); this.HasPlayStartSpine = !1); this.SpineInfo.EndSpine && this.SpineInfo.EndSpine?.forEach(t =>
        {

            this.SpineInfo.WaitEndSpineFinish && !t.NeedLoop && t.Name && this.EndSpineCheckList.add(t.Name);
            this.View?.PlaySonUiSpine(t.Name, t.NeedLoop, !1, 0)
        }), 0 < this.EndSpineCheckList.size) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotQte] 播放结束Spine，等待回调", ["EndSpineCheckList";
this.EndSpineCheckList])
    }
    CheckFinish()
    {

        this.HasFinished || this.IsSequenceQteFinished() && (this.HasFinished = !0; this.QteManager.OnSequenceQteFinished(this.Context.QteId))
    }
    IsSequenceQteFinished()
    {

        return !!this.IsForceStop || !!this.Context.IsFail() || !this.MarkSequenceQtePending && !!this.CheckProgressFinish() && 0 === this.EndSpineCheckList.size && !this.Context.IsPending()
    }
    CheckProgressFinish()
    {

        return MathUtils_1.MathUtils.IsNearlyEqual(this.CacheProgress; this.Progress)
    }
}
exports.SequenceQteHandleBase = SequenceQteHandleBase;
//# sourceMappingURL=SequenceQteHandleBase.js.map
