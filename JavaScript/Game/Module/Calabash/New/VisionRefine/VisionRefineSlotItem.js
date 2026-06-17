"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineSlotItemData = exports.VisionRefineSlotItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    VisionFetterSuitItem_1 = require("../../../Phantom/Vision/View/VisionFetterSuitItem");
class VisionRefineSlotItem extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.Zkg = void 0, this.e2g = void 0, this.rMt = void 0, this.OnGetMainPropItemIdCallback =
            void 0, this.OnIsShouldElementItemDownCallback = void 0, this.ScrollViewDelegate = void 0, this
            .GridIndex = 0, this.DisplayIndex = 0, this.sMt = () => {
                this.rMt && this.rMt(!0, this.GridIndex)
            }, this.aMt = () => {
                this.rMt && this.rMt(!1, this.GridIndex)
            }, this.rMt = i
    }
    Refresh(i, t, s) {
        void 0 === i.ItemData ? this.RefreshEmpty() : this.RefreshByData(i.ItemData, i.IsConfirm, i.Cost)
    }
    Clear() {}
    OnSelected(i) {}
    OnDeselected(i) {}
    GetKey(i, t) {
        return i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [2, UE.UITexture],
            [0, UE.UISpriteTransition],
            [3, UE.UISprite],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [12, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.sMt],
            [5, this.aMt]
        ]
    }
    async OnBeforeStartAsync() {
        this.Zkg = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(6)), this.e2g =
            new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(12)), await this.Zkg.Init(), await this
            .e2g.Init()
    }
    OnStart() {
        var i = void 0 !== this.rMt;
        this.GetUiSpriteTransition(0)
            .SetEnable(i)
    }
    RefreshEmpty() {
        this.GetItem(1)
            .SetUIActive(!0), this.GetItem(7)
            .SetUIActive(!1), this.GetTexture(2)
            .SetUIActive(!1), this.GetSprite(3)
            .SetUIActive(!1), this.GetButton(5)
            .RootUIComp.SetUIActive(!1), this.Zkg.SetUiActive(!1), this.e2g.SetUiActive(!1), this.GetItem(9)
            ?.SetUIActive(!1), this.GetItem(10)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!1)
    }
    RefreshByData(s, e, h) {
        const o = this.GetTexture(2),
            i = this.GetSprite(3);
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomQualityBgSprite(s.GetQuality()),
            t = (this.SetSpriteByPath(t, i, !1, void 0, () => {
                i.SetUIActive(!0)
            }), ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s.GetUniqueId())),
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.GetConfigId(!0));
        this.SetTextureByPath(t.IconMiddle, o, void 0, () => {
            o.SetUIActive(!0), this.GetItem(1)
                .SetUIActive(!1), this.GetButton(5)
                .RootUIComp.SetUIActive(!e);
            var i, t = s.GetFetterGroupConfig();
            void 0 !== t && this.Zkg.Update(t), this.Zkg.SetUiActive(void 0 !== t), this
                .OnIsShouldElementItemDownCallback && this.OnIsShouldElementItemDownCallback() && t ? (
                    this.e2g.Update(t), this.e2g.SetUiActive(!0), this.GetItem(7)
                    .SetUIActive(!1)) : (this.e2g?.SetUiActive(!1), this.GetItem(7)
                    .SetUIActive(!0), this.GetText(8)
                    .SetText(h.toString())), void 0 === this.OnGetMainPropItemIdCallback || void 0 === (
                    t = this.OnGetMainPropItemIdCallback()) ? this.GetItem(11)
                ?.SetUIActive(!1) : void 0 !== (i = s?.GetUniqueId()) && void 0 !== (i = ModelManager_1
                    .ModelManager.PhantomBattleModel.GetPhantomDataBase(i)) && this.GetItem(11)
                ?.SetUIActive(t === i.GetPhantomFirstMainProp()
                    .Yws), this.OnIsShouldElementItemDownCallback && this
                .OnIsShouldElementItemDownCallback() ? (this.GetItem(9)
                    ?.SetUIActive(s.GetIsLock()), this.GetItem(10)
                    ?.SetUIActive(s.GetIsDeprecated())) : (this.GetItem(9)
                    ?.SetUIActive(!1), this.GetItem(10)
                    ?.SetUIActive(!1))
        })
    }
    SetBtnInteractive(i) {
        var t = this.GetButton(4);
        t.SetSelectionState(0), t.SetSelfInteractive(i)
    }
}
exports.VisionRefineSlotItem = VisionRefineSlotItem;
class VisionRefineSlotItemData {
    constructor() {
        this.ItemData = void 0, this.IsConfirm = !1, this.Cost = 0
    }
}
exports.VisionRefineSlotItemData = VisionRefineSlotItemData;
//# sourceMappingURL=VisionRefineSlotItem.js.map
