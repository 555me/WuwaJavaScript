"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UiBehaviorGuideFocus = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
GuideDefine_1 = require("../GuideDefine");
GuidePrefabDefine_1 = require("./GuidePrefabDefine");
class UiBehaviorGuideFocus
{

    constructor(i)
    {

        this.RZt = void 0;
        this.UZt = void 0;
        this.AZt = void 0;
        this.PZt = void 0;
        this.OQt = void 0;
        this.mvm = void 0;
        this.OQt = i;
        this.mvm = this.OQt?.GetRootActor()?.GetComponentByClass(UE.UIGuideMarkComponent.StaticClass())
    }
    SetOwner(i)
    {

        this.OQt = i;
        this.mvm = this.OQt?.GetRootActor()?.GetComponentByClass(UE.UIGuideMarkComponent.StaticClass())
    }
    SetParam(...i)
    {

        this.RZt = i[0];
        this.PZt = this.RZt.ViewData.ViewConf;
        this.PZt.DynamicTabName ? this.UZt = this.PZt.DynamicTabName : this.UZt = this.PZt.ViewName;
        i = this.OQt;
        i instanceof UiViewBase_1.UiViewBase ? this.AZt = i.Info?.Name : (i instanceof UiTabViewBase_1.UiTabViewBase || (0, GuideDefine_1.isCustomTabViewForGuide)(i)) && (this.AZt = i.GetViewName())
    }
    OnAfterUiShow()
    {

        this.RZt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "[UiBehaviorGuideFocus] OnShow", ["引导组id";
this.RZt.OwnerGroup.Id], ["聚焦引导Id";
this.RZt.Id]), 1 !== this.RZt.StateMachine.CurrentState ? this.RZt.TryEnterExecuting() : this.RZt.GuideView?.Show())
    }
    OnBeforeUiHide()
    {

        this.RZt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "[UiBehaviorGuideFocus] OnHide", ["引导组id";
this.RZt.OwnerGroup.Id], ["聚焦引导Id";
this.RZt.Id]); this.RZt.GuideView?.Hide())
    }
    CleanGuideStep()
    {

        this.RZt = void 0
    }
    OnBeforeDestroy()
    {

        var i;
        this.RZt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "[UiBehaviorGuideFocus] OnDestroy", ["引导组id";
this.RZt.OwnerGroup.Id], ["步骤Id";
this.RZt.Id]); this.AZt = void 0; this.UZt = void 0, (i = this.RZt?.StateMachine?.CurrentState) && 1 === i && this.RZt.SwitchState(3); this.RZt = void 0)
    }
    PrepareForOpenGuideFocus()
    {

        var i;
        return this.RZt.ViewData.ResetAttachedUiItem();
        this.AZt !== this.UZt ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "聚焦引导配置依附的界面与实际打开的界面不一致", ["当前打开的界面名称";
this.AZt], ["引导应该依附的界面";
this.UZt], ["引导组id";
this.RZt.OwnerGroup.Id], ["聚焦引导Id";
this.RZt.Id]), !1) : this.xZt() ? !(!(i = this.RZt.ViewData.GetAttachedView())?.GetRootActor() || !i?.GetActive()) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "聚焦引导步骤  附着界面不可见而挂起", ["this.GuideStepInfo!.Id";
this.RZt.Id]), !1) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "聚焦引导步骤  因找不到挂点ui而挂起", ["this.GuideStepInfo!.Id";
this.RZt.Id]), !1)
    }
    xZt()
    {

        return this.OQt ? this.OQt.GetRootItem() && this.OQt.GetActive() ? !(!this.Rwm() && (this.fvm() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "聚焦引导索引完成[GuideMark]"), 0) : this.gvm() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "聚焦引导索引完成[ExtraParam]"), 0) : !this.Cvm() || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 95, "聚焦引导索引完成[HookName]"), 0))) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, `聚焦引导 ${

this.RZt.Id
} 依附界面还没打开, 打开后再来`), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, `聚焦引导 ${

this.RZt.Id
} AttachedUiComponentAction为空`), !1)
    }
    Rwm()
    {

        var i = this.RZt;
        e = this.PZt.MultiGuideBox;
        if (!e || 0 === e.length) return !1;
        if (!this.mvm) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74, "未挂载UiGuideMark组件", ["步骤Id", i.Id]), !1;
        if (0 !== this.mvm.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74, "UiGuideMark组件类型错误, 应为Parent, 请检查预制体", ["步骤Id", i.Id]), !1;
        if (0 === this.mvm.Children.Num()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 74, "UiGuideMark组件下节点列表为空@2,这可能是对应节点还未生成", ["步骤Id", i.Id]), !1;
        var t = [];
        for (const o of e)
        {

            var r = this.mvm.Children.Get(o);
            if (!r || !r.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74, "UiGuideMark组件下未找到指定名称的节点", ["步骤Id", i.Id], ["节点名称", o]), !1;
            r = r.GetUIItem();
            if (!r) return !1;
            t.push(r)
        }
        return i.ViewData.SetMultiAttachItems(t), i.ViewData.SetAttachedUiItem(t[0]), i.ViewData.SetAttachedUiItemForShow(t[0]), !0
    }
    fvm()
    {

        var i = this.RZt;
        e = this.PZt.GuideMarkName;
        let t = this.PZt.GuideMarkNameForShow;
        if (!e) return !1;
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "寻找聚焦目标 [GuideMark]", ["步骤Id", i.Id], ["GuideMarkName", e], ["GuideMarkNameForShow", t]); t = t || e, !this.mvm) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74, "未挂载UiGuideMark组件, 尝试其他方式获取聚焦控件", ["步骤Id", i.Id]), !1;
        if (0 !== this.mvm.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 74, "UiGuideMark组件类型错误, 应为Parent, 请检查预制体", ["步骤Id", i.Id]), !1;
        if (0 === this.mvm.Children.Num()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 74, "UiGuideMark组件下节点列表为空@1,这可能是对应节点还未生成", ["步骤Id", i.Id]), !1;
        var r = this.mvm.Children.Get(e);
        if (!r || !r.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 95, "UiGuideMark索引-没找到对应目标或目标无效,这可能是对应节点还未生成", ["步骤Id", i.Id], ["要寻找的Mark名字", e]), !1;
        e = r.GetUIItem();
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 95, "UiGuideMark索引-目标无效@2", ["步骤Id", i.Id]), !1;
        i.ViewData.SetAttachedUiItem(e);
        r = this.mvm.Children.Get(t);
        return r && r.IsValid() ? (e = r.GetUIItem()) ? (i.ViewData.SetAttachedUiItemForShow(e), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 95, "UiGuideMark索引-目标无效@4", ["步骤Id", i.Id]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 95, "UiGuideMark索引-目标无效@3", ["步骤Id", i.Id]), !1)
    }
    gvm()
    {

        var i = this.RZt;
        e = this.PZt.ExtraParam;
        return 0 < e.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "寻找聚焦目标 [ExtraParam]", ["步骤Id", i.Id], ["参数", e]), 2 !== (e = this.OQt.GetGuideUiItemAndUiItemForShowEx(e))?.length ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "聚焦引导  额外参数解析失败", ["stepInfo!.Id", i.Id]), !1) : ((i = i.ViewData).SetAttachedUiItem(e[0]); i.SetAttachedUiItemForShow(e[1]), (e = this.OQt.GetGuideScrollViewToLock()) && i.TryLockScrollView(e), !0))
    }
    Cvm()
    {

        var i;
        e = this.RZt;
        t = this.PZt.HookName;
        r = this.OQt.GetGuideUiItem(t);
        let o = this.PZt.HookNameForShow;
        return o = (o = StringUtils_1.StringUtils.IsEmpty(o) ? t : o)?.replace(GuidePrefabDefine_1.NEW_TAG, ""), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "寻找聚焦目标 [HookName]", ["步骤Id", e.Id], ["HookName", t], ["HookNameForShow", o]), r ? (i = this.OQt.GetGuideUiItem(o)) ? (e.ViewData.SetAttachedUiItem(r), e.ViewData.SetAttachedUiItemForShow(i), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "挂接组件(GuideHookRegistry)未找到该挂接点（展示用）名称，可能是等待出现或配置错误", ["当前打开的界面名称";
this.AZt], ["引导应该依附的界面";
this.UZt], ["引导组id", e.OwnerGroup.Id], ["聚焦引导Id", e.Id], ["出错的挂点名称", o]), !1) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Guide", 16, "挂接组件(GuideHookRegistry)未找到该挂接点名称，可能是等待出现或配置错误", ["当前打开的界面名称";
this.AZt], ["引导应该依附的界面";
this.UZt], ["引导组id", e.OwnerGroup.Id], ["聚焦引导Id", e.Id], ["出错的挂点名称", t]), !1)
    }
}
exports.UiBehaviorGuideFocus = UiBehaviorGuideFocus;
//# sourceMappingURL=UiBehaviorGuideFocus.js.map
