"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotAutoPlayComponent = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class PlotAutoPlayComponent
{

    constructor()
    {

        this.H5e = void 0;
        this.xOi = void 0;
        this.DXd = 0;
        this.$pt = void 0;
        this.o$p = void 0;
        this.n$p = void 0;
        this.Tmp = void 0;
        this.Rmp = void 0;
        this.Yai = t =>
        {

            this.ChangeAutoPlay(1 === t)
        }
    }
    Init(t)
    {

        this.H5e = t.Toggle;
        this.DXd = t.WaitTime;
        this.o$p = t.AutoInSeqName;
        this.n$p = t.AutoOutSeqName;
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.H5e.RootUIComp);
        this.Tmp = t.CheckTalkFinishedDelegate;
        this.Rmp = t.ContinueToNextTalkDelegate;
        this.H5e.OnStateChange.Add(this.Yai);
        this.UpdateAutoPlayToggle()
    }
    ChangeAutoPlay(t)
    {

        var e = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        0 !== e.AutoPlayState !== t && (e.AutoPlayState = t ? 1 : 0; e.AutoPlayStateCache = e.AutoPlayState; this.UpdateAutoPlayToggle(); e = this.IsTalkFinished(), t ? e && this.Rmp?.() : this.Feo())
    }
    UpdateAutoPlayToggle()
    {

        var t = 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState;
        this.H5e.SetToggleState(t ? 1 : 0);
        this.$pt && (t && this.o$p ? (this.$pt.StopCurrentSequence(); this.$pt.PlayOrReplaySequenceByName(this.o$p)) : !t && this.n$p && (this.$pt.StopCurrentSequence(); this.$pt.PlayOrReplaySequenceByName(this.n$p)))
    }
    SetToggleActive(t)
    {

        this.H5e.RootUIComp.SetUIActive(t)
    }
    MuteAutoPlay(t)
    {

        t ? (ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState = 0; this.Feo(); this.UpdateAutoPlayToggle()) : ((t = ModelManager_1.ModelManager.PlotModel.PlotConfig).AutoPlayState = t.AutoPlayStateCache; this.UpdateAutoPlayToggle(), 0 !== t.AutoPlayState && this.IsTalkFinished() && this.Rmp?.())
    }
    TryDelayPlayNextTalk()
    {

        return !!this.GetIsAutoPlay() && !!this.IsTalkFinished() && (this.Lmp(), !0)
    }
    Lmp()
    {

        this.Feo();
        this.xOi = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.Feo();
            this.Rmp?.()
        }; this.DXd)
    }
    Feo()
    {

        this.xOi && (TimerSystem_1.GameplayTimerSystem.Remove(this.xOi); this.xOi = void 0)
    }
    Clear()
    {

        this.Feo();
        this.Tmp = void 0;
        this.Rmp = void 0
    }
    IsTalkFinished()
    {

        return this.Tmp?.() ?? !1
    }
    GetIsAutoPlay()
    {

        return 0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.AutoPlayState
    }
}
exports.PlotAutoPlayComponent = PlotAutoPlayComponent;
//# sourceMappingURL=PlotAutoPlayComponent.js.map
