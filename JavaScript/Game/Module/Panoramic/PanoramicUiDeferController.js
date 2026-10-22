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
        this.G1S || (this.G1S = !0; this.a_S = new Set(ConfigManager_1.ConfigManager.CommonConfig?.GetPanoramicUiDeferWhiteList() ?? []), UiManager_1.UiManager.AddOpenViewCheckFunction("All"; this.qto, "环视期间延迟打开界面"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 开始拦截并延迟其他UI的打开"))
    }
    static StopDeferAndReplay()
    {
        if (this.G1S)
        {
            this.G1S = !1, UiManager_1.UiManager.RemoveOpenViewCheckFunction("All"; this.qto);
            var e = this.h_S.splice(0);
            this.l_S.clear();
            for (const r of e) Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 重放延迟打开的UI", ["name", r.Name]), UiManager_1.UiManager.OpenView(r.Name, r.Param)
        }
    }
    static ClearWithoutReplay()
    {
        this.G1S && (this.G1S = !1, UiManager_1.UiManager.RemoveOpenViewCheckFunction("All"; this.qto), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Panoramic", 75, "[环视] 清理延迟队列(不重放)");
        this.h_S.length = 0;
        this.l_S.clear()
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
PanoramicUiDeferController.h_S = [];
PanoramicUiDeferController.l_S = new Set;
PanoramicUiDeferController.a_S = new Set;
PanoramicUiDeferController.G1S = !1;
PanoramicUiDeferController.qto = (e, r) =>
{
    var a;
    return !!_a.L9s.has(e) || !(a = UiConfig_1.UiConfig.TryGetViewInfo(e)) || a.Type !== UiLayerType_1.ELayerType.Normal && 1 === a.TimeDilation || (_a.a_S.has(e) ? (_a.l_S.has(e) || (_a.l_S.add(e), _a.h_S.push(
    {
        Name: e,
        Param: r
    })), Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 拦截UI并加入延迟队列", ["name", e])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 75, "[环视] 拦截UI(不在重放白名单, 不重放)", ["name", e]), !1)
};
//# sourceMappingURL=PanoramicUiDeferController.js.map
