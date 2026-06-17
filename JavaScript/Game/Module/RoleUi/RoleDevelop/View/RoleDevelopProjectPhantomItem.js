"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectPhantomItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PhantomUtil_1 = require("../../../Phantom/PhantomUtil"),
    VisionFetterSuitItem_1 = require("../../../Phantom/Vision/View/VisionFetterSuitItem");
class RoleDevelopProjectPhantomItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CVp = void 0, this.pVp = 0, this.bxt = void 0, this.Xy = 0, this.cLd = () => {
            var e, t;
            this.CVp && (e = this.CVp.GetId(), ModelManager_1.ModelManager.PhantomBattleModel
                .CurrentEquipmentSelectIndex = this.Xy, t = ControllerHolder_1.ControllerHolder
                .PhantomBattleController.GetEquipByIndex(e, this.Xy), ModelManager_1.ModelManager
                .PhantomBattleModel.CurrentSelectUniqueId = t, PhantomUtil_1.PhantomUtil
                .OpenVisionEquipmentView(e, this.Xy))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.cLd]
        ]
    }
    async OnBeforeStartAsync() {
        this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem, await this.bxt.CreateThenShowByActorAsync(
            this.GetItem(5)
            .GetOwner())
    }
    Refresh(e, t, i) {
        this.CVp = e, this.pVp = t, this.Xy = i;
        e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(this.pVp);
        e ? (this.GetItem(8)
            .SetUIActive(!0), this.GetItem(9)
            .SetUIActive(!1), this.bxt.Update(e.GetFetterGroupConfig()), t = ConfigManager_1.ConfigManager
            .InventoryConfig.GetItemConfigData(e.GetConfigId(!0)), this.SetTextureByPath(t.Icon, this
                .GetTexture(1)), i = e.GetQuality(), this.SetSpriteByPath(ConfigManager_1.ConfigManager
                .PhantomBattleConfig.GetPhantomQualityBgSprite(i), this.GetSprite(2), !1), this.GetText(4)
            .SetText(e.GetCost()
                .toString()), this.GetText(7)
            .SetText("+" + e.GetPhantomLevel()
                .toString())) : (this.GetItem(8)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!0))
    }
}
exports.RoleDevelopProjectPhantomItem = RoleDevelopProjectPhantomItem;
//# sourceMappingURL=RoleDevelopProjectPhantomItem.js.map
