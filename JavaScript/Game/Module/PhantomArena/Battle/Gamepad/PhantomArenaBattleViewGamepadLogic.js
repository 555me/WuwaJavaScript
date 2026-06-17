"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleViewGamepadLogic = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomArenaDefine_1 = require("../PhantomArenaDefine");
class PhantomArenaBattleViewGamepadLogic {
    constructor(t) {
        this.Proxy = t, this.SelectedCard = void 0, this.SlotIndex = PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX,
            this.HandIndex = -1, this.u3u = !1, this.OwnBattleShowTipsCard = void 0
    }
    get IsInHandCardSelectState() {
        return void 0 !== this.SelectedCard && this.SelectedCard.Data.Index === PhantomArenaDefine_1
            .HAND_PHANTOMARENA_INDEX
    }
    get IsInBattleCardSelectState() {
        return void 0 !== this.SelectedCard && this.SelectedCard.Data.Index !== PhantomArenaDefine_1
            .HAND_PHANTOMARENA_INDEX
    }
    get IsInCardSelectState() {
        return this.IsInHandCardSelectState || this.IsInBattleCardSelectState
    }
    y7c() {
        this.SelectedCard = void 0, this.SlotIndex = PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX, this
            .HandIndex = -1, this.Proxy.OwnArea.FunctionalArea.ResetLastProxyIndexByGamepad()
    }
    async S7c(t, i) {
        var e = this.SlotIndex === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX;
        this.SelectedCard = t, this.SlotIndex = i, await this.Proxy.OwnArea.HandCardBeginDragByGamepad(this
            .SelectedCard, this.SlotIndex, e)
    }
    async M7c(t, i) {
        var e = this.SlotIndex === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX;
        this.SelectedCard = t, this.SlotIndex = i, await this.Proxy.OwnArea.BattleCardBeginDragByGamepad(this
            .SelectedCard, this.SlotIndex, e)
    }
    async E7c(t) {
        await this.Proxy.OwnArea.MoveHandCardToRecycle(t, this.SlotIndex)
    }
    async I7c(t) {
        await this.Proxy.OwnArea.MoveFunctionalCardToRecycle(t, t.Data.Index, this.SlotIndex)
    }
    Whg(t) {
        t ? (this.OwnBattleShowTipsCard = t)
            .SetSelectedStateByGamepad(!0) : this.Qhg()
    }
    Qhg() {
        this.OwnBattleShowTipsCard && (this.OwnBattleShowTipsCard.SetSelectedStateByGamepad(!1), this
            .OwnBattleShowTipsCard = void 0)
    }
    CancelSelectedCard() {
        this.SelectedCard && (this.SelectedCard.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX ? this
            .Proxy.OwnArea.ResetSelectCardToHand(this.SelectedCard, this.SlotIndex) : this.Proxy.OwnArea
            .ResetSelectCardToFunctional(this.SelectedCard, this.SlotIndex), this.y7c())
    }
    ResetGamepadOperation() {
        this.CancelSelectedCard(), this.Qhg()
    }
    SwitchCardLayoutHoist() {
        this.Proxy.OwnArea.HandArea.SwitchLayoutHoist()
    }
    TriggerRecycleCard() {
        this.SelectedCard && (this.SelectedCard.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX ? this
            .E7c(this.SelectedCard) : this.I7c(this.SelectedCard), this.y7c())
    }
    async SelectHandCard(t) {
        var i;
        return !(this.Proxy.InCantDragState() || !(i = this.Proxy.OwnArea.HandArea.GetCardProxyByIndex(t)) || !
            ModelManager_1.ModelManager.PhantomArenaBattleModel.CanDragCard(i.GetCard()
                .Data.CardId) || (this.HandIndex = t, await this.S7c(i.GetCard(), 0), 0))
    }
    async SelectBattleCard(t) {
        var i;
        return !this.Proxy.InCantDragState() && !(!(i = this.Proxy.OwnArea.FunctionalArea.GetCardProxyByIndex(t)) ||
            !i.Card || i.IsInCardTween || (this.Qhg(), await this.M7c(i.Card, t), 0))
    }
    async MoveHandCardToFunctional(t) {
        !this.SelectedCard || this.SelectedCard.Data.Index !== PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX || this
            .SlotIndex === t || this.u3u || (this.SlotIndex = t, await this.Proxy.OwnArea
                .HandCardBeginDragByGamepad(this.SelectedCard, this.SlotIndex, !1))
    }
    async MoveBattleCardToFunctional(t) {
        !this.SelectedCard || this.SelectedCard.Data.Index === PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX || this
            .SlotIndex === t || this.u3u || (this.SlotIndex = t, await this.Proxy.OwnArea
                .BattleCardBeginDragByGamepad(this.SelectedCard, this.SlotIndex, !1))
    }
    async PutDownCardToFunctional() {
        let t = !1;
        return this.SelectedCard && (this.u3u = !0, t = this.SelectedCard.Data.Index === PhantomArenaDefine_1
            .HAND_PHANTOMARENA_INDEX ? await this.Proxy.OwnArea.CardEndDragByHand(this.SelectedCard) :
            await this.Proxy.OwnArea.CardEndDragByFunctional(this.SelectedCard, this.SelectedCard.Data.Index),
            this.y7c(), this.u3u = !1), t
    }
    SwitchHandCardTips(t) {
        t = this.Proxy.OwnArea.HandArea.GetCardProxyByIndex(t);
        t && this.Proxy.SwitchCardTips(t.GetCard()
            .Data)
    }
    SwitchOwnBattleCardTips(t) {
        var i, t = this.Proxy.OwnArea.FunctionalArea.GetCardProxyByIndex(t);
        t && t.Card && (i = this.Proxy.SwitchCardTips(t.Card.Data), this.Whg(i ? t.Card : void 0))
    }
    SwitchOpponentBattleCardTips(t) {
        t = this.Proxy.OpponentArea.FunctionalArea.GetCardProxyByIndex(t);
        t && t.Card && this.Proxy.SwitchCardTips(t.Card.Data)
    }
    HideCardTips() {
        this.Proxy.HideCardTips(), this.Qhg()
    }
    IsInSkillInteractByOpponentIndex(t) {
        t = this.Proxy.OpponentArea.FunctionalArea.GetCardProxyByIndex(t);
        return !(!t || !t.Card) && t.IsInSkillInteract
    }
    IsInSkillInteractByOwnIndex(t) {
        t = this.Proxy.OwnArea.FunctionalArea.GetCardProxyByIndex(t);
        return !!t && t.IsInSkillInteract
    }
}
exports.PhantomArenaBattleViewGamepadLogic = PhantomArenaBattleViewGamepadLogic;
//# sourceMappingURL=PhantomArenaBattleViewGamepadLogic.js.map
