"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballPlotView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    PlotAvgUtils_1 = require("../../../../../Plot/Avg/PlotAvgUtils"),
    PlotAutoPlayComponent_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotAutoPlayComponent"),
    PlotComponentUtils_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotComponentUtils"),
    PlotOptionComponent_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotOptionComponent"),
    PlotTextAkComponent_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotTextAkComponent"),
    PlotTextScrollComponent_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotTextScrollComponent"),
    PlotTextWriterComponent_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotTextWriterComponent"),
    PlotWaitingProxyComponent_1 = require("../../../../../Plot/PlotView/PlotComponent/PlotWaitingProxyComponent"),
    PlotSkipComponent_1 = require("../../../../../Plot/PlotView/PlotSkipComponent"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballAvgCharacter_1 = require("./PinballAvgCharacter"),
    PinballAvgUtils_1 = require("./PinballAvgUtils"),
    PinballPlotOptionItem_1 = require("./PinballPlotOptionItem"),
    PinballPlotSelectionItem_1 = require("./PinballPlotSelectionItem"),
    PinballPlotSpineItem_1 = require("./PinballPlotSpineItem");
class PinballPlotView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CurrentContent = void 0, this.OptionItemDataList = [], this.SelectionItemDataList = [], this.AvgCharacterMap = new Map, this.PosItemMap = new Map, this.SelectionItemList = [], this.OptionLayout = void 0, this.TextScrollComponent = new PlotTextScrollComponent_1.PlotTextScrollComponent, this.OptionComponent = new PlotOptionComponent_1.PlotOptionComponent, this.DialogTextWriterComponent = new PlotTextWriterComponent_1.PlotTextWriterComponent, this.CenterTextWriterComponent = new PlotTextWriterComponent_1.PlotTextWriterComponent, this.WaitingProxyComponent = new PlotWaitingProxyComponent_1.PlotWaitingProxyComponent, this.AutoPlayComponent = new PlotAutoPlayComponent_1.PlotAutoPlayComponent, this.PlotTextAkComponent = new PlotTextAkComponent_1.PlotTextAkComponent, this.SkipComp = void 0, this.WaitingItemSeqPlayer = void 0, this.Wpu = (t, e) => {
            "Switch_In" === e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPinballBattleViewSwitchIn)
        }, this.qCp = () => {
            this.GetItem(7).SetUIActive(!1)
        }, this.Neo = () => {
            this.SkipComp.EnableSkipButton(!1);
            var t = ModelManager_1.ModelManager.PlotModel.PlotConfig.CanPause;
            this.GetExtendToggle(1).RootUIComp.SetUIActive(t), this.Oeo()
        }, this.Dvo = t => {
            this.SkipComp?.AddSummary(t.TalkOutline)
        }, this.bSC = t => {
            this.wSC(), this.CurrentContent = t, this.PSC()
        }, this.ShowOptions = () => {
            this.CurrentContent && this.CurrentContent.Options && 0 !== this.CurrentContent.Options.length && (this.OptionComponent.ShowOptions(), this.OptionComponent.RefreshOptions(this.CurrentContent.Options))
        }, this.rto = () => {
            this.CurrentContent = void 0, this.nto()
        }, this.Qzi = () => {}, this.ASC = t => {
            this.DSC(t), this.OptionLayout.RefreshByData(this.OptionItemDataList)
        }, this.USC = () => {
            this.xSC(!0)
        }, this.BSC = () => {
            this.xSC(!1)
        }, this.kSC = t => {
            this.OptionComponent.SelectOption(t)
        }, this.qSC = t => {
            this.OptionComponent.SelectOption(t)
        }, this.OSC = () => {
            this.GSC()
        }, this.FSC = () => {
            this.NSC(), this.AutoPlayComponent.TryDelayPlayNextTalk()
        }, this.VSC = () => {
            this.NSC()
        }, this.HSC = () => new PinballPlotOptionItem_1.PinballPlotOptionItem, this.t2e = () => {
            ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("UI点击跳过(PlotSubtitleView)")
        }, this.zeo = () => {
            this.AutoPlayComponent.MuteAutoPlay(!0)
        }, this.cCa = () => {
            this.AutoPlayComponent.MuteAutoPlay(!1)
        }, this.$SC = () => {
            this.WSC()
        }, this.KSC = () => {
            this.WSC()
        }, this.Unp = () => !(this.TextScrollComponent.GetIsPlaying() || this.DialogTextWriterComponent.GetIsPlaying() || this.CenterTextWriterComponent.GetIsPlaying() || this.WaitingProxyComponent.GetIsWaiting()), this.Dnp = () => {
            this.xnp()
        }, this.Bnp = () => {
            this.AutoPlayComponent.TryDelayPlayNextTalk()
        }
    }
    get CurrentOptions() {
        if (this.CurrentContent) return this.CurrentContent.Options
    }
    get HasOptions() {
        var t = this.CurrentOptions;
        return !!t && 0 !== t.length
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIScrollViewWithScrollbarComponent],
            [10, UE.UIText],
            [11, UE.UISprite],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UILayoutBase],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIText],
            [27, UE.UITexture],
            [28, UE.UITexture]
        ], this.BtnBindInfo = [
            [6, this.$SC],
            [12, this.KSC]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (let t = 3; t <= 5; t++) {
            var i = this.GetItem(t),
                n = new PinballPlotSelectionItem_1.PinballPlotSelectionItem,
                i = (e.push(n.CreateThenShowByActorAsync(i.GetOwner())), this.SelectionItemList.push(n), {
                    OptionIndex: t - 3,
                    OptionDelegate: this.qSC
                });
            this.SelectionItemDataList.push(i)
        }
        var t = ModelManager_1.ModelManager.PlotModel.PlotResult,
            s = t.FlowListName,
            o = t.FlowId,
            t = t.StateId,
            h = ModelManager_1.ModelManager.PlotModel.PlotAvg.CollectCharacters(s, o, t),
            r = [];
        r.push(this.GetItem(19));
        for (let t = 1; t < h.size; t++) r.push(LguiUtil_1.LguiUtil.CopyItem(r[0], this.GetItem(13)));
        let l = 0;
        for (const v of h) {
            var a = new PinballPlotSpineItem_1.PinballPlotSpineItem,
                _ = new PinballAvgCharacter_1.PinballAvgCharacter,
                p = r[l];
            e.push(a.CreateByActorAsync(p.GetOwner(), v)), _.Init(a), this.AvgCharacterMap.set(v, _), l++
        }
        s = ModelManager_1.ModelManager.PinballModel.CurLevelId, o = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(s), t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballAvgStyleConfigById(o?.AvgStyle ?? 1);
        e.push(this.SetTextureAsync(t.BgTexture, this.GetTexture(27))), e.push(this.SetTextureAsync(t.DecorationTexture, this.GetTexture(28))), await Promise.all(e);
        for (let t = 0; t < this.SelectionItemDataList.length; t++) this.SelectionItemList[t].Refresh(this.SelectionItemDataList[t]);
        this.PosItemMap.set("Left1", this.GetItem(14)), this.PosItemMap.set("Left2", this.GetItem(15)), this.PosItemMap.set("Center", this.GetItem(16)), this.PosItemMap.set("Right1", this.GetItem(18)), this.PosItemMap.set("Right2", this.GetItem(17)), ModelManager_1.ModelManager.PlotModel.PlotAvg.SetPerformHandler(this)
    }
    OnStart() {
        var t = this.GetLayoutBase(20);
        this.OptionLayout = new GenericLayout_1.GenericLayout(t, this.HSC), this.iMC(), this.TZC(), this.RZC(), this.oMC(), this.nMC(), this.sMC(), this.LZC(), this.knp(), this.GetItem(7).SetUIActive(!1), this.GetItem(25).SetUIActive(!1), this.UiViewSequence.AddSequenceFinishEvent("Scene_Out", this.qCp), this.UiViewSequence.StartSequenceName = "Switch_In", this.UiViewSequence.CloseSequenceName = "Switch_Out", this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotConfigChanged, this.Neo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotStartShowTalk, this.Dvo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.ShowOptions), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdatePlotSubtitle, this.bSC), this.SkipComp.AddEventListener()
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotConfigChanged, this.Neo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotStartShowTalk, this.Dvo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearPlotSubtitle, this.rto), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HidePlotUi, this.Qzi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowPlotSubtitleOptions, this.ShowOptions), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdatePlotSubtitle, this.bSC), this.SkipComp.RemoveEventListener()
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !0)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotViewChange, this.Info.Name, !1)
    }
    OnBeforeDestroy() {
        this.TextScrollComponent.Clear(), this.DialogTextWriterComponent.Clear(), this.CenterTextWriterComponent.Clear(), this.WaitingProxyComponent.Clear(), this.AutoPlayComponent.Clear();
        for (const t of this.AvgCharacterMap.values()) t.Destroy();
        this.AvgCharacterMap.clear()
    }
    iMC() {
        this.GetButton(2).RootUIComp.SetUIActive(!1), this.SkipComp = new PlotSkipComponent_1.PlotSkipComponent(this.GetButton(2), this.t2e, this.zeo, void 0, this.cCa, 15, "UiItem_ComConfirmPopup"), this.SkipComp.EnableSkipButton(!1)
    }
    oMC() {
        var t = {
            TextComponent: this.GetText(10),
            TextScrollView: this.GetScrollView(9)
        };
        this.TextScrollComponent.Init(t)
    }
    TZC() {
        var t = this.GetText(10),
            e = t.GetOwner(),
            t = {
                TextComponent: t,
                TextAnimComp: e.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()),
                TweenComp: e.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                OnAnimCompleteDelegate: this.Bnp,
                OnStopDelegate: this.Bnp
            };
        this.DialogTextWriterComponent.Init(t)
    }
    RZC() {
        var t = this.GetText(26),
            e = t.GetOwner(),
            t = {
                TextComponent: t,
                TextAnimComp: e.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()),
                TweenComp: e.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                OnAnimCompleteDelegate: this.Bnp,
                OnStopDelegate: this.Bnp
            };
        this.CenterTextWriterComponent.Init(t)
    }
    nMC() {
        var t = {
            OptionsRefreshDelegate: this.ASC,
            OptionsShowDelegate: this.USC,
            OptionsHideDelegate: this.BSC
        };
        this.OptionComponent.Init(t)
    }
    sMC() {
        var t = {
            OnWaitingStartDelegate: this.OSC,
            OnWaitingCompleteDelegate: this.FSC,
            OnWaitingCancelDelegate: this.VSC
        };
        this.WaitingProxyComponent.Init(t)
    }
    LZC() {
        this.WaitingItemSeqPlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(23))
    }
    knp() {
        var t = {
            Toggle: this.GetExtendToggle(1),
            WaitTime: PlotComponentUtils_1.PlotComponentUtils.GetAutoPlayEndWaitTime(!1),
            CheckTalkFinishedDelegate: this.Unp,
            ContinueToNextTalkDelegate: this.Dnp
        };
        this.AutoPlayComponent.Init(t)
    }
    OnTick(t) {
        this.WaitingProxyComponent.OnTick(t)
    }
    PSC() {
        if (this.CurrentContent) {
            var e = this.CurrentContent,
                i = "AvgCenterText" === e.Type,
                n = this.GetItem(7).IsUIActiveSelf();
            if (i && n ? this.UiViewSequence?.PlaySequence("Scene_Out") : i || n || (this.GetItem(7).SetUIActive(!0), this.UiViewSequence?.PlaySequence("Scene_In")), this.GetItem(25).SetUIActive(i), i) this.bZC(e);
            else {
                n = e.WhoId;
                let t = void 0;
                (t = n ? PlotAvgUtils_1.PlotAvgUtils.GetAvgTalkerConfigByTalkerId(n) : t) ? (this.GetItem(24).SetUIActive(!0), i = PublicUtil_1.PublicUtil.GetConfigIdByTable(0, n), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i)) : this.GetItem(24).SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e.TidTalk);
                var s, o, i = this.DialogTextWriterComponent.GetTextComponent();
                i && (s = PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimSpeed(!1), o = PlotComponentUtils_1.PlotComponentUtils.GetTextScrollDelayCharNum(), i = PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimDuration(e, i, s), this.DialogTextWriterComponent.SetPlayDuration(i), this.DialogTextWriterComponent.Play(), this.TextScrollComponent.SetDelayCharNum(o), this.TextScrollComponent.SetCharReadSpeed(s), this.TextScrollComponent.PlayNextFrame(), i = PlotComponentUtils_1.PlotComponentUtils.GetTalkWaitTime(e), this.WaitingProxyComponent.Wait(i), o = this.FzC(e, n, t), this.hMC(o), this.PlotTextAkComponent.PlayTalkItemStartEvent(e))
            }
        }
    }
    bZC(t) {
        var e, i = this.CenterTextWriterComponent.GetTextComponent();
        i && (e = t.TidTalk, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(26), e), e = PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimSpeed(!1), t = PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimDuration(t, i, e), this.CenterTextWriterComponent.SetPlayDuration(t), this.CenterTextWriterComponent.Play())
    }
    FzC(t, e, i) {
        var n = new Set;
        switch (t.Type) {
            case "AvgTalk":
                this.NzC(t, e, i, n);
                break;
            case "AvgEnter":
                this.VzC(t, n);
                break;
            case "AvgExit":
                this.HzC(t)
        }
        return n
    }
    NzC(t, e, i, n) {
        var s = t.PositionConfig;
        e && i && s && (i.IsGroup ? this.jzC(t, n) : (t = (i = t.AvgRoleConfig).AnimationType, i = i.IsAnimationLoop ?? !0, this.$zC(e, s, t, i, n)))
    }
    jzC(t, e) {
        var i, t = t.Actions;
        if (t && 0 !== t.length)
            for (const n of t)
                if ("AvgPlayRoleAction" === n.Name)
                    for (const s of n.Params.RoleActionList) "GroupDialog" === s.ActionType && (i = {
                        CharacterId: s.RoleId,
                        Position: s.PositionConfig,
                        AnimationType: s.AnimationType,
                        IsLoop: s.IsAnimationLoop ?? !0
                    }, ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterEnterOrChangeAnim(i), e.add(s.RoleId))
    }
    $zC(t, e, i, n, s) {
        s.add(t);
        s = {
            CharacterId: t,
            Position: e,
            AnimationType: i,
            IsLoop: n
        };
        ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterEnterOrChangeAnim(s)
    }
    VzC(t, e) {
        var i, n = t.WhoId;
        n && (e.add(n), i = (e = t.AvgRoleConfig).AnimationType, e = e.IsAnimationLoop ?? !1, n = {
            CharacterId: n,
            Position: t.PositionConfig,
            AnimationType: i,
            IsLoop: e
        }, ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterEnterAsync(n))
    }
    HzC(t) {
        t = t.WhoId;
        t && ModelManager_1.ModelManager.PlotModel.PlotAvg.AvgCharacterExitAsync(t)
    }
    wSC() {
        this.CurrentContent && this.PlotTextAkComponent.PlayTalkItemEndEvent(this.CurrentContent), this.CurrentContent = void 0, this.TextScrollComponent.Stop(), this.OptionComponent.HideOptions(), this.DialogTextWriterComponent.Stop(), this.CenterTextWriterComponent.Stop(), this.WaitingProxyComponent.Cancel()
    }
    WSC() {
        !this.CurrentContent || this.WaitingProxyComponent.GetIsWaiting() || (this.CenterTextWriterComponent.GetIsPlaying() ? this.CenterTextWriterComponent.JumpToEnd() : this.DialogTextWriterComponent.GetIsPlaying() || this.TextScrollComponent.GetIsPlaying() ? this.XPe() : this.xnp())
    }
    xnp() {
        ControllerHolder_1.ControllerHolder.FlowController.FlowShowTalk.SubmitSubtitle(this.CurrentContent)
    }
    XPe() {
        this.DialogTextWriterComponent.JumpToEnd(), this.TextScrollComponent.JumpToEnd()
    }
    nto() {
        this.TextScrollComponent.Clear()
    }
    DSC(e) {
        for (let t = this.OptionItemDataList.length = 0; t < e.length; t++) {
            var i = e[t];
            i && (i = {
                OptionIndex: t,
                OptionText: new LguiUtil_1.TableTextArgNew(i.TidTalkOption),
                OptionDelegate: this.kSC
            }, this.OptionItemDataList.push(i))
        }
    }
    xSC(t) {
        this.GetItem(22).SetUIActive(t)
    }
    SetContinueArrowActive(t) {
        ModelManager_1.ModelManager.PlotModel.CanClick = t, this.GetSprite(11).SetUIActive(t), t ? this.UiViewSequence.PlayOrReplaySequenceByName("Page") : this.UiViewSequence.StopSequenceByKey("Page")
    }
    GSC() {
        this.GetItem(23).SetUIActive(!0), this.WaitingItemSeqPlayer.PlayOrReplaySequenceByName("Progressing"), this.SetContinueArrowActive(!1)
    }
    NSC() {
        this.GetItem(23).SetUIActive(!1), this.WaitingItemSeqPlayer.StopSequenceByKey("Progressing"), this.SetContinueArrowActive(!0)
    }
    Oeo() {
        var t = ModelManager_1.ModelManager.PlotModel.PlotConfig,
            e = this.GetExtendToggle(1),
            t = t.IsAutoPlay ? 1 : 0;
        e.SetToggleState(t)
    }
    async PlayCharacterEnterPerformAsync(t) {
        var e, i = this.AvgCharacterMap.get(t.CharacterId),
            n = this.PosItemMap.get(t.Position);
        i && n && (e = PlotAvgUtils_1.PlotAvgUtils.GetSpineDirectionByPosition(t.Position), i.PlayEnterPerform(e, n, t.AnimationType, t.IsLoop), await Promise.resolve())
    }
    async PlayCharacterExitPerformAsync(t) {
        t = this.AvgCharacterMap.get(t);
        t && (t.PlayExitPerform(), await Promise.resolve())
    }
    async PlayCharacterMovePerformAsync(t) {
        var e, i, n = this.AvgCharacterMap.get(t.CharacterId);
        n && (e = this.PosItemMap.get(t.TargetPosition)) && (i = Math.abs(e.GetAnchorOffsetX() - n.GetPosition()) / t.EaseCurve.Duration, (i = PinballAvgUtils_1.PinballAvgUtils.GetMoveAkEvent(i)) && "" !== i && AudioSystem_1.AudioSystem.PostEvent(i), await n.PlayMovePerformAsync(e, t.EaseCurve))
    }
    ChangeCharacterAnim(t, e, i) {
        var n = this.AvgCharacterMap.get(t);
        n && (t = ModelManager_1.ModelManager.PlotModel.PlotAvg.GetCharacter(t)) && n.PlayAnimation(t.Direction, e, i)
    }
    hMC(t) {
        for (var [e, i] of this.AvgCharacterMap.entries()) i.UpdateSpeakStatus(t.has(e))
    }
}
exports.PinballPlotView = PinballPlotView;
//# sourceMappingURL=PinballPlotView.js.map