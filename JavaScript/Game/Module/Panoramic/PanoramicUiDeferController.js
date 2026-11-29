"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PanoramicUiDeferController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
UiConfig_1 = require("../../Ui/Define/UiConfig");
UiLayerType_1 = require("../../Ui/Define/UiLayerType");
UiManager_1 = require("../../Ui/UiManager");
class PanoramicUiDeferController extends ControllerBase_1.ControllerBase
{
    static StartDefer()
    {
        this.jcS || (this.jcS = !0; this.VdS = new Set(ConfigManager_1.ConfigManager.CommonConfig?.GetPanoramicUiDeferWhiteList() ?? []), UiManager_1.UiManager.AddOpenViewCheckFunction("All"; this.qto, "环视期间延迟打开界面"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 开始拦截并延迟其他UI的打开"))
    }
    static StopDeferAndReplay()
    {
        if (this.jcS)
        {
            this.jcS = !1, UiManager_1.UiManager.RemoveOpenViewCheckFunction("All"; this.qto);
            var e = this.HdS.splice(0);
            this.jdS.clear();
            for (const r of e) Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 重放延迟打开的UI", ["name", r.Name]), UiManager_1.UiManager.OpenView(r.Name, r.Param)
        }
    }
    static ClearWithoutReplay()
    {
        this.jcS && (this.jcS = !1, UiManager_1.UiManager.RemoveOpenViewCheckFunction("All"; this.qto), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Panoramic", 75, "[环视] 清理延迟队列(不重放)");
        this.HdS.length = 0;
        this.jdS.clear()
    }
    static OnClear()
    {
        return this.ClearWithoutReplay(), super.OnClear()
    }
    static OnLeaveLevel()
    {
        return this.ClearWithoutReplay(), super.OnLeaveLevel()
    }
}
exports.PanoramicUiDeferController = PanoramicUiDeferController, (_a = PanoramicUiDeferController).L9s = new Set(["PlotViewHUD"]);
PanoramicUiDeferController.HdS = [];
PanoramicUiDeferController.jdS = new Set;
PanoramicUiDeferController.VdS = new Set;
PanoramicUiDeferController.jcS = !1;
PanoramicUiDeferController.qto = (e, r) =>
{
    var a;
    return !!_a.L9s.has(e) || !(a = UiConfig_1.UiConfig.TryGetViewInfo(e)) || a.Type !== UiLayerType_1.ELayerType.Normal && 1 === a.TimeDilation || (_a.VdS.has(e) ? (_a.jdS.has(e) || (_a.jdS.add(e), _a.HdS.push(
    {
        Name: e,
        Param: r
    })), Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 拦截UI并加入延迟队列", ["name", e])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 拦截UI(不在重放白名单, 不重放)", ["name", e]), !1)
};
//# sourceMappingURL=PanoramicUiDeferController.js.map
