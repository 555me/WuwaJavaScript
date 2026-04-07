"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyStatePreloadPlot extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.PlotName = void 0, this.跳过UI等待 = !0, this.锁定镜头状态 = !1
    }
    Constructor() {}
    K2_NotifyBegin(o, e, t) {
        var r, l, a;
        return this.PlotName ? (a = this.PlotName.split(",")) && 3 === a.length ? (r = a[0], l = a[1], a = a[2], r && l && a && !isNaN(Number(l)) && !isNaN(Number(a)) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 74, "蒙太奇触发预加载剧情", ["PlotName", this.PlotName]), this.Preload(r, Number(l), Number(a)), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 74, "TsAnimNotifyStatePreloadPlot 不存在的播放信息", ["this.PlotName", r], ["this.PlotId", l], ["this.StateId", a]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 74, "TsAnimNotifyStatePreloadPlot PlotArray数量不对"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 74, "TsAnimNotifyStatePreloadPlot 剧情引用未填写"), !1)
    }
    K2_NotifyEnd(o, e) {
        return !0
    }
    GetNotifyName() {
        return "无缝进演出预准备"
    }
    Preload(o, e, t) {
        ControllerHolder_1.ControllerHolder?.PreloadControllerNew?.PreloadPlot(o, e, t, 999), ControllerHolder_1.ControllerHolder?.PreloadControllerNew?.PreloadPlotUi(o, e, t), ModelManager_1.ModelManager.SequenceModel && (ModelManager_1.ModelManager.SequenceModel.SkipUiWaiting = this.跳过UI等待), ModelManager_1.ModelManager.PlotModel && (ModelManager_1.ModelManager.PlotModel.SeamlessLockState = this.锁定镜头状态)
    }
}
exports.default = TsAnimNotifyStatePreloadPlot;
//# sourceMappingURL=TsAnimNotifyStatePreloadPlot.js.map