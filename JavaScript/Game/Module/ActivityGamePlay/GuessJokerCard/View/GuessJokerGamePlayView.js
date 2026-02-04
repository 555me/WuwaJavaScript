"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerGamePlayView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GuessJokerDialogLogic_1 = require("../Data/GuessJokerDialogLogic"),
    GuessJokerDefine_1 = require("../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../GuessJokerUtils"),
    GuessJokerCardItem_1 = require("./Item/GuessJokerCardItem"),
    GuessJokerCoinFlipItem_1 = require("./Item/GuessJokerCoinFlipItem"),
    GuessJokerHeadItem_1 = require("./Item/GuessJokerHeadItem"),
    GuessJokerPositionPanelBase_1 = require("./Item/GuessJokerPositionPanelBase"),
    GuessJokerSkillActivateItem_1 = require("./Item/GuessJokerSkillActivateItem"),
    GuessJokerSkillItem_1 = require("./Item/GuessJokerSkillItem"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation");
class GuessJokerGamePlayView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.UUf = 0, this.lqe = void 0, this.CLf = void 0, this.pLf = void 0, this.vLf = void 0, this.yLf = void 0, this.SLf = void 0, this.K$f = void 0, this.X$f = void 0, this.MLf = new Map, this.zuu = new Map, this.Axg = void 0, this.U9g = void 0, this.ILf = void 0, this.TLf = void 0, this.Wvg = 0, this.CDg = void 0, this.pDg = new Map, this.vDg = new Map, this.pOg = void 0, this.t5g = void 0, this.yDg = e => {
            var i = this.pDg.get(e);
            i && (i(), this.pDg.delete(e))
        }, this.Wpu = (e, i) => {
            "LevelChange" === e && "LevelChange" === i && this.UpdateRoundNumber()
        }, this.zFg = () => {
            this.X$f?.SetClickEnable(!1), this.ShowFlipCoinEffect(!1, () => {
                this.ShowInitialRoundTip(!0, () => {
                    ModelManager_1.ModelManager.GuessJokerGamePlayModel.ChangeState(4)
                })
            })
        }, this.RLf = e => {
            var i = e.Data,
                e = e.GetChoose(),
                i = i.Id,
                t = this.Axg?.Data?.Id ?? 0;
            this.TLf?.(i, t, e)
        }, this.dV1 = () => {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(459);
            e.IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () => {
                ModelManager_1.ModelManager.GuessJokerGamePlayModel.GuessJokerExitSaveReport(), ModelManager_1.ModelManager.GuessJokerGamePlayModel.ExitGame();
                let e = !1;
                var i = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
                    t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetGuessJokerGameData(i).FirstPass;
                (e = !ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsFinish && t ? !0 : e) && i === GuessJokerDefine_1.GUESS_JOKER_JINXI_LEVEL_ID && ModelManager_1.ModelManager.GuessJokerGamePlayModel?.HideAllGuessJokerNpc()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        }, this.LLf = () => {
            var e = [];
            for (const i of ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerPlayCardIdList()) e.push(...i.CardIdList);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "玩家出牌：" + e.join(",")), this.ILf?.(e)
        }, this.ULf = () => {
            this.HRr(!0)
        }, this.xLf = () => {
            this.HRr(!1)
        }, this.vOg = e => {
            e = 1 !== e;
            this.GetItem(37).SetUIActive(e), this.GetItem(40).SetUIActive(e), this.GetItem(41).SetUIActive(e), this.GetButton(42).RootUIComp.SetUIActive(e), this.GetButton(43).RootUIComp.SetUIActive(e)
        }, this.QJu = () => {
            this.CLf?.ShowLockSkillTips(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [8, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [9, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UISliderComponent],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UISprite],
            [32, UE.UIButtonComponent],
            [33, UE.UIItem],
            [34, UE.UIText],
            [35, UE.UIExtendToggle],
            [36, UE.UIText],
            [37, UE.UIItem],
            [38, UE.UIItem],
            [39, UE.UIText],
            [40, UE.UIItem],
            [41, UE.UIItem],
            [42, UE.UIButtonComponent],
            [43, UE.UIButtonComponent],
            [44, UE.UIButtonComponent],
            [45, UE.UIText],
            [46, UE.UIText],
            [47, UE.UISprite]
        ], this.BtnBindInfo = [
            [8, this.LLf],
            [35, this.vOg],
            [44, this.QJu]
        ]
    }
    async OnBeforeStartAsync() {
        this.UUf = this.OpenParam;
        var e = [],
            i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.lqe.CreateThenShowByActorAsync(i.GetOwner())), this.lqe.SetCloseCallBack(this.dV1), this.CLf = new GuessJokerHeadItem_1.GuessJokerHeadItem, e.push(this.CLf.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), this.pLf = new GuessJokerHeadItem_1.GuessJokerHeadItem, e.push(this.pLf.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.yLf = new GuessJokerSkillItem_1.GuessJokerSkillItem, this.yLf?.BindClickCallback(this.ULf), e.push(this.yLf.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())), this.SLf = new GuessJokerSkillItem_1.GuessJokerSkillItem, this.SLf?.BindClickCallback(this.xLf), e.push(this.SLf.CreateThenShowByActorAsync(this.GetItem(13).GetOwner())), this.K$f = new GuessJokerSkillActivateItem_1.GuessJokerSkillActivateItem, e.push(this.K$f.CreateByActorAsync(this.GetItem(17).GetOwner())), this.X$f = new GuessJokerCoinFlipItem_1.GuessJokerCoinFlipItem, this.X$f.SetClickCallback(this.zFg), this.X$f.SetClickEnable(!1), e.push(this.X$f.CreateByActorAsync(this.GetItem(18).GetOwner())), await Promise.all(e), await this.BLf(), await this.kLf(), this.CDg = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.CDg.BindSequenceCloseEvent(this.yDg), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu), this.pOg = new GuessJokerDialogLogic_1.GuessJokerDialogLogic, this.pOg.InitData({
            GetDialogText: e => {
                if (1 === e) return this.GetText(34)
            },
            OnDialogStart: (e, i, t) => {
                0 === e && this.SetDialogText(e, i), this.ShowDialog(e, !0, t)
            },
            OnDialogEnd: (e, i) => {
                this.ShowDialog(e, !1, i)
            },
            OnCancelDialogStartAnim: e => {
                1 === e && (this.pDg.delete("DialogTipShow"), this.pDg.delete("DialogTipHide"))
            }
        })
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), this.qLf(), this.OLf(), this.POg(), this.Opa()
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.SetActiveDialogLogic(this.pOg)
    }
    OnBeforeHide() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.SetActiveDialogLogic(void 0), this.pOg?.Clear(), this.ResumeTimeDilation()
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("GuessJokerGamePlayView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("GuessJokerGamePlayView")
    }
    PushCameraHandle(e, i, t) {
        var s = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByEntityId(this.UUf);
        void 0 !== s && (s = s.GamePlayCameraId, s = GuessJokerUtils_1.GuessJokerUtils.GetCameraNameByCameraId(s)) && UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(s, i, t)
    }
    PopCameraHandle(e, i, t, s) {
        var r = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByEntityId(this.UUf);
        void 0 !== r && (r = r.GamePlayCameraId, r = GuessJokerUtils_1.GuessJokerUtils.GetCameraNameByCameraId(r)) && UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(r, i, t, s)
    }
    qLf() {
        this.CLf.SetRoleData(ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleData(1)), this.pLf.SetRoleData(ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleData(0))
    }
    OLf() {
        var e, i = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleId(),
            i = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(i);
        void 0 !== i && ((e = i.UseSkillText) && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "", this.yLf?.SetText(e)), e = i.GiveUpSkillText) && (i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "", this.SLf?.SetText(i))
    }
    async BLf() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetAllCardDataList(),
            i = [];
        for (const o of e) i.push(this.Y5i(o));
        await Promise.all(i);
        var t = [],
            s = [];
        for (const h of e) {
            var r = this.zuu.get(h.Id),
                a = h.GetBelongPlayerType();
            1 === a ? t.push(r) : 0 === a && s.push(r), r.SetClickEnable(!1), r.CardFlip(0 === a, !1)
        }
    }
    async kLf() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetBlankCardData();
        this.vLf = new GuessJokerCardItem_1.GuessJokerCardItem(e), await this.vLf.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.vLf.CardFlip(!0, !1)
    }
    POg() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber;
        this.GetText(3).SetText("" + (0 === e ? 1 : e)), this.vLf.RefreshCardItem();
        for (const i of this.zuu.values()) i.Data.IsBlank() && i.RefreshCardItem()
    }
    Opa() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerNameByType(1);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(39), "GuessJoker_AiSelectText", e)
    }
    HidePlayerButtons() {
        this.PlayGamePlayViewSequence("BtnHide", () => {
            this.GetItem(29).SetUIActive(!1)
        })
    }
    async Y5i(e) {
        var i = new GuessJokerCardItem_1.GuessJokerCardItem(e);
        return await i.CreateByResourceIdAsync("UiItem_GhostCardItem", this.RootItem), i.SetUiParent(this.GetItem(9)), i.BindClickCallback(this.RLf), this.zuu.set(e.Id, i), i
    }
    OnBeforeDestroy() {
        for (const e of this.zuu.values()) e.Destroy();
        this.zuu.clear()
    }
    GetCardItemById(e) {
        return this.zuu.get(e)
    }
    SwapCardItemMap(e, i) {
        var t = this.zuu.get(e),
            s = this.zuu.get(i);
        t && s && (this.zuu.set(e, s), this.zuu.set(i, t))
    }
    SDg(e) {
        let i = this.vDg.get(e);
        if (!i) {
            var t = this.GetItem(e);
            if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "Item not found: " + e));
            i = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.vDg.set(e, i)
        }
        return i
    }
    SetPlayerPlayCardInteractiveCallback(i) {
        this.ILf = e => {
            this.HidePlayerButtons(), i?.(e)
        }
    }
    SetPlayerCardClickCallback(e) {
        this.TLf = e
    }
    SetFlipCoinClickEnable() {
        this.X$f?.SetClickEnable(!0)
    }
    SetPlayerSkillRequestCallback(e) {
        this.t5g = e
    }
    UpdateRoundNumber() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber;
        this.GetText(3).SetText("" + (0 === e ? 1 : e))
    }
    PlayGamePlayViewSequence(e, i) {
        this.CDg?.PlaySequencePurely(e), i && this.pDg.set(e, i)
    }
    SetSkillProgress(e, i) {
        let t = void 0;
        (t = 1 === e ? ((e = this.GetSprite(31)).SetFillAmount(1 - i), e) : (this.GetSlider(14).SetValue(1 - i), this.GetSprite(47))) && (e = 1 - i > GuessJokerDefine_1.GUESS_JOKER_SKILL_PROGRESS_THRESHOLD, this.U9g !== e) && (i = e ? UE.Color.FromHex("#98edf2") : UE.Color.FromHex("#ec435f"), t.SetColor(i), this.U9g = e)
    }
    ShowAiSkillProgress(e) {
        this.EDg(e, 30)
    }
    ShowDialog(e, i, t) {
        1 === e ? i ? (this.GetItem(33).SetUIActive(!0), this.PlayGamePlayViewSequence("DialogTipShow", t)) : this.PlayGamePlayViewSequence("DialogTipHide", () => {
            this.GetItem(33).SetUIActive(!1), t?.()
        }) : (e = this.pLf) && e.SetDialogueItemActive(i, t)
    }
    SetDialogText(e, i) {
        1 === e ? this.GetText(34).ShowTextNew(i) : (e = this.pLf) && e.SetDialogueText(i)
    }
    ShowPlayerButtons(e) {
        this.GetButton(7).RootUIComp.SetUIActive(!1), this.GetButton(10).RootUIComp.SetUIActive(!1), this.GetText(36).ShowTextNew("GuessJoker_PlayCardConfirmText"), this.GetItem(29).SetUIActive(!0), this.PlayGamePlayViewSequence("BtnShow"), 0 < e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "GuessJokerHasPair")
    }
    ShowSkillInteractivePanel(e) {
        var i = e ? "SkillShow" : "SkillHide";
        e ? (this.GetItem(11).SetUIActive(!0), this.PlayGamePlayViewSequence(i)) : this.PlayGamePlayViewSequence(i, () => {
            this.GetItem(11).SetUIActive(!1), this.t5g = void 0
        })
    }
    UpdateCurrentPlayer(e) {
        this.CLf.SetSelfRound(1 === e), this.pLf.SetSelfRound(0 === e)
    }
    SetCurrentSkillInfo(e, i) {
        this.Wvg = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "GuessJoker_SkillChargesText", this.Wvg)
    }
    ShowCards(e, i) {
        for (const s of e) {
            var t = this.GetCardItemById(s);
            t && t.CardFlip(i, !0)
        }
    }
    BlankCardAnimPlay() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetBlankCardData();
        if (e && e.GetChange()) {
            this.vLf.RefreshCardChangeTexture(), this.vLf.PlayCardSequence("Change");
            for (const i of this.zuu.values()) i.Data.IsBlank() && (i.RefreshCardChangeTexture(), i.PlayCardSequence("Change"))
        }
    }
    RemoveCardFromMiddleArea(e) {
        const i = this.GetPositionPanel(7);
        for (const t of i.GetCardIdList()) this.zuu.delete(t);
        i.ShowCardPairNotice(() => {
            i.RemoveCards(e)
        })
    }
    SetBlankCardDisable() {
        this.vLf.SetBlankCardDisable()
    }
    DealCards(e) {
        var i = [],
            t = [];
        for (const l of ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetAllCardDataList()) {
            var s = this.zuu.get(l.Id),
                r = l.GetBelongPlayerType();
            1 === r ? i.push(s) : 0 === r && t.push(s)
        }
        var a = this.GetPositionPanel(0),
            o = this.GetPositionPanel(1);
        let h = 0;
        var n = () => {
            2 === ++h && e()
        };
        AudioSystem_1.AudioSystem.PostEvent("play_ui_springfestival_ghostcard_card_deal"), a.DealCards(i, n), o.DealCards(t, n)
    }
    SetPositionPanelCardsDark(e, i, t = []) {
        this.GetPositionPanel(e).SetCardsDarkExcept(i, t)
    }
    MDg(i, t) {
        const s = this.SDg(i);
        s ? (s.BindSequenceCloseEvent(e => {
            "Start" === e ? s.PlayLevelSequenceByName("Close") : "Close" === e && (this.GetItem(i).SetUIActive(!1), t?.())
        }, !0), this.GetItem(i).SetUIActive(!0), s.PlayLevelSequenceByName("Start")) : t?.()
    }
    EDg(e, i, t) {
        var s = this.SDg(i);
        s ? (s.BindSequenceCloseEvent(e => {
            "Close" === e && this.GetItem(i).SetUIActive(!1), t?.()
        }, !0), e ? (this.GetItem(i).SetUIActive(!0), s.PlayLevelSequenceByName("Start")) : s.PlayLevelSequenceByName("Close")) : t?.()
    }
    PlaySkillEffect(e, i) {
        this.K$f?.Refresh(e), this.MDg(17, i)
    }
    ShowFlipCoinEffect(e, i) {
        e ? (this.X$f?.Refresh(), this.EDg(!0, 18, i)) : this.EDg(!1, 18, i)
    }
    UpdateHp(e, i) {
        e = 1 === e ? this.CLf : this.pLf;
        e ? e.UpdateHp(i) : i()
    }
    UpdateSkill(e) {
        e = 1 === e ? this.CLf : this.pLf;
        e && e.SetSkillUnlock(!0)
    }
    HRr(e) {
        this.t5g?.(e)
    }
    SetCardChoose(e, i) {
        e = this.GetCardItemById(e);
        e && (i ? (this.Axg && this.Axg !== e && this.Axg.SetChoose(!1, !0), this.Axg = e) : this.Axg === e && (this.Axg = void 0), e.SetChoose(i, !0))
    }
    ClearChooseCard() {
        this.Axg && (this.Axg.SetChoose(!1, !1), this.Axg = void 0)
    }
    SetCardsSelect(e, i) {
        e = this.GetCardItemById(e);
        e && e.SetSelectCardItem(i)
    }
    UpdateCardItemsHierarchyIndex() {
        var i = Array.from(this.zuu.values());
        i.sort((e, i) => e.GetGlobalIndex() - i.GetGlobalIndex());
        for (let e = 0; e < i.length; e++) i[e].SetHierarchyIndex(e)
    }
    ClearAllCardsChecking() {
        for (const e of this.zuu.values()) e.ClearCheckingSign()
    }
    ShowPlayerRoundStartTip(e, i) {
        this.MDg(1 === e ? 21 : 22, i)
    }
    ShowPlayerDrawCardTip(e, i) {
        this.EDg(e, 25, i)
    }
    ShowInitialRoundTip(e, i) {
        this.EDg(e, 26, i)
    }
    ShowDrawSpecialTip(e, i, t, s) {
        var r = i ? 24 : 23,
            a = i ? 46 : 45,
            i = i ? "GuessJoker_DrawBlankCardTipText" : "GuessJoker_DrawJokerTipText",
            t = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerNameByType(t);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(a), i, t), this.EDg(e, r, s)
    }
    ShowWinLoseReasonTip(e, i, t, s) {
        var r = t ? 46 : 45,
            e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerNameByType(e),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(r), i, e), this.GetText(r).ShowTextNew(i), t ? 24 : 23);
        this.MDg(e, s)
    }
    ShowOfficialRoundStartTip(e) {
        this.MDg(27, e)
    }
    ShowAiSelectCardTip(e, i) {
        this.EDg(e, 38, i)
    }
    GetPositionPanel(e) {
        let i = this.MLf.get(e);
        return i || (i = new GuessJokerPositionPanelBase_1.GuessJokerPositionPanelBase(e, this), this.MLf.set(e, i)), i
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("CardById" === e[0]) return e = Number(e[1]), (e = this.GetCardItemById(e)?.GetRootItem()) ? [e, e] : void 0
    }
}
exports.GuessJokerGamePlayView = GuessJokerGamePlayView;
//# sourceMappingURL=GuessJokerGamePlayView.js.map