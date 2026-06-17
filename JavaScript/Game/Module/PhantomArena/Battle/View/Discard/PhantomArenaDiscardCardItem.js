"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaDiscardCardItem = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    PhantomArenaCard_1 = require("../../Card/PhantomArenaCard");
class PhantomArenaDiscardCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Card = void 0, this.ClickCallback = void 0, this.IsChoose = !1
    }
    async OnBeforeStartAsync() {
        this.Card = new PhantomArenaCard_1.PhantomArenaCard;
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb ? "PnlStateChoose" :
            "PnlStateChoose_New";
        this.Card.AddComponentsRegisterInfoByResourceId([6, t]), this.Card.SetCardProxy(this), await this.Card
            .CreateThenShowByActorAsync(this.GetRootActor())
    }
    Refresh(t, e, r) {
        this.Card.Refresh(t);
        t = 0 === t.UseCost ? 2 : 0;
        this.Card.SetToggleState(t, !1), this.SetSelectStateWithoutSequence(), this
            .SetChooseStateWithoutSequence()
    }
    PointerClickCard(t, e) {
        this.Card.Data.IsField ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "PhantomBattle_1187") : 0 === this.Card.Data.UseCost ? ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsByTextId("PhantomBattle_1186") : this.ClickCallback?.(this.Card
                .Data, !this.IsChoose)
    }
    SetSelectStateWithoutSequence() {
        this.Card.SetSelectedStateWithoutSequence()
    }
    SetSelectState(t) {
        this.Card.SetSelectedState(t)
    }
    SetChooseStateWithoutSequence() {
        this.Card.GetComponent(6)
            .SetComponentDisActiveWithoutSequence(), this.IsChoose = !1
    }
    SetChooseState(t) {
        this.Card.GetComponent(6)
            .SetComponentActive(t), this.IsChoose = t
    }
    PointerEnterCard(t) {}
    PointerDownCard(t) {}
    GetKey(t, e) {
        return t.CardId
    }
}
exports.PhantomArenaDiscardCardItem = PhantomArenaDiscardCardItem;
//# sourceMappingURL=PhantomArenaDiscardCardItem.js.map
