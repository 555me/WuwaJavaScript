"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TermExplanationController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    TermConfigById_1 = require("../../../Core/Define/ConfigQuery/TermConfigById"),
    TermExplanationViewStyleById_1 = require("../../../Core/Define/ConfigQuery/TermExplanationViewStyleById"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiManager_1 = require("../../Ui/UiManager"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    TermExplanationDefine_1 = require("./TermExplanationDefine"),
    POOL_CAPACITY = 5;
class TermTextRegistryHandle {
    constructor() {
        this.Id = 0, this.xr1 = void 0, this.l7 = !0, this.f8o = 0, this.ViewId = 0, this.AttachDir = 0, this
            .AttachItem = void 0, this.OnDisableClick = void 0, this.Offset = [0, 0], this.NeedHighlight = !0, this
            .LastText = "", this.LastHierarchyActive = !1, this.Group = 0, this.Priority = 0, this
            .IsEnableStateDirty = !1, this.Style = 1, this.ReportType = void 0
    }
    get UiText() {
        return this.xr1
    }
    get Enable() {
        return this.l7
    }
    get Type() {
        return this.f8o
    }
    SetEnable(t) {
        this.l7 = t, this.IsEnableStateDirty = !0
    }
    SetUiText(t) {
        this.xr1 = t
    }
    SetType(t) {
        this.f8o = t
    }
    Clear() {
        this.UiText?.GetOwner()
            .OnPreDestroyed.Clear(), this.UiText?.IsValid() && this.UiText.OnHyperLinkClickCallBack.Unbind(), this
            .SetEnable(!0), this.SetUiText(void 0), this.SetType(0), this.OnDisableClick = void 0, this.ViewId = 0,
            this.AttachDir = 0, this.AttachItem = void 0, this.Offset = [0, 0], this.NeedHighlight = !0, this
            .Group = 0, this.Priority = 0, this.IsEnableStateDirty = !1, this.Style = 1, this.ReportType = void 0,
            this.Id = 0
    }
}
class TermExplanationController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewClosed, this.M01),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationViewBeforeStart, this.dM1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnResetToBattleView, this.Gto), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnTermExplanationRegisteredTextContentChange, this.ePt), !
            0
    }
    static OnClear() {
        for (var [, t] of this.Dr1.entries()) this.Ur1.Put(t);
        return this.Br1 = 0, this.mM1 = void 0, this.Dr1.clear(), this.Ur1.Clear(), this.hW1.length = 0, this
            .cj1 = 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTermExplanationViewClosed,
                this.M01), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnTermExplanationViewBeforeStart, this.dM1), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnResetToBattleView, this.Gto), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnTermExplanationRegisteredTextContentChange, this.ePt), !0
    }
    static OnTick(t) {
        let e = !1;
        var i, r = [];
        for ([, i] of this.Dr1.entries()) i.UiText && i.UiText.IsValid() && i.UiText.IsUIActiveInHierarchy() &&
            (i.LastText !== i.UiText.text && (i.LastText = i.UiText.text, e = !0, r.push(i.Id)), i
                .IsEnableStateDirty && (i.IsEnableStateDirty = !1, e = !0, r.push(i.Id)), i
                .LastHierarchyActive || (i.LastHierarchyActive = !0, e = !0, this._W1(i.Group), r.push(i.Id))),
            i.LastHierarchyActive = i.UiText?.IsUIActiveInHierarchy() ?? !1;
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnTermExplanationRegisteredTextContentChange, r)
    }
    static RegisterTextHyperlinkByParam(t) {
        return this.RegisterTextHyperlink(t.UiText, t.ViewType, t.ReportType, t.AttachDirection, t.AttachItem, t
            .OnDisableClick, t.CustomOffset, t.Group, t.Priority, t.Style)
    }
    static RegisterTextHyperlink(t, e, i, r = 0, n, o, a, s = 0, h = 0, _ = 1) {
        if (this.kr1(t)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("TermExplanation", 74,
            "术语解释文本控件注册失败: 控件重复注册"), 0;
        this.lW1(s), this.cj1 !== s && this._W1(s);
        const l = this.Ur1.Get() ?? this.Ur1.Create();
        l.SetUiText(t), l.SetType(e), l.OnDisableClick = o, l.AttachDir = r, l.AttachItem = n ?? t, l.Group = s,
            l.Priority = h, l.Style = _, l.ReportType = i, a && (l.Offset = a), this.Dr1.set(++this.Br1, l), l
            .Id = this.Br1;
        return t.OnHyperLinkClickCallBack.Bind(t => this.Or1(l, t)), t.SetRichText(!0), t
            .SetEnableHyperLinksHighlight(!0), t.HyperLinksHoverColor = UE.Color.FromHex(TermExplanationDefine_1
                .DEFAULT_HYPERLINK_HOVER_COLOR_HEX), t.bFilterHyperLinks = !1, t.GetOwner()
            .OnPreDestroyed.Add(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TermExplanation", 74, "存在文本控件销毁前未解注册!"), this
                    .UnRegisterTextHyperlink(t)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnTermExplanationRegisteredTextContentChange, [l.Id]), this.Br1
    }
    static UnRegisterTextHyperlink(t) {
        t = this.kr1(t);
        t ? this.UnRegisterTextHyperlinkById(t) : Log_1.Log.CheckInfo() && Log_1.Log.Info("TermExplanation", 74,
            "解注册失败: 未注册的text控件")
    }
    static UnRegisterTextHyperlinkById(t) {
        var e = this.Dr1.get(t);
        e ? (this.uW1(e.Group), e.Clear(), this.Dr1.delete(t), this.Ur1.Put(e)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("TermExplanation", 74, "解注册失败: 不存在此id", ["id", t])
    }
    static SetEnableHyperLink(t, e) {
        t = this.kr1(t);
        t ? this.SetEnableHyperLinkById(t, e) : Log_1.Log.CheckError() && Log_1.Log.Error("TermExplanation", 74,
            "设置启禁用失败: 未注册的text控件")
    }
    static SetEnableHyperLinkById(t, e) {
        var i = this.Dr1.get(t);
        i ? i.Enable !== e && i.SetEnable(e) : Log_1.Log.CheckError() && Log_1.Log.Error("TermExplanation", 74,
            "设置启禁用失败: 不存在此id", ["id", t])
    }
    static OpenTermExplanationView(t) {
        var e, i = this.kr1(t);
        return i ? (e = this.Dr1.get(i)) ? 0 === (t = this.qr1(t.text))
            .length ? (Log_1.Log.CheckError() && Log_1.Log.Error("TermExplanation", 74, "术语解释打开失败: 文本中无超链接", [
                "id", i
            ]), !1) : this.Or1(e, t[0]) : (Log_1.Log.CheckError() && Log_1.Log.Error("TermExplanation", 74,
                "术语解释打开失败: 不存在此id", ["id", i]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "TermExplanation", 74, "术语解释打开失败: 未注册的text控件"), !1)
    }
    static OpenTermExplanationViewDirectly() {
        var t, e, i = [];
        let r = void 0;
        for (const o of this.dj1(this.cj1)) {
            var n = this.qr1(o.UiText.text, !1);
            for (const a of n) i.push(a);
            0 < n.length && !r && (r = o)
        }
        0 !== i.length && r ? r.Enable ? (r.NeedHighlight = !1, r.ReportType && this.FVu(r.ReportType), this
                .mM1 = r, t = {
                    HyperLinkList: Array.from(new Set(i))
                }, e = this.xbu(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnTermExplanationViewOpening, r.Type), UiManager_1.UiManager.OpenView(e, t)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("TermExplanation", 74, "术语解释打开失败: 当前文本术语功能已被手动设为失效") : Log_1.Log
            .CheckError() && Log_1.Log.Error("TermExplanation", 74, "术语解释打开失败: 当前文本中无超链接")
    }
    static HasAnyTermInCurrentTexts() {
        for (var [, t] of this.Dr1.entries())
            if (t.UiText && t.UiText.IsValid() && t.UiText.IsUIActiveInHierarchy() && t.Enable && t.Group ===
                this.cj1)
                if (0 < this.qr1(t.UiText.text)
                    .length) return !0;
        return !1
    }
    static IsUiTextRegistered(t) {
        return 0 !== this.kr1(t)
    }
    static lW1(e) {
        let i = -1;
        for (let t = 0; t < this.hW1.length; ++t)
            if (this.hW1[t][0] === e) {
                i = t;
                break
            } var t; - 1 === i ? this.hW1.push([e, 1]) : (t = this.hW1[i][1] + 1, this.hW1.splice(i, 1), this
            .hW1.push([e, t]))
    }
    static uW1(e) {
        let i = -1;
        for (let t = 0; t < this.hW1.length; ++t)
            if (this.hW1[t][0] === e) {
                i = t;
                break
            } var t; - 1 !== i && ((t = this.hW1[i][1] - 1) <= 0 ? (this.hW1.splice(i, 1), this.cj1 === e && (
                0 === this.hW1.length ? this.cj1 = 0 : this._W1(this.hW1[this.hW1.length - 1][0]))) : this
            .hW1[i][1] = t)
    }
    static _W1(e) {
        let i = -1;
        for (let t = 0; t < this.hW1.length; ++t)
            if (this.hW1[t][0] === e) {
                i = t;
                break
            } var t; - 1 === i ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("TermExplanation", 74, "术语解释组不存在: ", [
            "Group", e
        ]) : (this.cj1 = e, t = this.hW1[i], this.hW1.splice(i, 1), this.hW1.push(t))
    }
    static dj1(t, e = !0) {
        var i, r = [];
        for ([, i] of this.Dr1.entries()) i.Group === t && i.UiText && i.UiText.IsValid() && (e && !i.UiText
            .IsUIActiveInHierarchy() || r.push(i));
        return r.sort((t, e) => t.Priority - e.Priority), r
    }
    static kr1(t) {
        for (var [e, i] of this.Dr1.entries())
            if (i.UiText === t) return e;
        return 0
    }
    static Or1(t, e) {
        if (t.ReportType && this.FVu(t.ReportType), t.Enable) {
            if (this.FWu(e)) {
                t.NeedHighlight = !0, this._W1(t.Group), this.mM1 = t;
                var i = this.xbu(t),
                    r = [];
                for (const t of this.dj1(this.cj1))
                    for (const n of this.qr1(t.UiText.text, !1)) !this.FWu(n) && Info_1.Info.IsBuildShipping ||
                        r.push(n);
                e = {
                    HyperLinkList: Array.from(new Set(r)),
                    FocusedHyperLink: e
                };
                UiManager_1.UiManager.OpenView(i, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnTermExplanationViewOpening, t.Type)
            }
        } else t.OnDisableClick && t.OnDisableClick();
        return !0
    }
    static qr1(t, e = !0) {
        var i = [];
        for (const r of Array.from(t.matchAll(/href\s*=\s*(["']?)([^"'\s>]+)\1/gi))) r[2] && i.push(r[2]);
        return e ? Array.from(new Set(i)) : i
    }
    static Fr1(t) {
        0 !== t.AttachDir && (1 === t.Type ? this.Nr1(t) : 0 === t.Type && this.Vr1(t), this.Xd1(t))
    }
    static FWu(t) {
        var e = Number(t);
        return isNaN(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("TermExplanation", 74, "超链接id无法转换为数字id", [
            "Id", t
        ]), !1) : !!TermConfigById_1.configTermConfigById.GetConfig(e) || (Log_1.Log.CheckError() && Log_1
            .Log.Error("TermExplanation", 74, "词条未在表s.术语中注册", ["词条", t]), !1)
    }
    static Nr1(t) {
        var e, i, r, n = UiManager_1.UiManager.GetView(t.ViewId);
        n && (1 !== t.AttachDir && 2 !== t.AttachDir ? Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "TermExplanation", 74, "界面吸附失败: 吸附方向与界面类型不匹配") : (e = 1 === t.AttachDir ? -1 : 1, i = (n = n
                .GetTipItem())
            .GetLGUISpaceAbsolutePosition(), r = (t = t.AttachItem)
            .GetLGUISpaceAbsolutePosition()
            .X, r += (.5 - t.GetPivot()
                .X) * t.Width, n.SetLGUISpaceAbsolutePosition(new UE.Vector(r + e * ((t.Width + n
                .Width) / 2), i.Y, i.Z))))
    }
    static Vr1(t) {
        var e, i, r, n, o = UiManager_1.UiManager.GetView(t.ViewId);
        o && (3 !== t.AttachDir && 4 !== t.AttachDir ? Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "TermExplanation", 74, "界面吸附失败: 吸附方向与界面类型不匹配") : (e = 3 === t.AttachDir ? 1 : -1, r = (i = (
                    o = o.GetTipItem())
                .GetParentAsUIItem())
            .GetLGUISpaceAbsolutePosition(), n = (t = t.AttachItem)
            .GetLGUISpaceAbsolutePosition()
            .Y, n += (.5 - t.GetPivot()
                .Y) * t.Height, i.SetLGUISpaceAbsolutePosition(new UE.Vector(r.X, n + e * ((t.Height + o
                .Height) / 2), r.Z))))
    }
    static Xd1(t) {
        var e, i = UiManager_1.UiManager.GetView(t.ViewId);
        i && (e = (i = i.GetTipItem())
            .GetLGUISpaceAbsolutePosition(), i.SetLGUISpaceAbsolutePosition(new UE.Vector(e.X + t.Offset[0],
                e.Y + t.Offset[1], e.Z)))
    }
    static xbu(t) {
        var e = t.Type,
            t = t.Style,
            i = TermExplanationViewStyleById_1.configTermExplanationViewStyleById.GetConfig(t);
        return i ? 0 === e ? i.CenterView : i.SideView : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "TermExplanation", 74, "术语解释风格化配置不存在: ", ["id", t]), this.Gr1[e])
    }
    static NVu(t) {
        var e = new LogReportDefine_1.EnterViewWithTermsEvent;
        e.i_scene = t, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("TermExplanation", 74, "术语解释埋点: 进入带有术语的界面", ["场景类型", t])
    }
    static FVu(t) {
        var e = new LogReportDefine_1.ClickTermExplanationEvent;
        e.i_scene = t, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("TermExplanation", 74, "术语解释埋点: 点击超链接", ["场景类型", t])
    }
}
exports.TermExplanationController = TermExplanationController, (_a = TermExplanationController)
    .IsTickEvenPausedInternal = !0, TermExplanationController.Br1 = 0, TermExplanationController.mM1 = void 0,
    TermExplanationController.cj1 = 0, TermExplanationController.hW1 = [], TermExplanationController.Gr1 = {
        [0]: "TermExplanationCenterView",
        1: "TermExplanationSideView"
    }, TermExplanationController.Dr1 = new Map, TermExplanationController.Ur1 = new Pool_1.Pool(POOL_CAPACITY, () =>
        new TermTextRegistryHandle, t => {
            t.Clear()
        }), TermExplanationController.ePt = t => {
        for (const i of t) {
            var e = _a.Dr1.get(i);
            e && 0 < _a.qr1(e.UiText.text)
                .length && _a.NVu(e.ReportType)
        }
    }, TermExplanationController.M01 = () => {
        for (var [, t] of _a.Dr1.entries()) t.UiText && t.UiText.IsValid() && (t.UiText.SetHyperLinksHoverSpiteActive(!
            1), t.UiText.SetEnableHyperLinksHighlight(!0))
    }, TermExplanationController.dM1 = t => {
        _a.mM1 && (_a.mM1.ViewId = t, _a.mM1.NeedHighlight && (_a.mM1.UiText?.SetEnableHyperLinksHighlight(!1), _a.mM1
            .UiText?.SetHyperLinksHoverSpiteActive(!0)), _a.Fr1(_a.mM1))
    }, TermExplanationController.Gto = () => {
        UiManager_1.UiManager.CloseView("TermExplanationSideView"), UiManager_1.UiManager.CloseView(
            "TermExplanationCenterView"), UiManager_1.UiManager.CloseView("FloroRanchTermExplanationCenterView")
    };
//# sourceMappingURL=TermExplanationController.js.map
