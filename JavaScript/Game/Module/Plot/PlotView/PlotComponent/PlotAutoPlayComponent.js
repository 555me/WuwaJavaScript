"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAutoPlayComponent = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class PlotAutoPlayComponent {
    constructor() {
        this.H5e = void 0, this.xOi = void 0, this.DXd = 0, this.qnp = void 0, this.Gnp = void 0, this.Yai = t => {
            this.ChangeAutoPlay(1 === t)
        }
    }
    Init(t) {
        this.H5e = t.Toggle, this.DXd = t.WaitTime, this.qnp = t.CheckTalkFinishedDelegate, this.Gnp = t.ContinueToNextTalkDelegate, this.H5e.OnStateChange.Add(this.Yai), this.UpdateAutoPlayToggle()
    }
    ChangeAutoPlay(t) {
        var i = ModelManager_1.ModelManager.PlotModel.PlotConfig;
        i.IsAutoPlay !== t && (i.IsAutoPlay = t, i.IsAutoPlayCache = t, this.UpdateAutoPlayToggle(), i = this.IsTalkFinished(), t ? i && this.Gnp?.() : this.Feo())
    }
    UpdateAutoPlayToggle() {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig.IsAutoPlay ? 1 : 0;
        this.H5e.SetToggleState(t)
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