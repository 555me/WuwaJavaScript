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
BlackScreenFormationView_1 = require("./BlackScreenFormationView");
BlackScreenTransitionView_1 = require("./BlackScreenTransitionView");
blackScreenStyleConfigs = new Map([["Default",
{
    ResourceId: "UiView_BlackScreen_Prefab",
    CreateView: () => new BlackScreenTransitionView_1.BlackScreenTransitionView
}], ["Formation3D",
{
    ResourceId: "UiView_TeamSwitchLoading",
    CreateView: () => new BlackScreenFormationView_1.BlackScreenFormationView
}]]);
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
    static HGy(e)
    {
        var t;
        r = this.jGy.get(e);
        return r || (r = (t = blackScreenStyleConfigs.get(e)).CreateView(); this.jGy.set(e, r), r.CreateByResourceIdAsync(t.ResourceId, UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.CG), !0)), r
    }
    static $Gy(e)
    {
        let t = this.WGy.get(e);
        return t || (t = new Map; this.WGy.set(e, t)), t
    }
    static AddBlackScreen(e, t; r = "Black"; i = "Default")
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 10, "触发开始黑屏", ["标签", t], ["颜色", r], ["样式", i]);
        this.Y3S === t && (this.Y3S = void 0);
        var n = this.$Gy(i);
        i = (0 === n.size && this.HGy(i).ShowTemp(e, r), n.get(t));
        i ? n.set(t, ++i) : n.set(t, 1)
    }
    static AddBlackScreenDeferred(e, t)
    {
        0 < this.$Gy("Default").size ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "触发延迟黑屏,但系统黑幕已打开,直接引用计数", ["标签", t]); this.AddBlackScreen(e, t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "触发延迟黑屏,等待演出黑幕关闭时打开", ["标签", t]); this.Y3S = t; this.z3S = e)
    }
    static ConsumePendingBlackScreen(e)
    {
        var t;
        void 0 !== this.Y3S && (t = this.Y3S; this.Y3S = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "演出黑幕关闭,消费延迟黑屏标记打开系统黑幕", ["标签", t]); this.AddBlackScreen(this.z3S, t, e))
    }
    static async AddBlackScreenAsync(e, t; r = "Black"; i = "Default")
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 10, "触发开始黑屏async", ["标签", t], ["颜色", r], ["样式", i]);
        var n = this.HGy(i);
        i = this.$Gy(i);
        e = (0 === i.size && n.ShowTemp(e, r), i.get(t));
        e ? i.set(t, ++e) : i.set(t, 1), await n.ShowPromise.Promise
    }
    static RemoveBlackScreen(e, t; r = "Default")
    {
        this.Y3S === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 75, "取消未消费的延迟黑屏标记", ["标签", t]); this.Y3S = void 0);
        var i, n;
        a = this.jGy.get(r);
        a && (n = (i = this.$Gy(r)).get(t)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 10, "触发结束黑屏", ["标签", t], ["样式", r]); 1 === n ? i.delete(t) : i.set(t, --n); 0 === i.size) && a.HideTemp(e)
    }
    static IsBlackScreenActive()
    {
        for (const e of this.jGy.values())
            if (e.IsUiActiveInHierarchy()) return !0;
        return !1
    }
    static OnClear()
    {
        this.Y3S = void 0;
        for (const e of this.jGy.values()) e.Destroy();
        return this.jGy.clear(), !0
    }
    static async YNf(e, t)
    {
        await this.AddBlackScreenAsync(e, t), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsAddBlackScreenFinish)
    }
}
exports.BlackScreenController = BlackScreenController, (_a = BlackScreenController).jGy = new Map;
BlackScreenController.WGy = new Map;
BlackScreenController.Y3S = void 0;
BlackScreenController.z3S = "None";
BlackScreenController.i0t = () =>
{
    _a.HGy("Default")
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
