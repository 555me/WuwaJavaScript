"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchHandBookSmallSlotItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    FloroRanchUnlockCardData_1 = require("../../Data/UnlockData/FloroRanchUnlockCardData"),
    FloroRanchUnlockToyData_1 = require("../../Data/UnlockData/FloroRanchUnlockToyData"),
    FloroRanchToyLevelItem_1 = require("./FloroRanchToyLevelItem");
class FloroRanchHandBookSmallSlotItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.hDp = 0, this.Ueg = void 0, this.Zqe = t => {}, this.N8e =
            () => {
                var t;
                this.Data instanceof FloroRanchUnlockCardData_1.FloroRanchUnlockCardData && (t = this.Data
                    .GetCardData()) && AudioSystem_1.AudioSystem.PostEvent(t.Video), this.Zqe?.(this)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UISprite],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UITexture],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ueg = new FloroRanchToyLevelItem_1.FloroRanchToyLevelItem, await this.Ueg.CreateByActorAsync(this
            .GetItem(16)
            .GetOwner())
    }
    OnStart() {
        this.GetItem(3)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!1), this.GetSprite(7)
            ?.SetUIActive(!1), this.GetSprite(9)
            ?.SetUIActive(!1)
    }
    SetActivityDataType(t) {
        this.hDp = t
    }
    async RefreshAsync(t, a, i) {
        var s = (this.Data = t)
            .IsUnLock;
        let o = 0,
            e = "";
        var h, r = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.hDp),
            t = (t instanceof FloroRanchUnlockCardData_1.FloroRanchUnlockCardData ? (h = t.GetCardData(), o = h
                    .GetRarity(), e = h.GetIcon(), this.GetItem(12)
                    ?.SetUIActive(h.IsSpecialPhantom), this.GetItem(13)
                    ?.SetUIActive(r?.IsUnlockDataHasNewTag(t) ?? !1), this.GetItem(14)
                    ?.SetUIActive(!1), this.Ueg.SetActive(!1)) : t instanceof FloroRanchUnlockToyData_1
                .FloroRanchUnlockToyData && (h = t.GetToyData(), o = h.GetRarity(), e = h.GetIcon(), this
                    .GetItem(12)
                    ?.SetUIActive(!1), this.GetItem(13)
                    ?.SetUIActive(r?.IsUnlockDataHasNewTag(t) ?? !1), (r = h.GetToyRaceData()) ? (this.GetItem(
                            14)
                        ?.SetUIActive(!0), this.SetTextureShowUntilLoaded(r.SmallIcon, this.GetTexture(15))) :
                    this.GetItem(14)
                    ?.SetUIActive(!1), this.Ueg.SetActive(!1)), ModelManager_1.ModelManager.FloroRanchModel
                .GetFloroRanchRarity(o));
        this.GetTexture(2)
            ?.SetUIActive(s), this.GetItem(11)
            ?.SetUIActive(!s), this.GetRootItem()
            .SetAlpha(0), await this.SetSpriteAsync(t.GetRaritySmallBg(), this.GetSprite(1), !1), await this
            .SetTextureAsync(e, this.GetTexture(2)), await this.SetTextureAsync(e, this.GetTexture(10))
    }
    BindClickCallback(t) {
        this.Zqe = t
    }
    OnSelected() {
        this.GetItem(13)
            ?.SetUIActive(!1), this.GetExtendToggle(0)
            .SetToggleStateForce(1), this.Data.IsUnLock && ModelManager_1.ModelManager.FloroRanchModel
            .GetActivityData(this.hDp)
            ?.MarkUnlockDataAsViewed(this.Data)
    }
    OnDeselected() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
}
exports.FloroRanchHandBookSmallSlotItem = FloroRanchHandBookSmallSlotItem;
//# sourceMappingURL=FloroRanchHandBookSmallSlotItem.js.map
