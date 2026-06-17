"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    UiManager_1 = require("../Ui/UiManager"),
    UiModel_1 = require("../Ui/UiModel");
class TsAnimNotifyStatePreloadPlot extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.PlotName = void 0, this.跳过UI等待 = !0, this.锁定镜头状态 = !1, this.提前隐藏战斗界面 = !1,
            this.PlotListName = void 0, this.PlotId = 0, this.StateId = 0
    }
    Constructor() {
        this.PlotListName = void 0, this.PlotId = 0, this.StateId = 0
    }
    K2_NotifyBegin(e, t, o) {
        var r, i, l, s = e?.GetOwner();
        return !!s && !(2 === (s = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(s.GetWorld())) || 4 ===
            s || (this.PlotName ? (s = this.PlotName.split(",")) && 3 === s.length ? (r = s[0], i = s[1],
                s = s[2], r && i && s && !isNaN(Number(i)) && !isNaN(Number(s)) ? (this.PlotListName =
                    r, this.PlotId = Number(i), this.StateId = Number(s), Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("Plot", 74, "蒙太奇触发预加载剧情", ["PlotName", this.PlotName]), this.Preload(r,
                        Number(i), Number(s)), ModelManager_1.ModelManager.PlotModel.AnsPreloadMark = !
                    0, this.提前隐藏战斗界面 && (l = UiModel_1.UiModel.MainViewName, UiManager_1.UiManager
                        .GetViewByName(l)
                        ?.HideAsync()), ControllerHolder_1.ControllerHolder.PlotController
                    .RegisterOnMontageEnd(this.PlotListName, this.PlotId, this.StateId, e
                        ?.GetAnimInstance()), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot",
                    74, "TsAnimNotifyStatePreloadPlot 不存在的播放信息", ["this.PlotName", r], [
                        "this.PlotId", i
                    ], ["this.StateId", s]), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot",
                74, "TsAnimNotifyStatePreloadPlot PlotArray数量不对"), 1) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("Plot", 74, "TsAnimNotifyStatePreloadPlot 剧情引用未填写"), 1)))
    }
    GetNotifyName() {
        return "无缝进演出预准备"
    }
    Preload(e, t, o) {
        ControllerHolder_1.ControllerHolder?.PreloadControllerNew?.PreloadPlot(e, t, o, 999), ControllerHolder_1
            .ControllerHolder?.PreloadControllerNew?.PreloadPlotUi(e, t, o), ModelManager_1.ModelManager
            .PlotModel && (ModelManager_1.ModelManager.PlotModel.SeamlessLockState = this.锁定镜头状态)
    }
}
exports.default = TsAnimNotifyStatePreloadPlot;
//# sourceMappingURL=TsAnimNotifyStatePreloadPlot.js.map
