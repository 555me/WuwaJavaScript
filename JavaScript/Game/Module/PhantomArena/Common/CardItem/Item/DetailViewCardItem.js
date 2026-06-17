"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DetailViewCardItem = void 0;
const CommonBaseCardItem_1 = require("./CommonBaseCardItem");
class DetailViewCardItem extends CommonBaseCardItem_1.CommonBaseCardItem {
    constructor() {
        super(...arguments), this.Data = void 0, this.IsNewPhantomArenaActivity = !1, this.Bpt = () => !1
    }
    OnRegisterCardComponent() {
        var e = this.IsNewPhantomArenaActivity ? "UiItem_CardLockNew" : "UiItem_CardLock";
        this.IsNewPhantomArenaActivity ? this.ComponentsRegisterInfoByItem = [
            [1, this.GetRootItem()]
        ] : this.ComponentsRegisterInfoByItem = [
            [0, this.GetRootItem()]
        ], this.ComponentsRegisterInfoByResourceId = [
            [2, e, this.GetContentRootItem()],
            [9, "UiItem_SoundRemnantItem512Spine", this.GetSpineRootItem()]
        ]
    }
    Refresh(e) {
        var t = {
                CardId: (this.Data = e)
                    .CardId,
                Cost: e.Cost,
                Attack: e.Attack,
                Life: e.Life,
                Element: e.Element,
                CardFaceTexturePath: e.CardFaceTexturePath,
                ShowCardFaceTexture: 0 === e.CardFaceType,
                CanToggleExecuteChange: this.Bpt,
                OutlookUnlocked: e.OutlookUnlocked
            },
            t = (this.GetComponent(0)
                ?.Refresh(t), this.GetComponent(1)
                ?.Refresh(t), {
                    CardSpineData: e.CardSpineData,
                    ShowSpine: 1 === e.CardFaceType
                });
        this.GetComponent(9)
            ?.Refresh(t), this.RefreshIsLocked()
    }
    RefreshIsLocked() {
        this.GetComponent(2)
            ?.Refresh(this.Data.IsLock)
    }
}
exports.DetailViewCardItem = DetailViewCardItem;
//# sourceMappingURL=DetailViewCardItem.js.map
