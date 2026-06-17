"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaDeckOverviewItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CardElementItem_1 = require("../../Common/CardItem/Item/CardElementItem"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
class PhantomArenaDeckOverviewItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DeckInfo = void 0, this.ActivityId = 0, this.ElementList = [], this
            .OnToggleSelect = void 0, this.DV1 = () => {
                this.OnToggleSelect?.(this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UISprite],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.DV1]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (let t = 10; t <= 11; t++) {
            var i = new CardElementItem_1.CardElementItem;
            this.ElementList.push(i), e.push(i.CreateByActorAsync(this.GetItem(t)
                .GetOwner()))
        }
        await Promise.all(e)
    }
    Refresh(t, e, i) {
        var r = (this.DeckInfo = t)
            ?.GetElementList(),
            s = r?.length ?? 0;
        for (let t = 0; t < this.ElementList.length; t++) t >= s ? this.ElementList[t].SetActive(!1) : (this
            .ElementList[t].SetActive(!0), this.ElementList[t].RefreshElement(r[t]));
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0, !1);
        var a, e = this.GetText(4),
            n = this.GetText(8),
            h = this.GetTexture(2),
            o = this.GetItem(12);
        this.GetText(1)
            .SetText((i + 1)
                .toString()), t.GetDeckServerId() === PhantomArenaDefine_1.DECK_ID_EMPTY_TEMP ? (i =
                ConfigManager_1.ConfigManager.PhantomArenaConfig.GetDeckDefaultName(), this.GetText(3)
                .SetText(i), this.GetItem(6)
                .SetUIActive(!0), this.GetItem(5)
                .SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!1), e.SetUIActive(!1), n.SetUIActive(!1), h.SetUIActive(!1), o.SetUIActive(!1)) :
            (this.GetText(3)
                .SetText(t.GetName()), this.GetItem(6)
                .SetUIActive(!1), i = ModelManager_1.ModelManager.PhantomArenaModel.GetLastUsedCardDeckServerId(
                    this.ActivityId) === t.GetDeckServerId(), this.GetItem(7)
                .SetUIActive(i), e.SetUIActive(!0), n.SetUIActive(!0), o.SetUIActive(0 !== t
                    .GetFieldCardCountLimit()), i = t.CanDeckBeUsed(), this.GetItem(5)
                .SetUIActive(!i), (o = t.GetNormalCardCount()) === (a = t.GetNormalCardCountLimit()) ? e
                .SetText(o + "/" + a) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, "PhantomBattle_1042", o, a), e =
                t.IsCoreCardSlotLocked(), this.GetSprite(9)
                .SetIsGray(e), n.SetChangeColor(e, n.changeColor), e ? LguiUtil_1.LguiUtil.SetLocalTextNew(n,
                    "PhantomBattle_1039") : (o = t.GetCoreCardCount()) === (a = t.GetCoreCardCountLimit()) ? n
                .SetText(o + "/" + a) : LguiUtil_1.LguiUtil.SetLocalTextNew(n, "PhantomBattle_1042", o, a), e =
                this.GetText(13), (n = t.GetFieldCardCount()) === (o = t.GetFieldCardCountLimit()) ? e.SetText(
                    n + "/" + o) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, "PhantomBattle_1042", n, o), e =
                void 0 !== (a = t.GetFieldCardSlot()
                    ?.Element) ? ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleElementConfig(
                    a)
                .FieldCardElementInDeck : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "SP_IconSoundRemnantArenaField"), this.SetSpriteByPath(e, this.GetSprite(14), !1), n = t
                .GetDeckFaceCardId(), h.SetUIActive(0 < n), 0 < n && (o = ConfigManager_1.ConfigManager
                    .PhantomArenaConfig.GetPhantomBattleCardConfig(n), this.SetTextureByPath(o.DeckFaceTexture,
                        h), h.SetChangeColor(!i, h.changeColor)))
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1, t)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(0, t)
    }
}
exports.PhantomArenaDeckOverviewItem = PhantomArenaDeckOverviewItem;
//# sourceMappingURL=PhantomArenaDeckOverviewItem.js.map
