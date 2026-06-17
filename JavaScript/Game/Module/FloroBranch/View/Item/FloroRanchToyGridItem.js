"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyGridItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    FloroRanchToyLevelItem_1 = require("./FloroRanchToyLevelItem");
class FloroRanchToyGridItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Jh = void 0, this.UiLevelSequence = void 0, this.ToyLevelItem = void 0, this
            .Zqe = e => {}, this.N8e = () => {
                var e = (this.Jh?.CheckGetComponent(0))
                    ?.Point ?? -1;
                this.Zqe?.(e)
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
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    async OnBeforeStartAsync() {
        this.ToyLevelItem = new FloroRanchToyLevelItem_1.FloroRanchToyLevelItem, await this.ToyLevelItem
            .CreateByActorAsync(this.GetItem(16)
                .GetOwner())
    }
    OnStart() {
        this.SetInfoPanelActive(!1), this.GetExtendToggle(0)
            .SetSelfInteractive(!1)
    }
    BindClickCallback(e) {
        this.Zqe = e
    }
    RefreshItemGrid(e) {
        var t, i, s;
        e ? (i = (this.Jh = e)
            .CheckGetComponent(0), t = (e = e.CheckGetComponent(3))
            .ToyData, this.GetItem(3)
            .SetUIActive(!1), (s = t.GetToyQualityData()) && this.SetSpriteByPath(s.GetRaritySmallBg(), this
                .GetSprite(1), !0), s = t.GetIsUnique(), i = i?.Count ?? 1, s || this.GetText(6)
            .SetText(i.toString()), this.GetItem(5)
            .SetUIActive(!s && 1 < i), this.SetTextureByPath(t.GetIcon(), this.GetTexture(2)), s =
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData()
            ?.IsToyUnlocked(t.Id) ?? !0, this.GetSprite(7)
            .SetUIActive(!s), this.SetInfoPanelActive(!0), this.GetExtendToggle(0)
            .SetSelfInteractive(!0), (i = t.GetToyRaceData()) && (this.GetItem(14)
                ?.SetUIActive(!0), this.SetTextureShowUntilLoaded(i.SmallIcon, this.GetTexture(15))), 0 < (
                s = e.Level) ? (this.ToyLevelItem.Refresh(s), this.ToyLevelItem.SetActive(!0)) : this
            .ToyLevelItem.SetActive(!1)) : this.SetInfoPanelActive(!1)
    }
    SetInfoPanelActive(e) {
        this.GetItem(8)
            .SetUIActive(e), this.GetExtendToggle(0)
            .SetSelfInteractive(e)
    }
    PlayShowAnim(e) {
        this.RefreshItemGrid(e), this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!
            1, !0), this.UiLevelSequence.PlaySequence("Start", !1, ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.GetTimeDilation())
    }
    SetSelectState(e) {
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0)
    }
}
exports.FloroRanchToyGridItem = FloroRanchToyGridItem;
//# sourceMappingURL=FloroRanchToyGridItem.js.map
