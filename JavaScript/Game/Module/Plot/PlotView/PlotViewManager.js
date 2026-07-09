"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotViewManager = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
PlotSubtitleView_1 = require("../../Sequence/Subtitle/PlotSubtitleView");
UiAssistant_1 = require("../Sequence/Assistant/UiAssistant");
PlotBattleTipsView_1 = require("../TipsTalk/PlotBattleTipsView");
PlotBattleTopRightTipsView_1 = require("../TipsTalk/PlotBattleTopRightTipsView");
PlotPhotoTipsView_1 = require("../TipsTalk/PlotPhotoTipsView");
PlotTipsView_1 = require("../TipsTalk/PlotTipsView");
PlotView_1 = require("./PlotView");
class ViewHandle
{
    constructor(t = void 0; e = void 0; i = void 0; s = void 0)
    {
        this.ViewName = t;
        this.Param = e;
        this.Callback = i;
        this.OwnerId = s
    }
}
class PlotUiOperationHandle
{
    constructor(t, e, i, s; o = void 0)
    {
        this.Name = t;
        this.TargetView = e;
        this.Operation = i;
        this.ResultPromise = s;
        this.OnCancel = o
    }
}
class PlotViewManager
{
    constructor()
    {
        this.Lto = void 0;
        this.$yv = void 0;
        this.Dto = new Set;
        this.ui = !1;
        this.Rto = !1;
        this.Rjt = !1;
        this.Ato = new Array;
        this.Eq0 = new Array;
        this.Iq0 = !1;
        this.Tq0 = void 0;
        this.Rq0 = void 0;
        this.gIu = !1;
        this.wto = (t, e) =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] ViewChange", ["name", t], ["isShow", e]);
            this.gIu && this.Rq0 !== t || this.Lto !== t || e && !this.Rto || (this.ui = e; this.ui && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 界面显示，打开完成", ["open";
this.Lto]); this.Lq0()))
        };
        this.FQe = (t, e) =>
        {};
        this.$Ge = (t, e) =>
        {
            this.vj1(t)
        };
        this.yj1 = t =>
        {
            this.Rto && t === this.Lto && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 剧情界面打开失败"); this.Lto = void 0; this.$yv = void 0; this.ui = !1; this.Rto = !1; this.Rjt = !0; this.wq0(); this.Bto(!1); this.bq0(), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面打开失败 跳过剧情", !1); this.bto())
        };
        this.pea = t =>
        {
            t ? (ModelManager_1.ModelManager.PlotModel.HangViewHud = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 引导界面打开挂起HUD剧情"); this.HangPlotViewHud(!0)) : (ModelManager_1.ModelManager.PlotModel.HangViewHud = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 引导界面解除挂起HUD剧情"); this.HangPlotViewHud(!1))
        };
        this.EEd = t =>
        {
            "PlotViewHUD" === this.GetCurrentViewName() && UiManager_1.UiManager.GetViewByName("PlotViewHUD")?.SetEnableTranslucent(t);
            ModelManager_1.ModelManager.PlotModel.TranslucentHud = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[PlotView] 半透D级剧情剧情", ["visible", t])
        };
        this.d3d = void 0;
        this.Bto = e =>
        {
            var t = this.Dto;
            this.Dto = new Set, t.forEach(t =>
            {
                t?.(e)
            })
        }
    }
    RegisterEvent()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotViewChange; this.wto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTutorialTipExistChanged; this.pea), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenViewFail; this.yj1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiSlowTimeVisibleChanged; this.EEd)
    }
    UnRegisterEvent()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange; this.wto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTutorialTipExistChanged; this.pea), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenViewFail; this.yj1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiSlowTimeVisibleChanged; this.EEd)
    }
    GetCurrentViewName()
    {
        return this.Lto
    }
    OnUpdateSubtitle(t)
    {
        ModelManager_1.ModelManager.PlotModel.CurTalkItem = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotShowTalk, t, !0), ControllerHolder_1.ControllerHolder.FlowController.RecordTalkItem(t)
    }
    UpdatePlotSubtitle(t)
    {
        this.OnUpdateSubtitle(t);
        this.RunWhenCurrentViewReady("UpdatePlotSubtitle", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePlotSubtitle, t)
        })
    }
    UpdateTipsSubtitle(t)
    {
        return !!this.d3d && (this.OnUpdateSubtitle(t); this.d3d.RefreshSubtitle(t), !0)
    }
    OnSubmitSubtitle()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotShowTalk, ModelManager_1.ModelManager.PlotModel.CurTalkItem, !1);
        ModelManager_1.ModelManager.PlotModel.CurTalkItem = void 0
    }
    OnShowOptions()
    {
        ModelManager_1.ModelManager.PlotModel.InOptions = !0
    }
    ShowPlotSubtitleOptions()
    {
        this.OnShowOptions();
        this.RunWhenCurrentViewReady("ShowPlotSubtitleOptions", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowPlotSubtitleOptions)
        })
    }
    OnSelectedOptions()
    {
        ModelManager_1.ModelManager.PlotModel.InOptions = !1
    }
    EmitPlotStartShowTalk(t)
    {
        this.RunWhenCurrentViewReady("PlotStartShowTalk", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotStartShowTalk, t)
        })
    }
    UpdatePortraitVisible(t, e)
    {
        this.RunWhenCurrentViewReady("UpdatePortraitVisible", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePortraitVisible, t, e)
        }, e)
    }
    ClearPlotSubtitle(t)
    {
        this.Wyv("ClearPlotSubtitle", t) && this.RunWhenCurrentViewReady("ClearPlotSubtitle", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ClearPlotSubtitle)
        })
    }
    HidePlotUi(t, e)
    {
        this.Wyv("HidePlotUi", e) && this.RunWhenCurrentViewReady("HidePlotUi", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HidePlotUi, t)
        })
    }
    PlotViewBgFadePhoto(t, e, i, s)
    {
        this.RunWithPlotView("PlotViewBgFadePhoto", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewBgFadePhoto, t, e, i, s)
        }, s)
    }
    PlotViewBgFadeBlackScreen(t, e)
    {
        this.RunWhenCurrentViewReady("PlotViewBgFadeBlackScreen", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewBgFadeBlackScreen, t, e)
        }, e)
    }
    PlotDoingTextShow(t)
    {
        this.RunWithPlotSubtitleView("PlotDoingTextShow", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotDoingTextShow, t)
        })
    }
    EnableInteractPlot(t, e, i)
    {
        this.RunWithPlotSubtitleView("EnableInteractPlot", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EnableInteractPlot, t, e, i)
        })
    }
    UpdateSeqSubtitle(t)
    {
        this.RunWhenCurrentViewReady("UpdateSeqSubtitle", () =>
        {
            ControllerHolder_1.ControllerHolder.SequenceController.Event.Emit(UiAssistant_1.ESequenceEventName.UpdateSeqSubtitle, t)
        })
    }
    HandleSeqSubtitleEnd(t, e)
    {
        this.RunWhenCurrentViewReady("HandleSeqSubtitleEnd", () =>
        {
            ControllerHolder_1.ControllerHolder.SequenceController.Event.Emit(UiAssistant_1.ESequenceEventName.HandleSeqSubtitleEnd, t, e)
        })
    }
    HandlePlotOptionSelected(t)
    {
        this.RunWhenCurrentViewReady("HandlePlotOptionSelected", () =>
        {
            ControllerHolder_1.ControllerHolder.SequenceController.Event.Emit(UiAssistant_1.ESequenceEventName.HandlePlotOptionSelected, t)
        })
    }
    HandleSubSequenceStop()
    {
        this.RunWhenCurrentViewReady("HandleSubSequenceStop", () =>
        {
            ControllerHolder_1.ControllerHolder.SequenceController.Event.Emit(UiAssistant_1.ESequenceEventName.HandleSubSequenceStop)
        })
    }
    HangPlotViewHud(t)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HangPlotViewHud, t)
    }
    async RunWithPlotView(e, i, t)
    {
        return this.RunWhenCurrentViewReady(e, () =>
        {
            var t = this.Pq0();
            return t instanceof PlotView_1.PlotView ? i(t) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 当前界面不支持PlotView操作", ["operation", e]), !1)
        }, t)
    }
    async RunWithPlotSubtitleView(e, i, t)
    {
        return this.RunWhenCurrentViewReady(e, () =>
        {
            var t = this.Pq0();
            return t instanceof PlotSubtitleView_1.PlotSubtitleView ? i(t) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 当前界面不支持PlotSubtitleView操作", ["operation", e]), !1)
        }, t)
    }
    vj1(t)
    {
        this.gIu && this.Tq0 === t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 旧剧情界面按计划关闭", ["viewName";
this.Tq0]); this.rj0()) : this.Lto === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 剧情界面关闭", ["viewName";
this.Lto]); this.Lto = void 0; this.$yv = void 0; this.ui = !1; this.bq0(); this.Rto && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 剧情界面意外关闭，跳过当前剧情"); this.Rto = !1; this.Rjt = !0; this.wq0(); this.Bto(!1), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面意外关闭 跳过剧情", !1)); this.bto())
    }
    OpenPlotView(t, e, i, s)
    {
        this.Ao(t, i, e, s)
    }
    ClosePlotView(t)
    {
        this.tpi(t)
    }
    async OpenTipsView(t, e)
    {
        if (!this.d3d)
        {
            if (t === IAction_1.EPromptStyle.Default) this.d3d = new PlotTipsView_1.PlotTipsView;
            else if (t === IAction_1.EPromptStyle.Battle) this.d3d = new PlotBattleTipsView_1.PlotBattleTipsView;
            else if (t === IAction_1.EPromptStyle.Photo) this.d3d = new PlotPhotoTipsView_1.PlotPhotoTipsView;
            else
            {
                if (t !== IAction_1.EPromptStyle.Battle2) return void ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面打开失败 跳过剧情", !1);
                this.d3d = new PlotBattleTopRightTipsView_1.PlotBattleTopRightTipsView
            }
            await this.d3d.OpenAsync(e) || ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("剧情界面打开失败 跳过剧情", !1)
        }
    }
    CloseTipsView()
    {
        this.d3d && this.d3d.CloseAsync();
        this.d3d = void 0
    }
    async RunWhenCurrentViewReady(t, e, i)
    {
        var s = new CustomPromise_1.CustomPromise;
        return this.Aq0() ? (e = new PlotUiOperationHandle(t; this.Lto, e, s, i); this.Uq0() ? this.Dq0(e) : (this.Eq0.push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] UI操作进入缓存", ["operation", t], ["view", e.TargetView]))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] 剧情界面不存在，操作取消", ["operation", t]), i?.(); s.SetResult(!1)), s.Promise
    }
    Ao(t, e, i, s)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 请求打开界面", ["new", t], ["current";
this.Lto], ["ownerId", s]);
        this.Rjt ? this.Nto(new ViewHandle(t, e, i, s)) : this.Lto === t ? (void 0 !== s && (this.$yv = s); this.RunWhenCurrentViewReady("UpdatePlotUiParam", () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePlotUiParam, e)
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 重复打开"); this.WaitOpenCallback(i); this.YBv()) : this.Lto ? this.Bq0(t, e, i, s) : (this.Rjt = !0; this.Rto = !0; this.Lto = t; this.$yv = s; this.WaitOpenCallback(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 打开", ["open", t]), ["PlotViewHUD", "ActivityGamePlayPlotView"].includes(t) ? UiManager_1.UiManager.OpenView(t, e) : UiManager_1.UiManager.OpenViewByPlot(t, e))
    }
    tpi(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 请求关闭界面", ["current";
this.Lto], ["ownerId", t], ["currentOwnerId";
this.$yv]);
        this.Wyv("ClosePlotView", t) ? this.Rjt ? this.Nto(new ViewHandle(void 0, void 0, void 0, t)) : this.Lto ? (this.Rjt = !0; this.Rto = !1; this.bq0(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 关闭", ["close";
this.Lto]), UiManager_1.UiManager.CloseView(this.Lto)) : this.YBv() : this.YBv()
    }
    Bq0(t, e, i, s)
    {
        this.gIu ? this.Nto(new ViewHandle(t, e, i, s)) : (this.gIu = !0; this.Tq0 = this.Lto; this.Rq0 = t; this.Rjt = !0; this.ui = !1; this.Rto = !0; this.bq0(); this.Lto = t; this.$yv = s; this.WaitOpenCallback(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 剧情界面切换，先开新后关旧", ["from";
this.Tq0], ["to";
this.Rq0]); this.kq0(t, e))
    }
    kq0(t, e)
    {
        ["PlotViewHUD", "ActivityGamePlayPlotView"].includes(t) ? UiManager_1.UiManager.OpenView(t, e) : UiManager_1.UiManager.OpenViewByPlot(t, e)
    }
    WaitOpenCallback(t)
    {
        t && (this.Rto ? this.ui ? t(!0) : this.Dto.add(t) : t(!1))
    }
    RemoveCallback(t)
    {
        t && this.Dto.delete(t)
    }
    bto()
    {
        var t;
        this.Rjt = !1, 0 !== this.Ato.length && ((t = this.Ato.shift()).ViewName ? this.Ao(t.ViewName, t.Param, t.Callback, t.OwnerId) : this.tpi(t.OwnerId))
    }
    YBv()
    {
        this.Rjt || this.bto()
    }
    Nto(t)
    {
        this.Ato.push(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] 操作进入缓存", ["Handle", t.ViewName ?? "CloseView"], ["ownerId", t.OwnerId])
    }
    async Lq0()
    {
        this.Bto(!0);
        this.gIu ? this.Tq0 ? UiManager_1.UiManager.CloseView(this.Tq0) : (this.wq0(), await this.qq0(); this.bto()) : (await this.qq0(); this.bto())
    }
    async rj0()
    {
        this.wq0(), await this.qq0();
        this.bto()
    }
    Aq0()
    {
        return void 0 !== this.Lto
    }
    Wyv(t, e)
    {
        return void 0 === e || e === this.$yv || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[PlotView] UI操作归属不匹配，操作跳过", ["operation", t], ["current";
this.Lto], ["ownerId", e], ["currentOwnerId";
this.$yv]), !1)
    }
    Uq0()
    {
        return (!this.gIu || void 0 === this.Tq0) && this.Rto && this.ui && void 0 !== this.Pq0()
    }
    Pq0()
    {
        if (this.Lto) return UiManager_1.UiManager.GetViewByName(this.Lto)
    }
    async qq0()
    {
        this.Iq0 || (this.Iq0 = !0, await this.Gq0(); this.Iq0 = !1)
    }
    async Gq0()
    {
        var t;
        0 !== this.Eq0.length && this.Uq0() && ((t = this.Eq0.shift()).TargetView !== this.Lto ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "[PlotView] UI操作目标界面已变化，操作取消", ["operation", t.Name], ["target", t.TargetView], ["current";
this.Lto]); this.xq0(t)) : await this.Dq0(t), await this.Gq0())
    }
    async Dq0(e)
    {
        try
        {
            var t = await e.Operation();
            e.ResultPromise.SetResult(!1 !== t)
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[PlotView] UI操作执行失败", ["operation", e.Name], ["error", String(t)]), e.OnCancel?.(), e.ResultPromise.SetResult(!1)
        }
    }
    bq0()
    {
        for (; 0 < this.Eq0.length;) this.xq0(this.Eq0.shift())
    }
    xq0(t)
    {
        t.OnCancel?.(), t.ResultPromise.SetResult(!1)
    }
    wq0()
    {
        this.gIu = !1;
        this.Tq0 = void 0;
        this.Rq0 = void 0
    }
}
exports.PlotViewManager = PlotViewManager;
//# sourceMappingURL=PlotViewManager.js.map
