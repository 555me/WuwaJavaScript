"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerTabItemData = exports.MotorcycleDiyStickerTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CommonTabItemBase_1 = require("../../../Common/TabComponent/TabItem/CommonTabItemBase"),
    RedDotController_1 = require("../../../../RedDot/RedDotController");
class MotorcycleDiyStickerTabItem extends CommonTabItemBase_1.CommonTabItemBase {
    constructor() {
        super(...arguments), this.l4e = void 0, this.SHf = 0, this.kqe = t => {
            var e = 1 === t;
            this.hGf(1 === t), e && this.SelectedCallBack?.(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIExtendToggle],
            [0, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.kqe]
        ]
    }
    OnRefresh(t, e, o) {
        t = t.StickerPart, t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(t);
        t && this.SetTextureByPath(t.Icon, this.GetTexture(0))
    }
    OnUpdateTabIcon(t) {}
    OnSetToggleState(t, e) {
        this.GetExtendToggle(1)
            .SetToggleStateForce(t, e), this.hGf(1 === t)
    }
    GetTabToggle() {
        return this.GetExtendToggle(1)
    }
    hGf(t) {
        var e = this.CurrentData,
            e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(e.StickerPart);
        e && (t = t ? e.IconSelect : e.Icon, this.SetTextureByPath(t, this.GetTexture(0)))
    }
    BindRedDot(t, e) {
        this.UnBindRedDot();
        var o = this.GetItem(3);
        this.l4e = t, this.SHf = e, RedDotController_1.RedDotController.BindRedDot(t, o, void 0, e)
    }
    UnBindRedDot() {
        this.l4e && (RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, this.GetItem(3), this.SHf),
            this.l4e = void 0, this.SHf = 0)
    }
}
exports.MotorcycleDiyStickerTabItem = MotorcycleDiyStickerTabItem;
class MotorcycleDiyStickerTabItemData extends CommonTabItemBase_1.CommonTabItemData {
    constructor() {
        super(...arguments), this.StickerPart = 0
    }
}
exports.MotorcycleDiyStickerTabItemData = MotorcycleDiyStickerTabItemData;
//# sourceMappingURL=MotorcycleDiyStickerTabItem.js.map
