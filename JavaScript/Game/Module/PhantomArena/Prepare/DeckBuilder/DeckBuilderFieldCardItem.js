"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeckBuilderFieldCardItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CardElementItem_1 = require("../../Common/CardItem/Item/CardElementItem");
class DeckBuilderFieldCardItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$Sf = !1, this.FieldSlotItem = void 0, this.FieldElementLayout = void 0, this
            .SPe = void 0, this.OnEffectBtnClickCallback = void 0, this.jli = () => new CardElementItem_1
            .CardElementItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        this.FieldElementLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.jli),
            await this.FieldSlotItem.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(4)), this
            .GetText(9)
            ?.SetText("")
    }
    RefreshItem(e, t) {
        var i = e.GetFieldCardSlot(),
            s = void 0 !== i,
            s = (this.GetItem(7)
                .SetUIActive(s), this.GetItem(8)
                .SetUIActive(!s), s || (this.$Sf = !1), i?.Count ?? 0),
            e = e.GetFieldCardCountLimit(),
            s = (this.GetText(2)
                .SetText(s + "/" + e), []);
        i && s.push(i.Element), this.FieldElementLayout?.RefreshByData(s)
    }
    RefreshSlotItem(e) {
        this.FieldSlotItem?.Refresh(e, !1, 0)
    }
    RefreshEffectUnlock(e) {
        var t = e.CurrentProgress >= e.MaxProgress,
            i = (this.GetItem(5)
                ?.SetUIActive(t), this.GetItem(6)
                ?.SetUIActive(!t), t ? "PhantomBattle_1163" : "PhantomBattle_1162");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), i, e.CurrentProgress, e.MaxProgress), e.Icon &&
            this.SetSpriteByPath(e.Icon, this.GetSprite(10), !1), t !== this.$Sf && (this.WSf(t), this.$Sf = t)
    }
    OnBeforeDestroy() {
        this.SPe.Clear(), this.SPe = void 0
    }
    WSf(e) {
        this.SPe?.PlayLevelSequenceByName(e ? "Activate" : "InActivate", !1)
    }
}
exports.DeckBuilderFieldCardItem = DeckBuilderFieldCardItem;
//# sourceMappingURL=DeckBuilderFieldCardItem.js.map
