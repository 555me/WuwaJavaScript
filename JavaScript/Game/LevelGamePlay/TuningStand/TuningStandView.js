"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TuningStandView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    HelpController_1 = require("../../Module/Help/HelpController"),
    GenericLayout_1 = require("../../Module/Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Module/Util/LguiUtil"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    TuningStandBubbleNode_1 = require("./Item/TuningStandBubbleNode"),
    TuningStandGridItem_1 = require("./Item/TuningStandGridItem"),
    TuningStandDefine_1 = require("./TuningStandDefine"),
    TuningStandNodeTween_1 = require("./TuningStandNodeTween");
class TuningStandView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MusicItem = void 0, this.MusicItemPlay = void 0, this.GuideItem = void 0, this
            .CaptionItem = void 0, this.Config = void 0, this.IsTuning = !1, this.GridLayout = void 0, this
            .FinishCb = void 0, this.TooLongHandle = void 0, this.FloroSequencer = void 0, this
            .IsFloroTalking = !1, this.MainSequencer = void 0, this.IsMainTalking = !1, this.BubbleTimer =
            void 0, this.eku = 0, this.LightButtonLeft = void 0, this.LightButtonRight = void 0, this.r5u =
            void 0, this.o5u = void 0, this.n5u = !1, this.mQc = !1, this.I5t = () => {
                this.UiViewSequence.CloseSequenceName = "Close", this.mQc ? this.OnClearClose() : this.CloseMe()
            }, this.fFo = () => {
                HelpController_1.HelpController.OpenHelpById(TuningStandDefine_1.TUNINGSTAND_HELP_ID)
            }, this.V2e = () => {
                return new TuningStandGridItem_1.TuningStandGridItem
            }, this.Jbu = e => {
                var t = this.GridLayout.GetLayoutItemList();
                if (void 0 !== e) t[e].RefreshGrid();
                else
                    for (const i of t) i.RefreshGrid()
            }, this.Zbu = () => {
                this.TooLongHandle && (TimerSystem_1.GameplayTimerSystem.Has(this.TooLongHandle) &&
                        TimerSystem_1.GameplayTimerSystem.Remove(this.TooLongHandle), this.TooLongHandle =
                        void 0), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .ResetNavigationFocusForViewWithDirtyCheck(), this.mQc = !0, this.GetItem(19)
                    .SetUIActive(!0), this.IsTuning && ModelManager_1.ModelManager.TuningStandModel
                    .TryStartBubbleFlow(IAction_1.ETuningStandBubbleTriggerType.LinkComplete)
            }, this.eVu = t => {
                var e, i = this.GridLayout.GetLayoutItemList(),
                    s = ModelManager_1.ModelManager.TuningStandModel.GetGridList();
                let n = !1;
                for (let e = 0; e < i.length; e++) t.includes(e) || i[e].StartRevolving();
                for (const o of t) {
                    const _ = i[o];
                    var h = s[o].GridType,
                        r = this.MusicItem.GetActiveNode(h);
                    const a = _.GetRootItem()
                        .D_K2_GetComponentLocation(),
                        v = r.D_K2_GetComponentLocation();
                    h === IAction_1.ETuningStandGridType.Start1 && TimerSystem_1.TimerSystem.Delay(() => {
                        this.r5u?.PlayTween(a, v), _.StartRevolving()
                    }, 250), h === IAction_1.ETuningStandGridType.Start2 && (n = !0, _.StartRevolving(),
                        this.o5u?.PlayTween(a, v))
                }
                n || (e = this.GetItem(0)
                    .D_K2_GetComponentLocation(), this.o5u?.PlayTween(e, e, !1))
            }, this.tVu = () => {
                this.n5u || (this.n5u = !0, this.MusicItem.OnBeforeLinkComplete()
                    .then(() => {
                        var e = this.Config.CompleteMusic;
                        e && AudioSystem_1.AudioSystem.PostEvent(e), this.UiViewSequence.PlaySequence(
                                "Success"), this.MusicItemPlay?.OnLinkComplete()
                            .then(this.l4u)
                    }))
            }, this.eRu = () => {
                var e;
                this.mQc || (ModelManager_1.ModelManager.TuningStandModel.ResetGrid(), e = ModelManager_1
                    .ModelManager.TuningStandModel.GetGridList(), this.GridLayout.RefreshByData(e),
                    TimerSystem_1.TimerSystem.Delay(() => {
                        this.SetFocusOnStart()
                    }, 500))
            }, this.uxu = e => {
                e === IAction_1.ETuningStandBubbleTriggerType.Enter && this.fxu()
            }, this.gxu = e => {
                this.IsTuning && (this.GetButton(5)
                    ?.RootUIComp.SetUIActive(!e), this.GetButton(9)
                    ?.RootUIComp.SetUIActive(e), (e ? this.LightButtonRight : this.LightButtonLeft)
                    .PlayLevelSequenceByName("Start"))
            }, this.Cxu = e => {
                this.BubbleTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.BubbleTimer) && TimerSystem_1
                        .GameplayTimerSystem.Remove(this.BubbleTimer), this.BubbleTimer = void 0), e
                    .MainRoleTex && this.SetTextureByPath(e.MainRoleTex, this.GetTexture(8)), e.FloroTex && this
                    .SetTextureByPath(e.FloroTex, this.GetTexture(4)), e.MainRoleTalk ? (this.GetText(10)
                        ?.IsUIActiveSelf() || this.GetText(10)
                        ?.SetUIActive(!0), this.IsMainTalking = !0, LguiUtil_1.LguiUtil.SetLocalTextNew(this
                            .GetText(10), e.MainRoleTalk), this.dUu(this.MainSequencer)) : this.IsMainTalking &&
                    (this.IsMainTalking = !1, this.mUu(this.MainSequencer)), e.FloroTalk ? (this.GetText(6)
                        ?.IsUIActiveSelf() || this.GetText(6)
                        ?.SetUIActive(!0), this.IsFloroTalking = !0, LguiUtil_1.LguiUtil.SetLocalTextNew(this
                            .GetText(6), e.FloroTalk), this.dUu(this.FloroSequencer)) : this.IsFloroTalking && (
                        this.IsFloroTalking = !1, this.mUu(this.FloroSequencer));
                e = 1e3 * (1.5 < e.WaitTime ? e.WaitTime - .5 : e.WaitTime);
                this.BubbleTimer = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    this.fUu()
                }, e)
            }, this.gUu = () => {
                this.GetItem(14)
                    ?.SetUIActive(!0)
            }, this.a4u = () => {
                this.GetItem(14)
                    ?.SetUIActive(!1)
            }, this.h4u = () => {
                this.IsTuning && !ModelManager_1.ModelManager.TuningStandModel.TryStartBubbleFlow(IAction_1
                    .ETuningStandBubbleTriggerType.Enter) && this.fxu(), TimerSystem_1.TimerSystem.Next(
                () => {
                        this.SetFocusOnStart()
                    })
            }, this.l4u = () => {
                this.UiViewSequence.CloseSequenceName = "Close2", this.OnClearClose()
            }, this.Ucu = e => {
                if ("In" === e) {
                    this.MusicItem?.OnStartAnim();
                    for (const t of this.GridLayout.GetLayoutItemList()) t.PlayShowAnim()
                }
            }, this._4u = e => {
                for (const t of this.GridLayout.GetLayoutItemList()) t.OnLinkMiss(e)
            }, this.lqt = () => {
                Info_1.Info.IsInGamepad() && !this.mQc && TimerSystem_1.TimerSystem.Next(() => {
                    this.SetFocusOnStart()
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIButtonComponent],
            [10, UE.UIText],
            [11, UE.UIGridLayout],
            [12, UE.UIText],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIButtonComponent],
            [21, UE.UIItem],
            [22, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.eRu],
            [5, this.gUu],
            [9, this.gUu],
            [20, this.a4u]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.Config = e.Config, this.FinishCb = e.Cb, ModelManager_1.ModelManager.TuningStandModel
                .LoadData(this.Config), this.GridLayout = new GenericLayout_1.GenericLayout(this.GetGridLayout(
                    11), this.V2e), ModelManager_1.ModelManager.TuningStandModel.GetGridList()),
            t = (await this.GridLayout.RefreshByDataAsync(e), []);
        for (const i of this.GridLayout.GetLayoutItemList()) t.push(i.CreateGrid());
        e = this.Config.GuidancePath, e && (this.GuideItem = new UiPanelBase_1.UiPanelBase, t.push(this
                .GuideItem.CreateThenShowByResourceIdAsync(e, this.GetItem(14)))), e = this.Config
            .MusicScorePath;
        e && (this.MusicItem = new TuningStandBubbleNode_1.TuningStandLineItem(e), t.push(this.MusicItem
                    .CreateThenShowByActorAsync(this.GetItem(2)
                        .GetOwner())), this.MusicItemPlay = new TuningStandBubbleNode_1.TuningStandLineItem(e),
                t.push(this.MusicItemPlay.CreateThenShowByActorAsync(this.GetItem(16)
                    .GetOwner()))), this.r5u = new TuningStandNodeTween_1.TuningStandNodeTween(this.GetItem(21),
                "TuningTrail01"), t.push(this.r5u.InitCurveDamage()), this.o5u = new TuningStandNodeTween_1
            .TuningStandNodeTween(this.GetItem(22), "TuningTrail02"), t.push(this.o5u.InitCurveDamage()),
            await Promise.all(t)
    }
    OnStart() {
        var e;
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.CaptionItem
            .SetCloseCallBack(this.I5t), this.CaptionItem.SetHelpCallBack(this.fFo), this.IsTuning = this.Config
            .VisualType === IAction_1.ETuningStandVisualType.Tuning, this.GetItem(3)
            ?.SetUIActive(this.IsTuning), this.GetItem(7)
            ?.SetUIActive(this.IsTuning), this.IsTuning && (e = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath("IconRoleHeadMemes_FLL") ?? "", this.SetTextureByPath(e, this.GetTexture(4)),
                e = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ?
                "IconRoleHeadMemes_Nv" : "IconRoleHeadMemes_Nan", e = ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(e) ?? "", this.SetTextureByPath(e, this.GetTexture(8))), this
            .GetItem(19)
            ?.SetUIActive(!1), this.FloroSequencer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(
                3)), this.MainSequencer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(7)), this
            .LightButtonLeft = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetButton(5)
                .RootUIComp), this.LightButtonRight = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .GetButton(9)
                .RootUIComp), this.UiViewSequence.AddSequenceFinishEvent("Start", this.h4u)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TuningStandUpdate, this.Jbu), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.TuningStandSuccess, this.Zbu), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.TuningStandSuccessShowStart, this.eVu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TuningStandSuccessShowEnd, this.tVu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TuningStandTooLongTime, this.gxu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TuningStandBubbleUpdate, this.Cxu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TuningStandBubbleEnd, this.uxu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TuningStandOnLinkMiss, this._4u), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TuningStandUpdate, this.Jbu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandSuccess, this.Zbu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandSuccessShowStart, this.eVu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandSuccessShowEnd, this.tVu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandTooLongTime, this.gxu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandBubbleUpdate, this.Cxu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandBubbleEnd, this.uxu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.Ucu), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TuningStandOnLinkMiss, this._4u), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    OnBeforeHide() {
        this.LastHide || this.CloseMe()
    }
    OnBeforeDestroy() {
        this.TooLongHandle && (TimerSystem_1.GameplayTimerSystem.Has(this.TooLongHandle) && TimerSystem_1
                .GameplayTimerSystem.Remove(this.TooLongHandle), this.TooLongHandle = void 0), this.MusicItem =
            void 0, this.MusicItemPlay = void 0, this.GuideItem = void 0, ModelManager_1.ModelManager
            .TuningStandModel.UnloadData(), this.r5u?.Clear(), this.r5u = void 0, this.o5u?.Clear(), this.o5u =
            void 0
    }
    fxu() {
        this.tku()
    }
    tku() {
        this.eku++, this.eku > TuningStandDefine_1.TOOLONG_DELAY_MIN ? ModelManager_1.ModelManager
            .TuningStandModel.ProcessTooLong() : this.TooLongHandle = TimerSystem_1.GameplayTimerSystem.Delay(
            () => {
                    this.tku()
                }, TuningStandDefine_1.TOOLONG_DELAY)
    }
    dUu(e) {
        e && (e.IsPlayingSequence("Off") && e.StopSequenceByKey("Off"), e.IsPlayingSequence("On") ? e
            .ReplaySequenceByKey("On") : e.PlayLevelSequenceByName("On"))
    }
    mUu(e) {
        e && (e.IsPlayingSequence("On") && e.StopSequenceByKey("On"), e.IsPlayingSequence("Off") ? e
            .ReplaySequenceByKey("Off") : e.PlayLevelSequenceByName("Off"))
    }
    fUu() {
        this.BubbleTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.BubbleTimer) && TimerSystem_1
                .GameplayTimerSystem.Remove(this.BubbleTimer), this.BubbleTimer = void 0), this.IsMainTalking &&
            (this.IsMainTalking = !1, this.mUu(this.MainSequencer)), this.IsFloroTalking && (this
                .IsFloroTalking = !1, this.mUu(this.FloroSequencer))
    }
    GetFirstStartItem() {
        var e = this.GridLayout.GetLayoutItemList();
        let t = 0;
        for (const i of ModelManager_1.ModelManager.TuningStandModel.GetGridList())
            if (1 === i.GridMainType) {
                t = i.Index;
                break
            } return e[t].GetGrid()
    }
    SetFocusOnStart() {
        var e = this.GetFirstStartItem();
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e.GetRootItem(),
            !0)
    }
    OnClearClose() {
        this.FinishCb && (this.FinishCb(), this.FinishCb = void 0), this.CloseMe()
    }
}
exports.TuningStandView = TuningStandView;
//# sourceMappingURL=TuningStandView.js.map
