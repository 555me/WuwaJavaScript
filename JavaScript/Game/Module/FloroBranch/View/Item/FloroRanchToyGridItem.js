"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyGridItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence");
class FloroRanchToyGridItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Jh = void 0, this.UiLevelSequence = void 0, this.Zqe = e => {}, this.N8e = () => {
            var e = (this.Jh?.CheckGetComponent(0))?.Point ?? -1;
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
            [15, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.UiLevelSequence)
    }
    OnStart() {
        this.SetInfoPanelActive(!1), this.GetExtendToggle(0).SetSelfInteractive(!1)
    }
    BindClickCallback(e) {
        this.Zqe = e
    }
    RefreshItemGrid(e) {
        var i, t;
        e ? (i = (this.Jh = e).CheckGetComponent(0), e = e.CheckGetComponent(3).ToyData, this.GetItem(3).SetUIActive(!1), (t = e.GetToyQualityData()) && this.SetSpriteByPath(t.GetRaritySmallBg(), this.GetSprite(1), !0), t = e.GetIsUnique(), i = i?.Count ?? 1, t || this.GetText(6).SetText(i.toString()), this.GetItem(5).SetUIActive(!t && 1 < i), this.SetTextureByPath(e.GetIcon(), this.GetTexture(2)), this.GetSprite(7).SetUIActive(!e?.IsUnLock), this.SetInfoPanelActive(!0), this.GetExtendToggle(0).SetSelfInteractive(!0), (t = e.GetToyRaceData()) && (this.GetItem(14)?.SetUIActive(!0), this.SetTextureShowUntilLoaded(t.SmallIcon, this.GetTexture(15)))) : this.SetInfoPanelActive(!1)
    }
    SetInfoPanelActive(e) {
        this.GetItem(8).SetUIActive(e), this.GetExtendToggle(0).SetSelfInteractive(e)
    }
    PlayShowAnim(e) {
        this.RefreshItemGrid(e), this.UiLevelSequence.IsInSequence() && this.UiLevelSequence.StopPrevSequence(!1, !0), this.UiLevelSequence.PlaySequence("Start", !1, ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetTimeDilation())
    }
    SetSelectState(e) {
        this.GetExtendToggle(0).SetToggleState(e ? 1 : 0)
    }
}
exports.FloroRanchToyGridItem = FloroRanchToyGridItem;
//# sourceMappingURL=FloroRanchToyGridItem.js.map