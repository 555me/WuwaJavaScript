"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloatingSubtitle2dCloseGuard = void 0;
const Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
UiManager_1 = require("../../../Ui/UiManager");
class FloatingSubtitle2dCloseGuard
{
    constructor()
    {
        this.ujr = void 0;
        this.jTM = 0;
        this.$TM = () =>
        {
            var i = this.ujr;
            if (i?.IsValid())
            {
                i = i.GetCurrentTime();
                i = (i.Time.FrameNumber.Value + i.Time.SubFrame) * i.Rate.Denominator / i.Rate.Numerator;
                if (!(1e-6 < Math.abs(i - this.jTM)))
                {
                    this.Stop();
                    const e = UiManager_1.UiManager.GetViewByName("PlotArtWord2dView");
                    if (e && !e.ClosePromise)
                    {
                        const t = e.GetViewId();
                        TimerSystem_1.TimerSystem.Next(() =>
                        {
                            UiManager_1.UiManager.GetView(t) !== e || e.ClosePromise || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[FloatingSubtitle2dCloseGuard]到达最后Mark，保底关闭残留字幕", ["viewId", t]), UiManager_1.UiManager.CloseViewById(t))
                        })
                    }
                }
            }
        }
    }
    Start(i, a, _)
    {
        if (this.Stop(); this.WTM(_.LevelSequencePath) && _.Mark && "loop" !== _.PlayMode)
        {
            a = a.GetMovieScene();
            i = i.GetPlayer();
            if (a && i?.IsValid())
            {
                var o = a.MarkedFrames;
                let e = void 0;
                t = -2147483648;
                for (let i = 0; i < o.Num(); i++)
                {
                    var s = o.Get(i);
                    t = Math.max(t, s.FrameNumber.Value);
                    s.Label === _.Mark && void 0 === e && (e = s.FrameNumber.Value)
                }
                void 0 !== e && e === t && (a = a.TickResolution; this.jTM = t * a.Denominator / a.Numerator, (this.ujr = i).OnPause.Add(this.$TM))
            }
        }
    }
    Stop()
    {
        this.ujr?.IsValid() && this.ujr.OnPause.Remove(this.$TM);
        this.ujr = void 0
    }
    WTM(i)
    {
        switch (i)
        {
            case "/Game/Aki/Sequence/Level/3_7/Huoxia/DiTianJian/3_7_2Dzimu_1.3_7_2Dzimu_1":
            case "/Game/Aki/Sequence/Level/3_7/Huoxia/DiTianJian/3_7_2Dzimu_2.3_7_2Dzimu_2":
            case "/Game/Aki/Sequence/Level/3_7/Huoxia/DiTianJian/3_7_2Dzimu_3.3_7_2Dzimu_3":
            case "/Game/Aki/Sequence/Level/3_7/Huoxia/DiTianJian/3_7_2Dzimu_2_kill.3_7_2Dzimu_2_kill":
            case "/Game/Aki/Sequence/Level/3_7/Huoxia/DiTianJian/3_7_2Dzimu_kill.3_7_2Dzimu_kill":
                return !0;
            default:
                return !1
        }
    }
}
exports.FloatingSubtitle2dCloseGuard = FloatingSubtitle2dCloseGuard;
//# sourceMappingURL=FloatingSubtitle2dCloseGuard.js.map
