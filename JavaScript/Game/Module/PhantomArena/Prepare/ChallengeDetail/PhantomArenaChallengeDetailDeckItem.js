"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaChallengeDetailDeckItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CardElementItem_1 = require("../../Common/CardItem/Item/CardElementItem");
class PhantomArenaChallengeDetailDeckItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DeckInfo = void 0, this.SequencePlayer = void 0, this.ElementList = [], this
            .OnButtonClick = void 0, this.v81 = () => {
                this.OnButtonClick?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [3, UE.UIText],
            [2, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.v81]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (let t = 9; t <= 10; t++) {
            var i = new CardElementItem_1.CardElementItem;
            this.ElementList.push(i), e.push(i.CreateByActorAsync(this.GetItem(t)
                .GetOwner()))
        }
        await Promise.all(e)
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(t) {
        this.DeckInfo = t;
        var e = this.GetText(5),
            i = this.GetText(7),
            r = this.GetTexture(2);
        if (t) {
            this.GetItem(6)
                .SetUIActive(!1), this.GetItem(1)
                .SetUIActive(!0), this.GetText(3)
                .SetText("1"), this.GetText(4)
                .SetText(t.GetName()), e.SetUIActive(!0), i.SetUIActive(!0);
            var s = t.GetNormalCardCount(),
                a = t.GetNormalCardCountLimit(),
                s = (s === a ? e.SetText(s + "/" + a) : LguiUtil_1.LguiUtil.SetLocalTextNew(e,
                    "PhantomBattle_1042", s, a), t.IsCoreCardSlotLocked());
            this.GetSprite(8)
                .SetIsGray(s), i.SetChangeColor(s, i.changeColor), s ? LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                    "PhantomBattle_1039") : (a = t.GetCoreCardCount()) === (s = t.GetCoreCardCountLimit()) ? i
                .SetText(a + "/" + s) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, "PhantomBattle_1042", a, s);
            this.GetItem(11)
                .SetUIActive(0 !== t.GetFieldCardCountLimit());
            var a = this.GetText(12),
                s = t.GetFieldCardCount(),
                n = t.GetFieldCardCountLimit(),
                a = (s === n ? a.SetText(s + "/" + n) : LguiUtil_1.LguiUtil.SetLocalTextNew(a,
                        "PhantomBattle_1042", s, n), t.GetFieldCardSlot()
                    ?.Element),
                s = void 0 !== a ? ConfigManager_1.ConfigManager.PhantomArenaConfig
                .GetPhantomBattleElementConfig(a)
                .FieldCardElementInDeck : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "SP_IconSoundRemnantArenaField"),
                n = (this.SetSpriteByPath(s, this.GetSprite(13), !1), t.GetDeckFaceCardId()),
                h = (r.SetUIActive(0 < n), 0 < n && (a = ConfigManager_1.ConfigManager.PhantomArenaConfig
                        .GetPhantomBattleCardConfig(n), this.SetTextureByPath(a.DeckFaceTexture, r)), t
                    .GetElementList());
            for (let t = 0; t < this.ElementList.length; t++) t >= h.length ? this.ElementList[t].SetActive(!
                1) : (this.ElementList[t].SetActive(!0), this.ElementList[t].RefreshElement(h[t]))
        } else this.GetItem(6)
            .SetUIActive(!0), this.GetItem(1)
            .SetUIActive(!1), e.SetUIActive(!1), i.SetUIActive(!1), r.SetUIActive(!1)
    }
    PlaySelectAnim() {
        this.SequencePlayer?.PlayLevelSequenceByName("In")
    }
}
exports.PhantomArenaChallengeDetailDeckItem = PhantomArenaChallengeDetailDeckItem;
//# sourceMappingURL=PhantomArenaChallengeDetailDeckItem.js.map
