"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAutoPlayComponent = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class PlotAutoPlayComponent {
    constructor() {
        this.H5e = void 0, this.xOi = void 0, this.DXd = 0, this.$pt = void 0, this.Jpp = void 0, this.Zpp = void 0, this.qnp = void 0, this.Gnp = void 0, this.Yai = t => {
            this.ChangeAutoPlay(1 === t)
        }
    }
    Init(t) {
        this.H5e = t.Toggle, this.DXd = t.WaitTime, this.Jpp = t.AutoInSeqName, this.Zpp = t.AutoOutSeqName, this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.H5e.RootUIComp), this.qnp = t.CheckTalkFinishedDelegate, this.Gnp = t.ContinueToNextTalkDelegate, this.H5e.OnStateChange.Add(this.Yai), this.UpdateAutoPlayToggle()
    }
    ChangeAutoPlay(t) {
        var e = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        e.IsAutoPlay !== t && (e.IsAutoPlay = t, e.IsAutoPlayCache = t, this.UpdateAutoPlayToggle(), e = this.IsTalkFinished(), t ? e && this.Gnp?.() : this.Feo())
    }
    UpdateAutoPlayToggle() {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay;
        this.H5e.SetToggleState(t ? 1 : 0), this.$pt && (t && this.Jpp ? (this.$pt.StopCurrentSequence(), this.$pt.PlayOrReplaySequenceByName(this.Jpp)) : !t && this.Zpp && (this.$pt.StopCurrentSequence(), this.$pt.PlayOrReplaySequenceByName(this.Zpp)))
    }
    SetToggleActive(t) {
        this.H5e.RootUIComp.SetUIActive(t)
    }
    MuteAutoPlay(t) {
        t ? (ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay = !1, this.Feo(), this.UpdateAutoPlayToggle()) : ((t = ModelManager_1.ModelManager.PlotModel.PlotConfig).IsAutoPlay = t.IsAutoPlayCache, this.UpdateAutoPlayToggle(), t.IsAutoPlay && this.IsTalkFinished() && this.Gnp?.())
    }
    TryDelayPlayNextTalk() {
        return !!this.GetIsAutoPlay() && !!this.IsTalkFinished() && (this.Onp(), !0)
    }
    Onp() {
        this.Feo(), this.xOi = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.Feo(), this.Gnp?.()
        }, this.DXd)
    }
    Feo() {
        this.xOi && (TimerSystem_1.GameplayTimerSystem.Remove(this.xOi), this.xOi = void 0)
    }
    Clear() {
        this.Feo(), this.qnp = void 0, this.Gnp = void 0
    }
    IsTalkFinished() {
        return this.qnp?.() ?? !1
    }
    GetIsAutoPlay() {
        return ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay
    }
}
exports.PlotAutoPlayComponent = PlotAutoPlayComponent;
//# sourceMappingURL=PlotAutoPlayComponent.js.map