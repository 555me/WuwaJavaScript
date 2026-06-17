"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CollectGridCardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    CommonBaseCardItem_1 = require("./CommonBaseCardItem");
class CollectGridCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.eVi = void 0, this.CallbackOnClick = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    Refresh(t) {
        var e;
        this.Data = t, this.eVi ? this.eVi.Refresh(t) : (this.eVi = new CollectCardItem, e = ConfigManager_1
            .ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.CardId)
            .ActivityId, this.eVi.IsNewPhantomArenaActivity = ModelManager_1.ModelManager.PhantomArenaModel
            .IsNewPhantomArenaActivity(e), this.eVi.CallbackOnClick = this.CallbackOnClick, this.eVi
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner(), t))
    }
    OnSelected(t) {}
    OnDeselected(t) {}
    GetKey(t, e) {
        return t.CardId
    }
}
exports.CollectGridCardItem = CollectGridCardItem;
class CollectCardItem extends CommonBaseCardItem_1.CommonBaseCardItem {
    constructor() {
        super(...arguments), this.Pe = void 0, this.CallbackOnClick = void 0, this.IsNewPhantomArenaActivity = !
            1, this.Bpt = () => !1, this.ZW1 = () => {
                this.Pe && this.CallbackOnClick && this.CallbackOnClick(this.Pe.CardId)
            }
    }
    OnRegisterCardComponent() {
        var t = this.IsNewPhantomArenaActivity ? "UiItem_CardLock256New" : "UiItem_CardLockSmall";
        this.IsNewPhantomArenaActivity ? this.ComponentsRegisterInfoByItem = [
            [1, this.GetCardRootItem()]
        ] : this.ComponentsRegisterInfoByItem = [
            [0, this.GetCardRootItem()]
        ], this.ComponentsRegisterInfoByResourceId = [
            [2, t, this.GetContentRootItem()],
            [9, "UiItem_SoundRemnantItemSpine", this.GetSpineRootItem()]
        ]
    }
    OnStart() {
        var t = this.OpenParam;
        t && this.Refresh(t)
    }
    Refresh(t) {
        this.Pe = t;
        var e, i = this.IsNewPhantomArenaActivity ? this.GetComponent(1) : this.GetComponent(0),
            i = (i && (e = {
                    CardId: t.CardId,
                    Attack: t.Attack,
                    Life: t.Life,
                    Element: t.Element,
                    Cost: t.Cost,
                    CanToggleExecuteChange: this.Bpt,
                    OnPointerUp: this.ZW1,
                    OutlookUnlocked: ModelManager_1.ModelManager.PhantomArenaModel.IsCardOutlookUnlock(t
                        .CardId),
                    CardFaceTexturePath: t.CardFaceTexturePath,
                    ShowCardFaceTexture: 0 === t.CardFaceType
                }, i.Refresh(e)), this.GetComponent(2)
                ?.Refresh(t.IsLocked), {
                    CardSpineData: t.CardSpineData,
                    ShowSpine: 1 === t.CardFaceType
                });
        this.GetComponent(9)
            ?.Refresh(i)
    }
}
//# sourceMappingURL=CollectGridCardItem.js.map
