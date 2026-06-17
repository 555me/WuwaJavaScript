"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaAreaMonsterProxy = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PhantomArenaLogicFactory_1 = require("../../Card/Logic/PhantomArenaLogicFactory"),
    PhantomArenaCard_1 = require("../../Card/PhantomArenaCard"),
    PhantomArenaAssetManager_1 = require("../../PhantomArenaAssetManager"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaAreaProxyBase_1 = require("./PhantomArenaAreaProxyBase");
class PhantomArenaAreaMonsterProxy extends PhantomArenaAreaProxyBase_1.PhantomArenaAreaProxyBase {
    constructor() {
        super(...arguments), this.AreaItem = void 0, this.AreaType = 0, this.x31 = void 0, this.WD_ = !1, this
            .dXu = !1, this.IsInSkillInteract = !1
    }
    CheckEvolveGuideCondition(t, e) {
        return e !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX || (e = ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OwnData.GetHandIndexByCardId(t), this.ParentArea.ParentArea.ViewProxy
            .GuideManager.CheckCanExecuteAndShowFailTips("BvbEvolution", e, this.Index))
    }
    CheckSettingGuideCondition(t, e) {
        return e !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX || (e = ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OwnData.GetHandIndexByCardId(t), this.ParentArea.ParentArea.ViewProxy
            .GuideManager.CheckCanExecuteAndShowFailTips("BvbDeploy", e, this.Index))
    }
    CheckGuideCondition(t) {
        return void 0 !== this.Card && void 0 !== t && this.Card !== t ? this.CheckEvolveGuideCondition(t.Data
            .CardId, t.Data.Index) : this.CheckSettingGuideCondition(t.Data.CardId, t.Data.Index)
    }
    CheckSettingCardCondition(t) {
        var [t, e] = t.CardLogic.CheckMonsterSettingCondition(this.Card);
        return this.SettingFailReason = e, t
    }
    async OnHandleAreaByEvolve(t) {
        if (this.SetCardResetPosition(t), !await ControllerHolder_1.ControllerHolder
            .PhantomArenaBattleController.RequestPhantomBattleEvolve(t.Data.CardId, this.Index)) return !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行因子继承", ["被继承卡牌", this.Card?.Data.CardId],
            ["继承卡牌", t?.Data.CardId]);
        var e = this.Card;
        return await this.SetCard(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshHandCardState), e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                "LastCard Destroy Start"), await e.DestroyAsync(), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "PhantomArena", 10, "LastCard Destroy End"), this.AreaItem.SetEvolveActive(!0), this.ParentArea
            .ParentArea.ViewProxy.GuideManager.FinishCurrentGuide(), !0
    }
    async OnHandleAreaBySetCard(t) {
        return this.SetCardResetPosition(t), !!await ControllerHolder_1.ControllerHolder
            .PhantomArenaBattleController.RequestPhantomBattleEnterSlot(t.Data.CardId, this.Index) && (
                await this.SetCard(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshHandCardState), this.ParentArea.ParentArea.ViewProxy.GuideManager
                .FinishCurrentGuide(), !0)
    }
    async OnHandleCardSetting(t) {
        return void 0 !== this.Card && void 0 !== t && this.Card !== t ? this.OnHandleAreaByEvolve(t) : this
            .OnHandleAreaBySetCard(t)
    }
    GetCardRootItem() {
        return this.AreaItem.GetCardRootItem()
    }
    async SetCard(t) {
        var e = t?.Data.ConfigId,
            r = this.Card?.Data.ConfigId;
        e !== r && (r && this.Card?.Data.IsNormal && PhantomArenaAssetManager_1.PhantomArenaAssetManager
                .RemovePhantomArenaAssetByCardConfigId(r), e) && t?.Data.IsNormal && PhantomArenaAssetManager_1
            .PhantomArenaAssetManager.PreloadPhantomArenaAssetByCardConfigId(e), await super.SetCard(t)
    }
    async CopyCard(t) {
        var e = new PhantomArenaCard_1.PhantomArenaCard;
        e.RegisterCardLogic(PhantomArenaLogicFactory_1.PhantomArenaLogicFactory.CreateLogic(e, t.GetCardType(),
            this.ParentArea.ParentArea.ViewProxy)), await e.InitializePhantomArenaCard(t, this.AreaItem
            .GetRootItem()), await this.SetCard(e), await e.ShowCopyEffect()
    }
    PointerClickCard(t, e) {
        var r;
        this.x31 ? (r = !this.dXu, this.x31.ReceiveClickData(2, t, this.Index, r) ? r ? (this.dXu = !0, this
                .Card?.PlaySequence("Point")) : (this.dXu = !1, this.Card?.PlaySequence("PointClose")) :
            this.Card?.SetToggleState(0, !1)) : this.Card && (this.ParentArea.ParentArea.ViewProxy
            .ShowCardTips(this.Card.Data, !0), this.ParentArea.ParentArea.ViewProxy.SetSelectedCardId(t, 2))
    }
    PointerEnterCard() {}
    PointerDownCard(t, e) {
        this.WD_ = this.tEg(t), this.WD_ && this.Card?.RecordLastDragPos(e.pointerPosition)
    }
    tEg(t) {
        return !this.IsInCardTween && !ModelManager_1.ModelManager.PhantomArenaBattleModel
            .InWaitReconstructCardIdList(t) && this.ParentArea.ParentArea.IsCanDragCard(t)
    }
    PointerBeginDrag(t, e) {
        this.Card && this.WD_ && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "开始拖动手牌"), this
            .Card?.PlayStateSequence("SeleStart"), this.ParentArea.ParentArea.CardBeginDragByFunctional(this
                .Card), this.Card.PlaySequence("DragUpTabletoHand"))
    }
    PointerDragCard(t, e) {
        this.Card && this.WD_ && (e = e.pointerPosition, this.Card.MoveCard(e), this.ParentArea.ParentArea
            .CardDraggingByFunctional(this))
    }
    PointerEndDrag(t, e) {
        this.Card && this.WD_ && this.ParentArea.ParentArea.CardEndDragByFunctional(this.Card, this.Index)
    }
    CheckCanvasSortOrder(t, e) {
        return !!this.Card && !!e.SelectFightIdList.includes(this.Card.Data.FightId) && !!t.includes(0)
    }
    HandleSortOrder() {
        this.Card && (this.Card.OverrideCanvasSortOrder(!0), this.Card.PlayStateSequence("PointStart"), this
            .IsInSkillInteract = !0)
    }
    CancelSortOrder() {
        this.Card && (this.Card.OverrideCanvasSortOrder(!1), this.Card.PlayStateSequence("PointClose"), 1 ===
            this.Card.GetToggleState() && this.Card.SetToggleState(0, !1), this.dXu && this.Card
            .PlaySequence("PointClose"), this.dXu = !1, this.IsInSkillInteract = !1)
    }
    ReceiveUiInteract(t) {
        this.x31 = t
    }
    async StartSkillInteract() {
        await this.AreaItem.SetIncreaseActive(!0)
    }
    CancelSkillInteract() {
        this.AreaItem.SetIncreaseActive(!1)
    }
    FinishSkillInteract() {
        this.AreaItem.SetIncreaseActive(!1), this.Card?.CardLogic?.TryFinishCurrentGuide()
    }
    GetData() {
        return ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.CardSkillTriggerInfo
    }
}
exports.PhantomArenaAreaMonsterProxy = PhantomArenaAreaMonsterProxy;
//# sourceMappingURL=PhantomArenaAreaMonsterProxy.js.map
