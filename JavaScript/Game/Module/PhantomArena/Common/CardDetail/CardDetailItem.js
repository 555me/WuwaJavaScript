"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardDetailItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    CardDetailActiveSkillItem_1 = require("./CardDetailActiveSkillItem"),
    CardDetailAttributeItem_1 = require("./CardDetailAttributeItem"),
    CardDetailAttributeLayoutItem_1 = require("./CardDetailAttributeLayoutItem"),
    CardDetailDurationItem_1 = require("./CardDetailDurationItem"),
    CardDetailFactorDescLayoutItem_1 = require("./CardDetailFactorDescLayoutItem"),
    CardDetailLockItem_1 = require("./CardDetailLockItem"),
    CardDetailPassiveSkillItem_1 = require("./CardDetailPassiveSkillItem"),
    CardDetailRemainRoundItem_1 = require("./CardDetailRemainRoundItem"),
    CardDetailTaskDescItem_1 = require("./CardDetailTaskDescItem");
class CardDetailItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.nvt = void 0, this.CA1 = void 0, this.BTu = void 0, this
            .tGm = void 0, this.iGm = void 0, this.fuo = void 0, this.RNm = void 0, this.iYm = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIMultiTemplateLayout],
            [2, UE.UIItem],
            [6, UE.UILayoutBase],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UILayoutBase],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem]
        ]
    }
    async ou_() {
        this.BTu = new CardDetailTaskDescItem_1.CardDetailTaskDescItem, await this.BTu
            .CreateThenShowByActorAsync(this.GetItem(14)
                .GetOwner())
    }
    async rGm() {
        this.tGm = new CardDetailActiveSkillItem_1.CardDetailActiveSkillItem, await this.tGm
            .CreateThenShowByActorAsync(this.GetItem(15)
                .GetOwner())
    }
    async oGm() {
        this.iGm = new CardDetailPassiveSkillItem_1.CardDetailPassiveSkillItem, await this.iGm
            .CreateThenShowByActorAsync(this.GetItem(16)
                .GetOwner())
    }
    async B1h() {
        this.fuo = new CardDetailLockItem_1.CardDetailLockItem, await this.fuo.CreateThenShowByActorAsync(this
            .GetItem(17)
            .GetOwner())
    }
    async wNm() {
        this.RNm = new CardDetailDurationItem_1.CardDetailDurationItem, await this.RNm
            .CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner())
    }
    async rYm() {
        this.iYm = new CardDetailRemainRoundItem_1.CardDetailRemainRoundItem, await this.iYm
            .CreateThenShowByActorAsync(this.GetItem(19)
                .GetOwner())
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.ou_(), this.rGm(), this.oGm(), this.B1h(), this.wNm(), this.rYm()])
    }
    OnStart() {
        this.nvt = new CardDetailAttributeLayoutItem_1.CardDetailAttributeLayoutItem(this
                .GetMultiTemplateLayout(1), this.GetItem(2)), this.CA1 = new CardDetailFactorDescLayoutItem_1
            .CardDetailFactorDescLayoutItem(this.GetLayoutBase(6), this.GetItem(7)), this.GetItem(19)
            .SetUIActive(!1)
    }
    Refresh(t) {
        this.Pe = t, this.RefreshName(), this.RefreshAttributeLayout(t.AttributeData), this.RefreshCardDesc(t
                .CardDescriptionData), this.RefreshFactorDescLayout(t.FactorDataList), this
            .RefreshBgDescription(), this.iOe(t.TaskData), this.pj1(t.ActiveSkillData), this.bwc(t
                .PassiveSkillData), this.Rxt(t.LockData), this.LNm(t.DurationData), this.oYm(t.RemainRoundData)
    }
    RefreshName() {
        this.Pe && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), this.Pe.Name)
    }
    RefreshAttributeLayout(t) {
        var i, e, s;
        t ? ((i = new CardDetailAttributeItem_1.CardDetailAttributeItemData)
                .AttributeName = PhantomArenaDefine_1.CARD_COST_TEXT_ID, i.AttributeValue = t.Cost, i
                .IsHighLight = !0, (e = new CardDetailAttributeItem_1.CardDetailAttributeItemData)
                .AttributeName = PhantomArenaDefine_1.CARD_ATTACK_TEXT_ID, e.AttributeValue = t.Attack, e
                .IsHighLight = !1, (s = new CardDetailAttributeItem_1.CardDetailAttributeItemData)
                .AttributeName = PhantomArenaDefine_1.CARD_LIFE_TEXT_ID, s.AttributeValue = t.Life, s
                .IsHighLight = !1, t = [i, e, s], this.nvt?.SetLayoutActive(!0), this.nvt?.Refresh(t)) : this
            .nvt?.SetLayoutActive(!1)
    }
    RefreshCardDesc(t) {
        t ? (this.GetItem(3)
            .SetUIActive(!0), this.GetItem(4)
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Description, ...t
                .DescriptionParams)) : (this.GetItem(3)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!1))
    }
    RefreshFactorDescLayout(t) {
        var i;
        t ? (i = 0 < t.length, this.GetItem(8)
            .SetUIActive(i), this.GetLayoutBase(6)
            .RootUIComp.SetUIActive(i), i && (this.CA1?.SetLayoutActive(!0), this.CA1?.Refresh(t))) : (this
            .CA1?.SetLayoutActive(!1), this.GetItem(8)
            .SetUIActive(!1))
    }
    RefreshBgDescription() {
        var t;
        this.Pe && ((t = this.Pe.BgDescription) && !StringUtils_1.StringUtils.IsBlank(t) ? (this.GetItem(10)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t)) : this.GetItem(
                10)
            .SetUIActive(!1))
    }
    iOe(t) {
        t ? (this.GetItem(11)
            .SetUIActive(!0), this.GetLayoutBase(13)
            .RootUIComp.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12),
                "PhantomBattle_1081"), this.BTu?.Refresh(t)) : (this.GetItem(11)
            .SetUIActive(!1), this.GetLayoutBase(13)
            .RootUIComp.SetUIActive(!1))
    }
    pj1(t) {
        t ? (this.GetItem(15)
                .SetUIActive(!0), this.tGm?.Refresh(t)) : this.GetItem(15)
            .SetUIActive(!1)
    }
    bwc(t) {
        t ? (this.GetItem(16)
                .SetUIActive(!0), this.iGm?.Refresh(t)) : this.GetItem(16)
            .SetUIActive(!1)
    }
    Rxt(t) {
        t ? (this.GetItem(17)
                .SetUIActive(!0), this.fuo?.Refresh(t)) : this.GetItem(17)
            .SetUIActive(!1)
    }
    LNm(t) {
        t ? (this.GetItem(18)
                .SetUIActive(!0), this.RNm?.Refresh(t)) : this.GetItem(18)
            .SetUIActive(!1)
    }
    oYm(t) {
        t ? (this.GetItem(19)
                .SetUIActive(!0), this.iYm?.Refresh(t)) : this.GetItem(19)
            .SetUIActive(!1)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var i;
        if (t && !(t.length <= 0)) return "CardEffect" === (i = t[0]) ? this.CA1
            ?.GetGuideUiItemAndUiItemForShowEx(t) : "CardAttr" === i ? (t = this.GetMultiTemplateLayout(1)
                ?.GetRootComponent()) ? [t, t] : void 0 : "Task" === i && (t = this.BTu?.GetRootItem()) ? [
                t, t
            ] : void 0
    }
}
exports.CardDetailItem = CardDetailItem;
//# sourceMappingURL=CardDetailItem.js.map
