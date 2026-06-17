"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PhantomArenaOwnArea_1 = require("../Area/PhantomArenaOwnArea"),
    OpponentArea_1 = require("../Opponent/OpponentArea"),
    PhantomArenaDefine_1 = require("../PhantomArenaDefine"),
    PhantomArenaChooseCardPanel_1 = require("./Choose/PhantomArenaChooseCardPanel"),
    PhantomArenaDiscardCardPanel_1 = require("./Discard/PhantomArenaDiscardCardPanel"),
    PhantomArenaBattleDetailsTips_1 = require("./Panel/PhantomArenaBattleDetailsTips"),
    PhantomArenaBattleSkillTips_1 = require("./Panel/PhantomArenaBattleSkillTips"),
    PhantomArenaBattleTips_1 = require("./Panel/PhantomArenaBattleTips"),
    PhantomArenaCardRecycle_1 = require("./Panel/PhantomArenaCardRecycle"),
    PhantomArenaSkillTriggerMask_1 = require("./Panel/PhantomArenaSkillTriggerMask"),
    PhantomArenaBattleProxy_1 = require("./PhantomArenaBattleProxy");
class PhantomArenaBattleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MSr = void 0, this.DesktopBg = void 0, this.FirstShowDirty = !0, this
            .DissolveTween = void 0, this.xuf = e => {
                this.Buf(e)
            }
    }
    OnRegisterComponent() {
        this.MSr = new PhantomArenaBattleProxy_1.PhantomArenaBattleProxy, this.MSr.RegisterView(this), this
            .OpenParam = this.MSr, this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UILayoutBase],
                [3, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UIButtonComponent],
                [6, UE.UIItem],
                [7, UE.UIButtonComponent],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UIItem],
                [11, UE.UIItem],
                [12, UE.UIText],
                [13, UE.UIText],
                [14, UE.UIItem],
                [15, UE.UIItem],
                [16, UE.UIText],
                [17, UE.UIItem],
                [18, UE.UIItem],
                [19, UE.UIText],
                [20, UE.UIItem],
                [21, UE.UIItem],
                [22, UE.UIItem],
                [23, UE.UIItem],
                [24, UE.UISprite],
                [25, UE.UISprite],
                [26, UE.UIItem],
                [27, UE.UITexture],
                [28, UE.UIItem],
                [29, UE.UINiagara],
                [30, UE.UINiagara],
                [31, UE.UINiagara],
                [32, UE.UINiagara],
                [33, UE.UIItem]
            ], this.BtnBindInfo = [
                [5, this.MSr.HideLayoutClick],
                [7, this.MSr.TimeEndClick]
            ]
    }
    async KNm() {
        var e;
        ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb || (e = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath("SP_DesktopCardAll"), await Promise.all([this.SetSpriteAsync(
                e, this.GetSprite(24), !0), this.SetSpriteAsync(e, this.GetSprite(25), !0)]))
    }
    async Sqm() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "OldPnlDesktopBg" :
            "NewPnlDesktopBg",
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.DesktopBg = await this.LoadPrefabAsync(e, this.GetItem(26))
    }
    zDn() {
        this.MSr.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(15)), this.MSr.CaptionItem
            .SetCloseCallBack(this.MSr.CloseClick), this.MSr.CaptionItem.SetHelpCallBack(this.MSr.HelpClick)
    }
    async $i1() {
        this.MSr.OwnArea = new PhantomArenaOwnArea_1.PhantomArenaOwnArea, this.MSr.OwnArea.RegisterViewProxy(
            this.MSr), await this.MSr.OwnArea.InitArea(this.GetItem(0), this.GetItem(1), this.GetItem(10),
            this.GetItem(22))
    }
    async Wi1() {
        this.MSr.OpponentArea = new OpponentArea_1.OpponentArea, this.MSr.OpponentArea.RegisterViewProxy(this
            .MSr), await this.MSr.OpponentArea.InitArea(this.GetLayoutBase(2), this.GetItem(3), this
            .GetItem(11), this.GetItem(23))
    }
    async lU1() {
        this.MSr.CardRecycle = new PhantomArenaCardRecycle_1.PhantomArenaCardRecycle, this.MSr.CardRecycle
            .RegisterViewProxy(this.MSr), await this.MSr.CardRecycle.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner())
    }
    async rU1() {
        this.MSr.TipsItem = new PhantomArenaBattleTips_1.PhantomArenaBattleTips;
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "UiItem_CardTips" :
            "UiItem_CardTipsNew";
        await this.MSr.TipsItem.CreateByResourceIdAsync(e, this.GetItem(14))
    }
    async Xeu() {
        this.MSr.DetailsTipsItem = new PhantomArenaBattleDetailsTips_1.PhantomArenaBattleDetailsTips, this.MSr
            .DetailsTipsItem.SetMaskAttach(this.GetItem(21)), await this.MSr.DetailsTipsItem
            .CreateByResourceIdAsync("PnlCardTips", this.GetItem(33))
    }
    async wtu() {
        this.MSr.SkillTipsItem = new PhantomArenaBattleSkillTips_1.PhantomArenaBattleSkillTips, await this.MSr
            .SkillTipsItem.CreateByResourceIdAsync("PnlSkillTips", this.GetItem(14))
    }
    async yG1() {
        this.MSr.DiscardPanel = new PhantomArenaDiscardCardPanel_1.PhantomArenaDiscardCardPanel, this.MSr
            .DiscardPanel.RegisterViewProxy(this.MSr);
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "UiView_CardBusted" :
            "UiView_CardBustedNew";
        await this.MSr.DiscardPanel.CreateByResourceIdAsync(e, this.GetItem(9))
    }
    async J31() {
        this.MSr.ChooseCardPanel = new PhantomArenaChooseCardPanel_1.PhantomArenaChooseCardPanel, this.MSr
            .ChooseCardPanel.RegisterViewProxy(this.MSr);
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "UiView_CardChoose" :
            "UiView_CardChooseNew";
        await this.MSr.ChooseCardPanel.CreateByResourceIdAsync(e, this.GetItem(9))
    }
    async K81() {
        this.MSr.SkillTriggerMask = new PhantomArenaSkillTriggerMask_1.PhantomArenaSkillTriggerMask, this.MSr
            .SkillTriggerMask.RegisterViewProxy(this.MSr), await this.MSr.SkillTriggerMask
            .CreateByResourceIdAsync("UiItem_SkillRelease", this.GetItem(6))
    }
    async OnBeforeStartAsync() {
        this.zDn(), await Promise.all([this.Sqm(), this.KNm(), this.$i1(), this.Wi1(), this.lU1(), this.rU1(),
            this.Xeu(), this.wtu(), this.yG1(), this.J31(), this.K81()
        ]), this.MSr.ProcessManager.InitStateMap()
    }
    OnStart() {
        this.DissolveTween = new LguiFloatTween_1.LguiFloatTween, this.DissolveTween.SetCurrentEase(12), this
            .DissolveTween.BindUpdateTween(this.xuf), this.kuf(!1), this.quf(!1), this.Pgf(!1), this.MSr
            .BanButtonClickModule.RegisterButton(this.GetButton(7)), this.MSr.BanButtonClickModule
            .RegisterButton(this.MSr.CaptionItem.GetCloseBtn()), this.MSr.BanButtonClickModule.RegisterButton(
                this.MSr.CaptionItem.GetHelpBtn())
    }
    OnBeforeShow() {
        this.FirstShowDirty ? this.FirstShowDirty = !1 : this.MSr.Show(!1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OwnBattleStatusChange, this.MSr
                .OnOwnBattleStatusChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OpponentBattleStatusChange, this.MSr.OnOpponentBattleStatusChange), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OwnCardLibraryChange, this.MSr.OnOwnCardLibraryChange), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OpponentHandCardChange, this.MSr
            .OnOpponentHandCardChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OpponentCardLibraryChange, this.MSr.OnOpponentCardLibraryChange), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OwnHandCardAdd, this.MSr.OnOwnHandCardAdd), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.PhantomArenaTriggerSkillEffect, this.MSr.OnTriggerSkillEffect),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyCardTaskData, this.MSr
                .OnNotifyCardTaskData), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OwnHandCardRemove, this.MSr.OnOwnHandCardRemove), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.PhantomArenaCardAttrRefresh, this.MSr.OnCardAttrRefresh), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.PhantomArenaCardFactorsRefresh, this.MSr.OnCardFactorsRefresh),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyBattleCardChange, this.MSr
                .OnNotifyBattleCardChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OwnBattleAttrChange, this.MSr.OnOwnBattleAttrChange), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OpponentBattleAttrChange, this.MSr.OnOpponentBattleAttrChange),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshRound, this.MSr.OnRefreshRound),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshBattleCardNum, this.MSr
                .OnRefreshBattleCardNum), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .InputControllerMainTypeChange, this.MSr.OnInputControllerMainTypeChange), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshHandCardState, this.MSr.OnRefreshHandCardState),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhantomBattleBoardSettleNotify, this.MSr
                .OnPhantomBattleBoardSettleNotify), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OpponentSealFieldChange, this.MSr.OnOpponentSealFieldChange), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OwnSealRecycleChange, this.MSr.OnOwnSealRecycleChange)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OwnBattleStatusChange, this.MSr
                .OnOwnBattleStatusChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OpponentBattleStatusChange, this.MSr.OnOpponentBattleStatusChange), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OwnCardLibraryChange, this.MSr.OnOwnCardLibraryChange),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpponentHandCardChange, this.MSr
                .OnOpponentHandCardChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OpponentCardLibraryChange, this.MSr.OnOpponentCardLibraryChange), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OwnHandCardAdd, this.MSr.OnOwnHandCardAdd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.PhantomArenaTriggerSkillEffect, this.MSr
                .OnTriggerSkillEffect), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .NotifyCardTaskData, this.MSr.OnNotifyCardTaskData), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OwnHandCardRemove, this.MSr.OnOwnHandCardRemove), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.PhantomArenaCardAttrRefresh, this.MSr
                .OnCardAttrRefresh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .PhantomArenaCardFactorsRefresh, this.MSr.OnCardFactorsRefresh), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.NotifyBattleCardChange, this.MSr.OnNotifyBattleCardChange),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OwnBattleAttrChange, this.MSr
                .OnOwnBattleAttrChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OpponentBattleAttrChange, this.MSr.OnOpponentBattleAttrChange), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.RefreshRound, this.MSr.OnRefreshRound), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.RefreshBattleCardNum, this.MSr.OnRefreshBattleCardNum),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.MSr
                .OnInputControllerMainTypeChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .RefreshHandCardState, this.MSr.OnRefreshHandCardState), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.PhantomBattleBoardSettleNotify, this.MSr
                .OnPhantomBattleBoardSettleNotify), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OpponentSealFieldChange, this.MSr.OnOpponentSealFieldChange), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OwnSealRecycleChange, this.MSr.OnOwnSealRecycleChange)
    }
    OnBeforeDestroy() {
        this.MSr.Destroy(), this.DissolveTween.Destroy()
    }
    GetDragRootItem() {
        return this.GetItem(4)
    }
    GetOwnCardLibraryItem() {
        return this.GetItem(17)
    }
    GetOpponentCardLibraryItem() {
        return this.GetItem(18)
    }
    GetSkillTriggerAttachItem() {
        return this.GetItem(6)
    }
    SetCaptionItemActive(e) {
        this.GetItem(15)
            .SetUIActive(e)
    }
    SetRoundEffectActive(e) {
        this.GetItem(20)
            .SetUIActive(e)
    }
    RefreshOwnCardLibraryNum() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.CardLibraryNum;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "PhantomBattle_1022", e)
    }
    RefreshOpponentCardLibraryNum() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.CardLibraryNum;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), "PhantomBattle_1022", e)
    }
    SetTimeEndBtnInteractive(e) {
        var t = this.GetButton(7);
        e ? this.MSr.BanButtonClickModule.ResumeButton(t, "TimeEndBtn.SetTimeEndBtnInteractive") : this.MSr
            .BanButtonClickModule.BanButton(t, "TimeEndBtn.SetTimeEndBtnInteractive")
    }
    RefreshRoundNum() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.ChallengeId,
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeConfig(e),
            t = ModelManager_1.ModelManager.PhantomArenaBattleModel.Round,
            e = e.MaxRoundNum;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "PhantomBattle_1082", t, e)
    }
    RefreshLimitText() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.MonsterCardLength;
        this.GetText(19)
            .SetText(e.toString() + "/" + PhantomArenaDefine_1.LIMIT_BATTLE_CARD_NUM)
    }
    async PlayShowFieldEffect() {
        await Promise.all([this.nSt(), this.Guf()]);
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.FieldData;
        AudioSystem_1.AudioSystem.PostEvent(e.FieldAudio), this.quf(!0), await this.UiViewSequence
            ?.PlaySequenceAsync("FieldRelease", new CustomPromise_1.CustomPromise), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnPhantomArenaPlayFieldEffect)
    }
    LockNpcField() {
        this.DissolveTween.PlayTween(PhantomArenaDefine_1.NPC_DISSOLVE_VALUE, 0, PhantomArenaDefine_1
            .NPC_DISSOLVE_TWEEN_TIME)
    }
    UnlockNpcField() {
        this.Fuf(), this.kuf(!0), this.UiViewSequence?.PlaySequencePurely("FieldReleaseNpc"), this.DissolveTween
            .PlayTween(0, PhantomArenaDefine_1.NPC_DISSOLVE_VALUE, PhantomArenaDefine_1.NPC_DISSOLVE_TWEEN_TIME)
    }
    kuf(e) {
        this.GetUiNiagara(30)
            .SetUIActive(e)
    }
    Pgf(e) {
        this.GetUiNiagara(31)
            .SetUIActive(e)
    }
    quf(e) {
        this.GetUiNiagara(29)
            .SetUIActive(e)
    }
    Fuf() {
        var e, t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.FieldData,
            i = this.GetUiNiagara(30);
        StringUtils_1.StringUtils.IsBlank(t.BaseColor) || (e = new UE.LinearColor(UE.Color.FromHex(t
            .BaseColor)), i.SetNiagaraVarLinearColor("Base_Color", e)), StringUtils_1.StringUtils.IsBlank(t
            .BackGroundColor) || (e = new UE.LinearColor(UE.Color.FromHex(t.BackGroundColor)), i
            .SetNiagaraVarLinearColor("Background_Color", e))
    }
    async nSt() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.FieldData;
        e.FieldActivateMaterial && await this.SetTextureCustomMaterialAsync(e.FieldActivateMaterial, this
            .GetTexture(27)), e.FieldBg && await this.SetTextureAsync(e.FieldBg, this.GetTexture(27))
    }
    async Guf() {
        var e, t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.FieldData,
            i = this.GetUiNiagara(29),
            i = (StringUtils_1.StringUtils.IsBlank(t.BaseColor) || (e = new UE.LinearColor(UE.Color.FromHex(t
                    .BaseColor)), i.SetNiagaraVarLinearColor("Base_Color", e)), StringUtils_1.StringUtils
                .IsBlank(t.BackGroundColor) || (e = new UE.LinearColor(UE.Color.FromHex(t.BackGroundColor)), i
                    .SetNiagaraVarLinearColor("Background_Color", e)), this.GetUiNiagara(32));
        await this.SetNiagaraSystemByPathAsync(t.FieldElementNiagara, i)
    }
    OnGetBlurRootItem() {
        return this.MSr.IsMainInVisible ? this.RootItem : 1 === this.MSr.InPanelInteractType ? this.MSr
            .ChooseCardPanel.GetRootItem() : 2 === this.MSr.InPanelInteractType ? this.MSr.DiscardPanel
            .GetRootItem() : this.RootItem
    }
    Buf(e) {
        this.GetUiNiagara(30)
            .SetNiagaraVarFloat("Dissolve", e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t, i;
        if (e && !(e.length <= 0)) return "CardEffect" === (t = e[0]) || "CardAttr" === t || "DetailCard" ===
            t || "CardFullInfo" === t ? this.MSr.TipsItem?.GetGuideUiItemAndUiItemForShowEx(e) :
            "BattleCard" === t || "BattleCardById" === t || "BattleCardSkillById" === t ? ("Own" === e[1] ?
                this.MSr.OwnArea : this.MSr.OpponentArea)
            ?.FunctionalArea?.GetGuideUiItemAndUiItemForShowEx(e) : "HandCard" === t ? this.MSr.OwnArea
            ?.HandArea?.GetGuideUiItemAndUiItemForShowEx(e) : "HandArea" === t ? ((i = this.MSr.OwnArea
                ?.HandArea?.GetGuideUiItemAndUiItemForShowEx(e)) && 1 < i.length && (i[1] = this
                .GetGuideUiItem("8")), i) : "Task" === t ? this.MSr.OwnArea?.RolePanel
            ?.GetGuideUiItemAndUiItemForShowEx(e) : "BattleCardDiscardById" === t ? this.MSr.DiscardPanel
            ?.GetGuideUiItemAndUiItemForShowEx(e) : "BattleCardChooseById" === t ? this.MSr.ChooseCardPanel
            ?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
}
exports.PhantomArenaBattleView = PhantomArenaBattleView;
//# sourceMappingURL=PhantomArenaBattleView.js.map
