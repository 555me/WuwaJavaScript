"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowShowTalk = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelLoadingController_1 = require("../../LevelLoading/LevelLoadingController"),
    PlotController_1 = require("../PlotController");
class FlowShowTalk {
    constructor() {
        this.CurShowTalk = void 0, this.CurTalkItemIndex = 0, this.Context = void 0, this.B8 = void 0, this.S$i =
            void 0, this.U$i = -1, this.A$i = !1, this.O$i = !1, this.dbn = !1, this.gjs = !1, this.fjs = !1, this
            .fOC = !1, this.IsShowingSubtitle = !1, this.Kkg = void 0, this.Xkg = void 0, this.pOC = t => {
                this.fOC = !1, this.mbn()
            }, this.F$i = t => {
                var e;
                t && (t = this.CurShowTalk.TalkItems[this.CurTalkItemIndex], "Prompt" !== this.B8 && ("LevelD" !==
                    this.B8 || t.TimeLimitOptionGroup) ? "SystemOption" === t.Type ? (this.fjs = !0,
                    ControllerHolder_1.ControllerHolder.PlotController.ShowSystemOption(t, (t, e) => {
                        this.SelectOption(t, e)
                    })) : t.Options && 0 < t.Options.length ? (this.Context.CurOptionId = -1, this.fjs = !0,
                    this.Context.IsBackground ? (e = ControllerHolder_1.ControllerHolder.FlowController
                        .GetRecommendedOption(t), this.HandleShowTalkItemOption(e, t.Options[e].Actions)) :
                    ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager
                    .ShowPlotSubtitleOptions()) : this.V$i() : this.V$i())
            }, this.OnOptionActionCompleted = t => {
                t && this.V$i()
            }, this.SubmitSubtitle = t => {
                this.Context && !this.Context.IsBackground && this.z9C(t)
            }
    }
    FinishShowTalk() {
        this.H$i(), this.A$i = !1, ModelManager_1.ModelManager.PlotModel.CenterTextTransition(!1), ModelManager_1
            .ModelManager.PlotModel?.GrayOptionMap.clear(), ModelManager_1.ModelManager.PlotModel.CurShowTalk =
            void 0, ModelManager_1.ModelManager.PlotModel.OptionEnable = !0, ModelManager_1.ModelManager.PlotModel
            .PlotTemplate.OnFinishShowTalk(), this.Context.CurTalkId = -1, this.gjs = !1, this.fjs = !1, this
            .Context.CurOptionId = -1, this.Context.CurSubActionId = 0, this.Context.CurShowTalk = void 0, this
            .Context.CurShowTalkActionId = 0, this.CurTalkItemIndex = -1, this.CurShowTalk = void 0, this.Context =
            void 0, this.dbn = !1, this.IsShowingSubtitle = !1, this.fOC = !1, PlotController_1.PlotController
            .ClearUi(), ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1), this.B8 && this
            .CheckPlotLevelInAbc() && CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
            .ExitCameraGuideAtOnce(), TimerSystem_1.TimerSystem.Has(this.Xkg) && TimerSystem_1.TimerSystem.Remove(
                this.Xkg), this.Kkg && (Global_1.Global.CharacterController.StopKuroForceFeedback(this.Kkg
                .GamepadShakeAsset, this.Kkg.Tag), this.Kkg?.FeedbackComponent?.IsValid()) && this.Kkg
            .FeedbackComponent.Stop(), this.B8 = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .PlotEndShowTalk), ControllerHolder_1.ControllerHolder.FlowController.RunNextAction()
    }
    Start(t, e) {
        this.CurShowTalk = t, this.Context = e, this.CurTalkItemIndex = -1, this.B8 = ModelManager_1.ModelManager
            .PlotModel.PlotConfig.PlotLevel, "LevelC" !== this.B8 || t?.TalkItems[0]?.BackgroundConfig?.Type ||
            "CenterText" === t?.TalkItems[0]?.Type || LevelLoadingController_1.LevelLoadingController.CloseLoading(
                0, `FlowShowTalk_${e.FlowListName}_${e.FlowId}_` + e.FlowStateId, void 0, 0), ControllerHolder_1
            .ControllerHolder.PlotController.PlotViewManager.EmitPlotStartShowTalk(this.CurShowTalk), ModelManager_1
            .ModelManager.PlotModel.CurShowTalk = t, "Prompt" === this.B8 || this.Context.IsBackground ? this
        .V$i() : ControllerHolder_1.ControllerHolder.PlotController.WaitViewCallback(t => {
                t && this.V$i()
            })
    }
    V$i() {
        var t;
        this.CurShowTalk ? (this.CurTalkItemIndex++, !this.CurShowTalk.TalkItems || this.CurTalkItemIndex >= this
            .CurShowTalk.TalkItems.length ? this.FinishShowTalk() : (t = this.CurShowTalk.TalkItems[this
                .CurTalkItemIndex], this.j$i(t))) : ControllerHolder_1.ControllerHolder.FlowController.LogError(
            "当前不在ShowTalk节点")
    }
    SwitchTalkItem(e) {
        var i = this.CurShowTalk.TalkItems.length;
        for (let t = 0; t < i; t++) {
            var s = this.CurShowTalk.TalkItems[t];
            if (s.Id === e) return this.CurTalkItemIndex = t, void this.j$i(s)
        }
        this.FinishShowTalk()
    }
    async j$i(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[FlowShowTalk][Subtitle] 字幕显示", ["id", t.Id]), this
            .Context.CurTalkId = t.Id, this.Context.CurOptionId = -1, this.gjs = !1, this.S$i = t, this.H$i(), this
            .O$i = !1, this.dbn = !1, await this.Cbn(), await this.gbn(t), await this.fbn(), this.dbn = !0, this
            .Fc(), this.vbn(), this.vOC(), this.QCg(t.GamepadShake), this.Context.IsBackground && this.mbn()
    }
    vOC() {
        var t;
        this.fOC || (t = this.S$i.IntroActions) && 0 !== t.length && (this.fOC = !0, ControllerHolder_1
            .ControllerHolder.FlowController.ExecuteSubActions(t, this.pOC))
    }
    mbn(t) {
        !this.CurShowTalk || this.gjs || this.fOC || this.IsShowingSubtitle || (t = t ?? this.S$i, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Plot", 26, "[FlowShowTalk][Subtitle] 字幕完成", ["id", t.Id]), this
            .gjs = !0, this.S$i = void 0, ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager
            .OnSubmitSubtitle(), ControllerHolder_1.ControllerHolder.FlowController.ExecuteSubActions(t.Actions,
                this.F$i))
    }
    HandleShowTalkItemOption(t, e) {
        this.Context?.CurShowTalk && -1 === this.Context.CurOptionId && this.fjs && (this.O$i = !0, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Plot", 26, "[FlowShowTalk][Subtitle] 选择选项", ["index", t]), this
            .Context.CurOptionId = t, this.fjs = !1, ControllerHolder_1.ControllerHolder.PlotController
            .PlotViewManager.OnSelectedOptions(), ControllerHolder_1.ControllerHolder.FlowController
            .SelectOption(this.Context.CurTalkId, t), ControllerHolder_1.ControllerHolder.FlowController
            .ExecuteSubActions(e, this.OnOptionActionCompleted))
    }
    Skip() {
        var t, e; - 1 === this.CurTalkItemIndex ? this.V$i() : this.CurTalkItemIndex < this.CurShowTalk.TalkItems
            .length ? this.fjs ? (t = this.CurShowTalk.TalkItems[this.CurTalkItemIndex], e = ControllerHolder_1
                .ControllerHolder.FlowController.GetRecommendedOption(t), this.HandleShowTalkItemOption(e, t
                    .Options[e].Actions)) : !this.gjs && this.dbn && this.z9C(this.CurShowTalk.TalkItems[this
                .CurTalkItemIndex]) : this.FinishShowTalk()
    }
    H$i() {
        this.A$i && !this.O$i && ControllerHolder_1.ControllerHolder.FlowController.LogError("遗漏选项C级", [
            "Miss TalkItem Id", this.U$i
        ]), !this.CurShowTalk?.TalkItems || this.CurTalkItemIndex >= this.CurShowTalk.TalkItems.length || (this
            .A$i = !!this.CurShowTalk.TalkItems[this.CurTalkItemIndex].Options && 0 < this.CurShowTalk
            .TalkItems[this.CurTalkItemIndex].Options.length, this.U$i = this.CurShowTalk.TalkItems[this
                .CurTalkItemIndex].Id)
    }
    Fc() {
        this.Context?.IsBackground || ModelManager_1.ModelManager.PlotModel.HandlePlayMontage(this.S$i.Montage)
    }
    QCg(t) {
        !this.Context?.IsBackground && t && "LevelC" === this.B8 && (this.Xkg = TimerSystem_1.TimerSystem.Delay(
        () => {
                this.Kkg = {}, ControllerHolder_1.ControllerHolder.GamepadController
                    .TriggerGamepadShakeEvent(t.Options, this.Kkg)
            }, 1e3 * t.DelayTime))
    }
    async Cbn() {
        const o = this.S$i?.BackgroundConfig;
        o && "LevelC" === this.B8 && !this.Context.IsBackground && await ControllerHolder_1.ControllerHolder
            .PlotController.PlotViewManager.RunWithPlotView("SetBackgroundImage", async t => {
                const e = new CustomPromise_1.CustomPromise;
                var i = () => {
                    e.SetResult()
                };
                switch (o.Type) {
                    case "Clean":
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewBgFadePhoto, !1, !0,
                            void 0, i), e.IsFulfilled() || await e.Promise, await t.CloseChildView();
                        break;
                    case "Image":
                        var s = o;
                        PlotController_1.PlotController.UpdateViewControl(!1), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.PlotViewBgFadePhoto, !0, !0, s?.ImageAsset, i), e
                            .IsFulfilled() || await e.Promise, await t.CloseChildView();
                        break;
                    case "Icon":
                        s = o;
                        PlotController_1.PlotController.UpdateViewControl(!1), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.PlotViewBgFadePhoto, !0, !1, s?.ImageAsset, i), e
                            .IsFulfilled() || await e.Promise, await t.CloseChildView();
                        break;
                    case "ImageByMcGender":
                        PlotController_1.PlotController.UpdateViewControl(!1), 1 === ModelManager_1
                            .ModelManager.PlayerInfoModel.GetPlayerGender() ? EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.PlotViewBgFadePhoto, !0, !0, o.ImageAssetMale,
                            i) : 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() &&
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewBgFadePhoto, !0,
                                !0, o.ImageAssetFemale, i), e.IsFulfilled() || await e.Promise, await t
                            .CloseChildView();
                        break;
                    case "SpineImage":
                        PlotController_1.PlotController.UpdateViewControl(!1), await t.OpenChildView(o.Id, o
                            .IsLoop ?? !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .PlotViewBgFadePhoto, !1, !0, void 0, i), e.IsFulfilled() || await e.Promise
                }
                LevelLoadingController_1.LevelLoadingController.CloseLoading(0,
                    `FlowShowTalk_${this.Context.FlowListName}_${this.Context.FlowId}_` + this.Context
                    .FlowStateId, void 0, 1)
            })
    }
    async gbn(t) {
        "LevelC" === this.B8 && await ModelManager_1.ModelManager.PlotModel.PlotTemplate.HandleTemplateShowTalk(t)
    }
    async fbn() {
        if ("LevelC" === this.B8 && !this.Context.IsBackground) {
            const t = new CustomPromise_1.CustomPromise,
                e = "CenterText" === this.S$i.Type;
            ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1), ModelManager_1.ModelManager.PlotModel
                .CenterTextTransition(e, () => {
                    e || ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), t.SetResult()
                }), await t.Promise
        }
    }
    vbn() {
        this.Context.IsBackground || (this.IsShowingSubtitle = !0, "Prompt" === this.B8 && ControllerHolder_1
            .ControllerHolder.PlotController.ShowTipsView(this.S$i, this.Context.PromptStyle, this.Context
                .UiParam)) || ("LevelC" === this.B8 && "CenterText" === this.S$i?.Type ? ModelManager_1
            .ModelManager.PlotModel.ShowTalkCenterText(this.S$i, this.SubmitSubtitle) : ControllerHolder_1
            .ControllerHolder.PlotController.PlotViewManager.UpdatePlotSubtitle(this.S$i))
    }
    z9C(t) {
        this.IsShowingSubtitle = !1, this.mbn(t)
    }
    SelectOption(t, e) {
        this.Context && !this.Context.IsBackground && this.HandleShowTalkItemOption(t, e)
    }
    CheckPlotLevelInAbc() {
        return "LevelA" === this.B8 || "LevelB" === this.B8 || "LevelC" === this.B8
    }
}
exports.FlowShowTalk = FlowShowTalk;
//# sourceMappingURL=FlowShowTalk.js.map
