"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRecoverySlotItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    VisionFetterSuitItem_1 = require("../../../Phantom/Vision/View/VisionFetterSuitItem");
class VisionRecoverySlotItem extends UiPanelBase_1.UiPanelBase {
    constructor(t, i = !0) {
        super(), this.oMt = void 0, this.VHa = void 0, this.rMt = void 0, this.nMt = !1, this.sMt = () => {
            this.rMt && this.rMt(!0, this.oMt)
        }, this.aMt = () => {
            this.rMt && this.rMt(!1, this.oMt)
        }, this.xVu = t => {
            this.oMt && this.oMt.GetUniqueId() === t && this.DVu()
        }, this.rMt = t, this.nMt = i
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
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.sMt],
            [5, this.aMt]
        ]
    }
    async OnBeforeStartAsync() {
        this.VHa = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(6)), await this.VHa.Init()
    }
    OnStart() {
        this.RefreshUi(this.oMt);
        var t = void 0 !== this.rMt;
        this.GetUiSpriteTransition(0)
            .SetEnable(t), this.GetItem(7)
            .SetUIActive(!1), this.tQt()
    }
    OnBeforeDestroy() {
        this.iQt()
    }
    tQt() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.xVu)
    }
    iQt() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange, this.xVu)
    }
    RefreshUi(t) {
        void 0 === (this.oMt = t) ? this.RefreshEmpty() : this.RefreshByData(t)
    }
    RefreshEmpty() {
        this.GetItem(1)
            .SetUIActive(!0), this.GetTexture(2)
            .SetUIActive(!1), this.GetSprite(3)
            .SetUIActive(!1), this.GetButton(5)
            .RootUIComp.SetUIActive(!1), this.VHa.SetUiActive(!1), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!1)
    }
    RefreshByData(i) {
        const e = this.GetTexture(2),
            t = this.GetSprite(3);
        var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomQualityBgSprite(i.GetQuality()),
            s = (this.SetSpriteByPath(s, t, !1, void 0, () => {
                t.SetUIActive(!0)
            }), ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i.GetUniqueId())),
            s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(s.GetConfigId(!0)),
            s = (this.SetTextureByPath(s.IconMiddle, e, void 0, () => {
                    e.SetUIActive(!0), this.GetItem(1)
                        .SetUIActive(!1), this.GetButton(5)
                        .RootUIComp.SetUIActive(this.nMt);
                    var t = i.GetFetterGroupConfig();
                    void 0 !== t && this.VHa.Update(t), this.VHa.SetUiActive(!this.nMt && void 0 !== t)
                }), i.GetConfig()
                .Rarity),
            s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(s)
            .Cost;
        this.GetItem(7)
            .SetUIActive(!0), this.GetText(8)
            .SetText(s.toString()), this.DVu()
    }
    DVu() {
        var t = this.oMt ? ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(this.oMt
        .GetUniqueId()) : void 0;
        t ? (this.GetItem(9)
            .SetUIActive(t.GetIsLock()), this.GetItem(10)
            .SetUIActive(t.GetIsDeprecated())) : (this.GetItem(9)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!1))
    }
}
exports.VisionRecoverySlotItem = VisionRecoverySlotItem;
//# sourceMappingURL=VisionRecoverySlotItem.js.map
