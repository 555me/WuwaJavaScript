"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerPlotAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerPlotAction extends GuessJokerActionBase_1.GuessJokerActionBase {
    constructor(e, t, i) {
        super(), this.vZ1 = void 0, this.MDg = void 0, this.yMg = void 0, this.sZh = void 0, this.j2f = void 0,
            this.SMg = !1, this.MMg = 0, this.sZh = t, this.j2f = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "GuessJokerCard", 78, "GuessJokerPlotAction constructor", ["timing", t], ["playerType", e]);
        var s = GuessJokerUtils_1.GuessJokerUtils.GetPlotConfig(e, t, i);
        if (s) {
            var o = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiPlotConfig(e, t, i);
            if (o) {
                let e = void 0;
                var r = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(s.FlowListName, s.FlowId, s
                    .StateId);
                (e = r && (r = r.find(e => "ShowTalk" === e.Name)) && "Talk" === (r = r.Params.TalkItems[0])
                    .Type ? r : e) ? (this.vZ1 = e, this.MDg = s, this.yMg = o) : this.Done = !0
            } else Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
                    "GuessJokerPlotAction Fail：AiPlotConfig is undefined", ["playerType", e], ["timing", t]),
                this.Done = !0
        } else Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
            "GuessJokerPlotAction Fail：PlotConfig is undefined", ["playerType", e], ["timing", t], [
                "extraParam", i
            ]), this.Done = !0
    }
    OnStart() {
        this.vZ1 ? 0 < this.DelayTime ? (this.SMg = !0, this.MMg = 0) : (ModelManager_1.ModelManager
                .GuessJokerGamePlayModel.SetLastUsedPlotId(this.AiPlotId, this.PlotId), this.EMg()) : this
            .Done = !0
    }
    OnTick(e) {
        this.SMg && (this.MMg += e, this.MMg >= this.DelayTime) && (this.SMg = !1, this.MMg = 0, ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.SetLastUsedPlotId(this.AiPlotId, this.PlotId), this.EMg())
    }
    EMg() {
        var e;
        this.vZ1 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78,
                "猜鬼牌剧情 - GuessJokerPlotAction：开始播放对话", ["AiPlotConfig.Id", this.AiPlotId], ["PlotConfig.Id",
                    this.PlotId
                ]), (e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetActiveDialogLogic()) ? e
            .PlayDialog(this.vZ1, () => {
                this.Done = !0
            }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78,
                "GuessJokerPlotAction：未找到活跃的对话逻辑"), this.Done = !0)) : this.Done = !0
    }
    get Timing() {
        return this.sZh
    }
    get PlayerType() {
        return this.j2f
    }
    get AiPlotId() {
        return this.yMg?.Id ?? 0
    }
    get PlotId() {
        return this.MDg?.Id ?? 0
    }
    get DelayTime() {
        return this.yMg?.DelayTime ?? 0
    }
    get CanHardCut() {
        return this.yMg?.CanHardCut ?? !1
    }
    get WaitDeleteTime() {
        return this.yMg?.WaitDeleteTime ?? 0
    }
    get Cd() {
        return this.yMg?.Cd ?? 0
    }
    get IsInDelay() {
        return this.SMg
    }
    OnFinish() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetActiveDialogLogic();
        e && e.Clear(), this.SMg = !1, this.MMg = 0, this.MDg = void 0, this.vZ1 = void 0, this.yMg = void 0
    }
}
exports.GuessJokerPlotAction = GuessJokerPlotAction;
//# sourceMappingURL=GuessJokerPlotAction.js.map
