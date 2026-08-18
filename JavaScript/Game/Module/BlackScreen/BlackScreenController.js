"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BlackScreenController = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiLayerType_1 = require("../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../Ui/UiLayer");
BlackScreenGlobalData_1 = require("./BlackScreenGlobalData");
BlackScreenTransitionView_1 = require("./BlackScreenTransitionView");
class BlackScreenController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UiManagerInit; this.i0t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsNotifyTsAddBlackScreen; this.KNf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsNotifyTsRemoveBlackScreen; this.XNf)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UiManagerInit; this.i0t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsNotifyTsAddBlackScreen; this.KNf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsNotifyTsRemoveBlackScreen; this.XNf)
    }
    static AddBlackScreen(e, t; i = "Black")
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 10, "触发开始黑屏", ["标签", t], ["颜色", i]);
        this.aMy === t && (this.aMy = void 0);
        0 === this.o0t.size && this.r0t.ShowTemp(e, i);
        e = this.o0t.get(t);
        e ? this.o0t.set(t, ++e) : this.o0t.set(t, 1)
    }
    static AddBlackScreenDeferred(e, t)
    {
        0 < this.o0t.size ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "触发延迟黑屏,但系统黑幕已打开,直接引用计数", ["标签", t]); this.AddBlackScreen(e, t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "触发延迟黑屏,等待演出黑幕关闭时打开", ["标签", t]); this.aMy = t; this.hMy = e)
    }
    static ConsumePendingBlackScreen(e)
    {
        var t;
        void 0 !== this.aMy && (t = this.aMy; this.aMy = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "演出黑幕关闭,消费延迟黑屏标记打开系统黑幕", ["标签", t]); this.AddBlackScreen(this.hMy, t, e))
    }
    static async AddBlackScreenAsync(e, t; i = "Black")
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 10, "触发开始黑屏async", ["标签", t], ["颜色", i]);
        0 === this.o0t.size && this.r0t.ShowTemp(e, i);
        e = this.o0t.get(t);
        e ? this.o0t.set(t, ++e) : this.o0t.set(t, 1), await BlackScreenGlobalData_1.BlackScreenGlobalData.ShowPromise.Promise
    }
    static RemoveBlackScreen(e, t)
    {
        var i;
        this.aMy === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "取消未消费的延迟黑屏标记", ["标签", t]); this.aMy = void 0);
        this.r0t && (i = this.o0t.get(t)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 10, "触发结束黑屏", ["标签", t]); 1 === i ? this.o0t.delete(t) : this.o0t.set(t, --i); 0 === this.o0t.size) && this.r0t.HideTemp(e)
    }
    static IsBlackScreenActive()
    {
        return this.r0t?.IsUiActiveInHierarchy() ?? !1
    }
    static OnClear()
    {
        return this.aMy = void 0;
        this.r0t && (this.r0t.Destroy(); this.r0t = void 0), !0
    }
    static async YNf(e, t)
    {
        await this.AddBlackScreenAsync(e, t), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsAddBlackScreenFinish)
    }
}
exports.BlackScreenController = BlackScreenController, (_a = BlackScreenController).r0t = void 0;
BlackScreenController.o0t = new Map;
BlackScreenController.aMy = void 0;
BlackScreenController.hMy = "None";
BlackScreenController.i0t = () =>
{
    _a.r0t || (_a.r0t = new BlackScreenTransitionView_1.BlackScreenTransitionView, _a.r0t.CreateByResourceIdAsync("UiView_BlackScreen_Prefab", UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.CG), !0))
};
BlackScreenController.KNf = (e, t) =>
{
    _a.YNf(e, t)
};
BlackScreenController.XNf = (e, t) =>
{
    _a.RemoveBlackScreen(e, t)
};
//# sourceMappingURL=BlackScreenController.js.map
