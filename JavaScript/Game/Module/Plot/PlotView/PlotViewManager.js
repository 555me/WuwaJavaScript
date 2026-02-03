"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotViewManager = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    PlotBattleTipsView_1 = require("../TipsTalk/PlotBattleTipsView"),
    PlotBattleTopRightTipsView_1 = require("../TipsTalk/PlotBattleTopRightTipsView"),
    PlotPhotoTipsView_1 = require("../TipsTalk/PlotPhotoTipsView"),
    PlotTipsView_1 = require("../TipsTalk/PlotTipsView");
class ViewHandle {
    constructor(e = void 0, t = void 0, i = void 0) {
        this.ViewName = e, this.Param = t, this.Callback = i
    }
}
class PlotViewManager {
    constructor() {
        this.Lto = void 0, this.Dto = new Set, this.ui = !1, this.Rto = !1, this.Rjt = !1, this.Ato = new Array, this.wto = (e, t) => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] ViewChange", ["name", e], ["isShow", t]), this.Lto !== e || t && !this.Rto || (this.ui = t, this.ui && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 界面显示，打开完成", ["open", this.Lto]), this.Bto(!0), this.bto()))
        }, this.FQe = (e, t) => {}, this.$Ge = (e, t) => {
            this.vj1(e)
        }, this.yj1 = e => {
            this.Rto && e === this.Lto && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 剧情界面打开失败"), this.Lto = void 0, this.ui = !1, this.Rto = !1, this.Rjt = !0, this.Bto(!1), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面打开失败 跳过剧情", !1), this.bto())
        }, this.pea = e => {
            e ? (ModelManager_1.ModelManager.PlotModel.HangViewHud = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 引导界面打开挂起HUD剧情"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HangPlotViewHud, !0)) : (ModelManager_1.ModelManager.PlotModel.HangViewHud = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 引导界面解除挂起HUD剧情"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HangPlotViewHud, !1))
        }, this.EEd = e => {
            "PlotViewHUD" === this.GetCurrentViewName() && UiManager_1.UiManager.GetViewByName("PlotViewHUD")?.SetEnableTranslucent(e), ModelManager_1.ModelManager.PlotModel.TranslucentHud = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotView] 半透D级剧情剧情", ["visible", e])
        }, this.d3d = void 0, this.Bto = t => {
            var e = this.Dto;
            this.Dto = new Set, e.forEach(e => {
                e?.(t)
            })
        }
    }
    RegisterEvent() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotViewChange, this.wto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTutorialTipExistChanged, this.pea), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenViewFail, this.yj1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiSlowTimeVisibleChanged, this.EEd)
    }
    UnRegisterEvent() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.wto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTutorialTipExistChanged, this.pea), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenViewFail, this.yj1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiSlowTimeVisibleChanged, this.EEd)
    }
    GetCurrentViewName() {
        return this.Lto
    }
    OnUpdateSubtitle(e) {
        ModelManager_1.ModelManager.PlotModel.CurTalkItem = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotShowTalk, e, !0), ControllerHolder_1.ControllerHolder.FlowController.RecordTalkItem(e)
    }
    OnSubmitSubtitle() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotShowTalk, ModelManager_1.ModelManager.PlotModel.CurTalkItem, !1), ModelManager_1.ModelManager.PlotModel.CurTalkItem = void 0
    }
    OnShowOptions() {
        ModelManager_1.ModelManager.PlotModel.InOptions = !0
    }
    OnSelectedOptions() {
        ModelManager_1.ModelManager.PlotModel.InOptions = !1
    }
    vj1(e) {
        this.Lto === e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 剧情界面关闭", ["viewName", this.Lto]), this.Lto = void 0, this.ui = !1, this.Rto && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 剧情界面意外关闭，跳过当前剧情"), this.Rto = !1, this.Rjt = !0, this.Bto(!1), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面意外关闭 跳过剧情", !1)), this.bto())
    }
    OpenPlotView(e, t, i) {
        this.Ao(e, i, t)
    }
    ClosePlotView() {
        this.tpi()
    }
    async OpenTipsView(e, t) {
        if (!this.d3d) {
            if (e === IAction_1.EPromptStyle.Default) this.d3d = new PlotTipsView_1.PlotTipsView;
            else if (e === IAction_1.EPromptStyle.Battle) this.d3d = new PlotBattleTipsView_1.PlotBattleTipsView;
            else if (e === IAction_1.EPromptStyle.Photo) this.d3d = new PlotPhotoTipsView_1.PlotPhotoTipsView;
            else {
                if (e !== IAction_1.EPromptStyle.Battle2) return void ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面打开失败 跳过剧情", !1);
                this.d3d = new PlotBattleTopRightTipsView_1.PlotBattleTopRightTipsView
            }
            await this.d3d.OpenAsync(t) || ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面打开失败 跳过剧情", !1)
        }
    }
    CloseTipsView() {
        this.d3d && this.d3d.CloseAsync(), this.d3d = void 0
    }
    Ao(e, t, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 请求打开界面", ["new", e], ["current", this.Lto]), this.Rjt ? this.Nto(new ViewHandle(e, t, i)) : this.Lto === e ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePlotUiParam, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 重复打开"), this.WaitOpenCallback(i)) : this.Lto ? (this.Nto(new ViewHandle(e, t, i)), this.tpi()) : (this.Rjt = !0, this.Rto = !0, this.Lto = e, this.WaitOpenCallback(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 打开", ["open", e]), ["PlotViewHUD", "ActivityGamePlayPlotView"].includes(e) ? UiManager_1.UiManager.OpenView(e, t) : UiManager_1.UiManager.OpenViewByPlot(e, t))
    }
    tpi() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 请求关闭界面", ["current", this.Lto]), this.Rjt ? this.Nto(new ViewHandle) : this.Lto && (this.Rjt = !0, this.Rto = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 关闭", ["close", this.Lto]), UiManager_1.UiManager.CloseView(this.Lto))
    }
    WaitOpenCallback(e) {
        e && (this.Rto ? this.ui ? e(!0) : this.Dto.add(e) : e(!1))
    }
    RemoveCallback(e) {
        e && this.Dto.delete(e)
    }
    bto() {
        var e;
        this.Rjt = !1, 0 !== this.Ato.length && ((e = this.Ato.shift()).ViewName ? this.Ao(e.ViewName, e.Param, e.Callback) : this.tpi())
    }
    Nto(e) {
        var t;
        0 < this.Ato.length && (t = this.Ato[this.Ato.length - 1], Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 上一次操作被废弃", ["viewName", t.ViewName], ["hasCallback", void 0 !== t.Callback]), this.Ato.pop()), this.Ato.push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 操作进入缓存", ["Handle", e.ViewName ?? "CloseView"])
    }
}
exports.PlotViewManager = PlotViewManager;
//# sourceMappingURL=PlotViewManager.js.map