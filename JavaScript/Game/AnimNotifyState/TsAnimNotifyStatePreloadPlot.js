"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
UiManager_1 = require("../Ui/UiManager");
UiModel_1 = require("../Ui/UiModel");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStatePreloadPlot extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.PlotName = void 0;
        this.跳过UI等待 = !0;
        this.锁定镜头状态 = !1;
        this.提前隐藏战斗界面 = !1;
        this.PlotListName = void 0;
        this.PlotId = 0;
        this.StateId = 0
    }
    Constructor()
    {
        super.Constructor();
        this.PlotListName = void 0;
        this.PlotId = 0;
        this.StateId = 0
    }
    K2_NotifyBegin(e, t, o)
    {
        var r, i, s;
        a = e?.GetOwner();
        return !!a && !(2 === (a = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(a.GetWorld())) || 4 === a || (this.PlotName ? (a = this.PlotName.split(",")) && 3 === a.length ? (r = a[0]; i = a[1]; a = a[2], r && i && a && !isNaN(Number(i)) && !isNaN(Number(a)) ? (this.PlotListName = r; this.PlotId = Number(i); this.StateId = Number(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "蒙太奇触发预加载剧情", ["PlotName";
this.PlotName]); this.Preload(r, Number(i), Number(a)); ModelManager_1.ModelManager.PlotModel.AnsPreloadMark = !0; this.提前隐藏战斗界面 && (s = UiModel_1.UiModel.MainViewName, UiManager_1.UiManager.GetViewByName(s)?.HideAsync()), ControllerHolder_1.ControllerHolder.PlotController.RegisterOnMontageEnd(this.PlotListName; this.PlotId; this.StateId, e?.GetAnimInstance()), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "TsAnimNotifyStatePreloadPlot 不存在的播放信息", ["this.PlotName", r], ["this.PlotId", i], ["this.StateId", a]), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "TsAnimNotifyStatePreloadPlot PlotArray数量不对"), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "TsAnimNotifyStatePreloadPlot 剧情引用未填写"), 1)))
    }
    GetNotifyName()
    {
        return "无缝进演出预准备"
    }
    Preload(e, t, o)
    {
        ControllerHolder_1.ControllerHolder?.PreloadControllerNew?.PreloadPlot(e, t, o, 999), ControllerHolder_1.ControllerHolder?.PreloadControllerNew?.PreloadPlotUi(e, t, o), ModelManager_1.ModelManager.PlotModel && (ModelManager_1.ModelManager.PlotModel.SeamlessLockState = this.锁定镜头状态)
    }
}
exports.default = TsAnimNotifyStatePreloadPlot;
//# sourceMappingURL=TsAnimNotifyStatePreloadPlot.js.map
