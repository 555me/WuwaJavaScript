"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiBehaviorGuideFocus = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GuideDefine_1 = require("../GuideDefine"),
    GuideTestUtil_1 = require("../GuideTestUtil"),
    GuidePrefabDefine_1 = require("./GuidePrefabDefine");
class UiBehaviorGuideFocus {
    constructor(i) {
        this.RZt = void 0, this.UZt = void 0, this.AZt = void 0, this.PZt = void 0, this.OQt = void 0, this.mvm =
            void 0, this.OQt = i, this.mvm = this.OQt?.GetRootActor()
            ?.GetComponentByClass(UE.UIGuideMarkComponent.StaticClass())
    }
    SetOwner(i) {
        this.OQt = i, this.mvm = this.OQt?.GetRootActor()
            ?.GetComponentByClass(UE.UIGuideMarkComponent.StaticClass())
    }
    SetParam(...i) {
        this.RZt = i[0], this.PZt = this.RZt.ViewData.ViewConf, GuideTestUtil_1.GuideTestUtil.CheckIsGmTest(this
                .PZt) ? (i = GuideTestUtil_1.GuideTestUtil.GuideTestParams, this.UZt = i.ViewName) : this.PZt
            .DynamicTabName ? this.UZt = this.PZt.DynamicTabName : this.UZt = this.PZt.ViewName;
        i = this.OQt;
        i instanceof UiViewBase_1.UiViewBase ? this.AZt = i.Info?.Name : (i instanceof UiTabViewBase_1
            .UiTabViewBase || (0, GuideDefine_1.isCustomTabViewForGuide)(i)) && (this.AZt = i.GetViewName())
    }
    OnAfterUiShow() {
        this.RZt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "[UiBehaviorGuideFocus] OnShow", [
                "引导组id", this.RZt.OwnerGroup.Id
            ], ["聚焦引导Id", this.RZt.Id]), 1 !== this.RZt.StateMachine.CurrentState ? this.RZt
        .TryEnterExecuting() : this.RZt.GuideView?.Show())
    }
    OnBeforeUiHide() {
        this.RZt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "[UiBehaviorGuideFocus] OnHide", [
            "引导组id", this.RZt.OwnerGroup.Id
        ], ["聚焦引导Id", this.RZt.Id]), this.RZt.GuideView?.Hide())
    }
    CleanGuideStep() {
        this.RZt = void 0
    }
    OnBeforeDestroy() {
        var i;
        this.RZt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "[UiBehaviorGuideFocus] OnDestroy", [
            "引导组id", this.RZt.OwnerGroup.Id
        ], ["步骤Id", this.RZt.Id]), this.AZt = void 0, this.UZt = void 0, (i = this.RZt?.StateMachine
            ?.CurrentState) && 1 === i && this.RZt.SwitchState(3), this.RZt = void 0)
    }
    PrepareForOpenGuideFocus() {
        var i;
        return this.RZt.ViewData.ResetAttachedUiItem(), this.AZt !== this.UZt ? (Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("Guide", 16, "聚焦引导配置依附的界面与实际打开的界面不一致", ["当前打开的界面名称", this.AZt], ["引导应该依附的界面", this.UZt], [
                "引导组id", this.RZt.OwnerGroup.Id
            ], ["聚焦引导Id", this.RZt.Id]), !1) : this.xZt() ? !(!(i = this.RZt.ViewData.GetAttachedView())
            ?.GetRootActor() || !i?.GetActive()) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16,
            "聚焦引导步骤  附着界面不可见而挂起", ["this.GuideStepInfo!.Id", this.RZt.Id]), !1) : (Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("Guide", 16, "聚焦引导步骤  因找不到挂点ui而挂起", ["this.GuideStepInfo!.Id", this.RZt.Id]), !1)
    }
    xZt() {
        var i;
        return this.OQt ? this.OQt.GetRootItem() && this.OQt.GetActive() ? (i = this.PZt, !!this.mhv() || !(!this
            .Rwm() && (this.fvm(i.GuideMarkName, i.GuideMarkNameForShow) ? (Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Guide", 95, "聚焦引导索引完成[GuideMark]"), 0) : this.gvm(i.ExtraParam) ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Guide", 95, "聚焦引导索引完成[ExtraParam]"), 0) : !this.Cvm(i
                .HookName, i.HookNameForShow) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95,
                "聚焦引导索引完成[HookName]"), 0)))) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16,
            `聚焦引导 ${this.RZt.Id} 依附界面还没打开, 打开后再来`), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide",
            16, `聚焦引导 ${this.RZt.Id} AttachedUiComponentAction为空`), !1)
    }
    Rwm() {
        var i = this.RZt,
            e = this.PZt.MultiGuideBox;
        if (!e || 0 === e.length) return !1;
        if (!this.mvm) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74, "未挂载UiGuideMark组件", ["步骤Id", i
            .Id
        ]), !1;
        if (0 !== this.mvm.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74,
            "UiGuideMark组件类型错误, 应为Parent, 请检查预制体", ["步骤Id", i.Id]), !1;
        if (0 === this.mvm.Children.Num()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 74,
            "UiGuideMark组件下节点列表为空@2,这可能是对应节点还未生成", ["步骤Id", i.Id]), !1;
        var t = [];
        for (const r of e) {
            var s = this.mvm.Children.Get(r);
            if (!s || !s.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74,
                "UiGuideMark组件下未找到指定名称的节点", ["步骤Id", i.Id], ["节点名称", r]), !1;
            s = s.GetUIItem();
            if (!s) return !1;
            t.push(s)
        }
        return i.ViewData.SetMultiAttachItems(t), i.ViewData.SetAttachedUiItem(t[0]), i.ViewData
            .SetAttachedUiItemForShow(t[0]), !0
    }
    fvm(i, e) {
        var t = this.RZt;
        let s = e;
        if (!i) return !1;
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "寻找聚焦目标 [GuideMark]", ["步骤Id", t.Id], [
                "GuideMarkName", i
            ], ["GuideMarkNameForShow", s]), s = s || i, !this.mvm) return Log_1.Log.CheckError() && Log_1.Log
            .Error("Guide", 74, "未挂载UiGuideMark组件, 尝试其他方式获取聚焦控件", ["步骤Id", t.Id]), !1;
        if (0 !== this.mvm.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74,
            "UiGuideMark组件类型错误, 应为Parent, 请检查预制体", ["步骤Id", t.Id]), !1;
        if (0 === this.mvm.Children.Num()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 74,
            "UiGuideMark组件下节点列表为空@1,这可能是对应节点还未生成", ["步骤Id", t.Id]), !1;
        e = this.mvm.Children.Get(i);
        if (!e || !e.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 95,
            "UiGuideMark索引-没找到对应目标或目标无效,这可能是对应节点还未生成", ["步骤Id", t.Id], ["要寻找的Mark名字", i]), !1;
        i = e.GetUIItem();
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 95, "UiGuideMark索引-目标无效@2", ["步骤Id", t
            .Id]), !1;
        t.ViewData.SetAttachedUiItem(i);
        e = this.mvm.Children.Get(s);
        return e && e.IsValid() ? (i = e.GetUIItem()) ? (t.ViewData.SetAttachedUiItemForShow(i), !0) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("Guide", 95, "UiGuideMark索引-目标无效@4", ["步骤Id", t.Id]), !1) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("Guide", 95, "UiGuideMark索引-目标无效@3", ["步骤Id", t.Id]), !1)
    }
    gvm(i) {
        var e = this.RZt;
        return 0 < i.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "寻找聚焦目标 [ExtraParam]", [
                "步骤Id", e.Id
            ], ["参数", i]), 2 !== (i = this.OQt.GetGuideUiItemAndUiItemForShowEx(i))
            ?.length ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "聚焦引导  额外参数解析失败", ["stepInfo!.Id",
                e.Id
            ]), !1) : ((e = e.ViewData)
                .SetAttachedUiItem(i[0]), e.SetAttachedUiItemForShow(i[1]), (i = this.OQt
                    .GetGuideScrollViewToLock()) && e.TryLockScrollView(i), !0))
    }
    Cvm(i, e) {
        var t = this.RZt,
            s = this.OQt.GetGuideUiItem(i);
        let r = e;
        return r = (r = StringUtils_1.StringUtils.IsEmpty(r) ? i : r)
            ?.replace(GuidePrefabDefine_1.NEW_TAG, ""), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16,
                "寻找聚焦目标 [HookName]", ["步骤Id", t.Id], ["HookName", i], ["HookNameForShow", r]), s ? (e = this.OQt
                .GetGuideUiItem(r)) ? (t.ViewData.SetAttachedUiItem(s), t.ViewData.SetAttachedUiItemForShow(e), !
            0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16,
                "挂接组件(GuideHookRegistry)未找到该挂接点（展示用）名称，可能是等待出现或配置错误", ["当前打开的界面名称", this.AZt], ["引导应该依附的界面",
                    this.UZt
                ], ["引导组id", t.OwnerGroup.Id], ["聚焦引导Id", t.Id], ["出错的挂点名称", r]), !1) : (Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Guide", 16, "挂接组件(GuideHookRegistry)未找到该挂接点名称，可能是等待出现或配置错误", ["当前打开的界面名称", this
                    .AZt], ["引导应该依附的界面", this.UZt], ["引导组id", t.OwnerGroup.Id], ["聚焦引导Id", t.Id], ["出错的挂点名称", i]), !
                1)
    }
    mhv() {
        var i;
        return !!GuideTestUtil_1.GuideTestUtil.CheckIsGmTest(this.PZt) && ((i = GuideTestUtil_1.GuideTestUtil
                .GuideTestParams)
            .HookName ? (GuideTestUtil_1.GuideTestUtil.Debug("聚焦引导GM测试模式, 通过HookName挂点:" + i.HookName), this
                .Cvm(i.HookName, i.HookNameForShow)) : i.MarkName ? (GuideTestUtil_1.GuideTestUtil.Debug(
                "聚焦引导GM测试模式, 通过GuideMarkName挂点:" + i.MarkName), this.fvm(i.MarkName, i.MarkNameForShow)) : !!(i
                .ExtraParams && 0 < i.ExtraParams.length) && (GuideTestUtil_1.GuideTestUtil.Debug(
                "聚焦引导GM测试模式, 通过ExtraParam挂点:" + i.ExtraParams.join(",")), this.gvm(i.ExtraParams)))
    }
}
exports.UiBehaviorGuideFocus = UiBehaviorGuideFocus;
//# sourceMappingURL=UiBehaviorGuideFocus.js.map
