"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TabViewComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    UiTabViewStorage_1 = require("../../../Ui/UiTabViewStorage");
class TabViewComponent {
    constructor(i, t = 0) {
        this.Hbt = i, this.Cq1 = 0, this.pq1 = void 0, this.y9 = void 0, this.jbt = new Map, this.UXp = void 0, this
            .Wbt = (i, t) => {
                var e = this.pq1 ?? this.y9;
                t.DynamicTabName === e && (t = this.jbt.get(e)) && i.ViewData.SetAttachedView(t)
            }, this.Cq1 = t, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideFocusNeedUiTabView, this
                .Wbt)
    }
    Kbt(i, t) {
        i?.RegisterViewModule?.(t)
    }
    Qbt() {
        for (const i of this.jbt.values()) i.Destroy();
        this.jbt.clear()
    }
    AXp(i) {
        i = this.jbt.get(i);
        i && (i.IsCreateOrCreating || i.IsStarting ? Log_1.Log.CheckInfo() && Log_1.Log.Info("UiTabModule", 10,
            "异步加载中,不执行页签隐藏", ["TabViewName", this.pq1]) : i.HideUiTabView(!0))
    }
    HideCurrentTabView() {
        var i = this.jbt.get(this.pq1);
        i && (i.IsCreateOrCreating || i.IsStarting ? Log_1.Log.CheckInfo() && Log_1.Log.Info("UiTabModule", 10,
            "异步加载中,不执行页签隐藏", ["TabViewName", this.pq1]) : (i.HideUiTabView(!0), this.pq1 = void 0))
    }
    ToggleCallBackNew(i, t, e = void 0, s = void 0, o = void 0) {
        const h = this.vq1(t, o);
        this.pq1 = h;
        let r = this.jbt.get(h);
        r ? (r.SetParams(i), r.SetExtraParams(s)) : (o = UiTabViewStorage_1.UiTabViewStorage.GetUiTabViewBase(t), (
                r = new o.CreateUiTabView)
            .SetTabViewName(t), r.SetParams(i), r.SetExtraParams(s), this.Kbt(e, r), this.jbt.set(h, r), r
            .CreateByResourceIdAsync(o.ResourceId, this.Hbt)
            .then(() => {
                this.pq1 === h ? (void 0 !== this.UXp && this.AXp(this.UXp), this.UXp = h, r
                    ?.ShowUiTabViewFromToggle()) : r?.HideUiTabView(!0)
            })), r.IsCreateOrCreating || r.IsStarting || (void 0 !== this.UXp && this.AXp(this.UXp), this.UXp =
            h, r.ShowUiTabViewFromToggle())
    }
    ToggleCallBack(i, t, e = void 0, s = void 0, o = void 0) {
        const h = this.vq1(t, o);
        void 0 !== this.pq1 && this.HideCurrentTabView(), this.pq1 = h;
        let r = this.jbt.get(h);
        r ? (r.SetParams(i), r.SetExtraParams(s)) : (o = UiTabViewStorage_1.UiTabViewStorage.GetUiTabViewBase(t), (
                r = new o.CreateUiTabView)
            .SetTabViewName(t), r.SetParams(i), r.SetExtraParams(s), this.Kbt(e, r), this.jbt.set(h, r), r
            .CreateByResourceIdAsync(o.ResourceId, this.Hbt)
            .then(() => {
                this.pq1 === h ? r?.ShowUiTabViewFromToggle() : r?.HideUiTabView(!0)
            })), r.IsCreateOrCreating || r.IsStarting || r.ShowUiTabViewFromToggle()
    }
    vq1(i, t = void 0) {
        return 1 === this.Cq1 && void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiTabModule", 27,
                "索引模式下必须传入索引"), "") : 1 === this.Cq1 ? StringUtils_1.StringUtils.Format("{0}_{1}", i, t
        .toString()) : i
    }
    GetCurrentTabViewName(i = void 0) {
        var t;
        if (1 !== this.Cq1 || void 0 !== i) return 1 === this.Cq1 ? 2 !== (t = this.pq1?.split("_"))
            ?.length ? void(Log_1.Log.CheckError() && Log_1.Log.Error("UiTabModule", 27, "索引模式下Key不符合规范")) : t[
                1] !== i?.toString() ? void(Log_1.Log.CheckError() && Log_1.Log.Error("UiTabModule", 27,
                "索引模式下Key索引不一致")) : t[0] : this.pq1;
        Log_1.Log.CheckError() && Log_1.Log.Error("UiTabModule", 27, "索引模式下必须传入索引")
    }
    GetCurrentTabView() {
        return this.jbt.get(this.pq1)
    }
    GetTabViewByTabKey(i, t = void 0) {
        return this.jbt.get(this.vq1(i, t))
    }
    SetCurrentTabViewState(i) {
        var t;
        this.pq1 && (t = this.jbt.get(this.pq1)) && (i && t.IsHideOrHiding ? t.ShowUiTabViewFromView() : i || t
            .IsHideOrHiding || t.HideUiTabView(!1))
    }
    DestroyTabViewComponent() {
        this.Qbt(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideFocusNeedUiTabView, this.Wbt)
    }
}
exports.TabViewComponent = TabViewComponent;
//# sourceMappingURL=TabViewComponent.js.map
