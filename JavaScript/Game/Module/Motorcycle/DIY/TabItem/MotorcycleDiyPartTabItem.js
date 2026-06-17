"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.MotorcycleDiyPartTabItemData = exports.MotorcycleDiyEditPartTabItem = exports.MotorcycleDiyPartTabItem =
    void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    CommonTabItemBase_1 = require("../../../Common/TabComponent/TabItem/CommonTabItemBase");
class MotorcycleDiyPartTabItem extends CommonTabItemBase_1.CommonTabItemBase {
    constructor() {
        super(...arguments), this.l4e = void 0, this.PEg = 0, this.AEg = void 0, this.DEg = 0, this.kqe = t => {
            var e = 1 === t;
            this.y6f(1 === t), e && this.SelectedCallBack?.(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIExtendToggle],
            [0, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.kqe]
        ]
    }
    OnRefresh(t, e, i) {
        var o = t.OutlookType,
            s = t.PartId;
        let r = void 0;
        2 === o ? r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(s) : 3 === o && (
                r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(s)), r && this
            .SetTextureByPath(r.Icon, this.GetTexture(0)), this.GetItem(4)
            .SetUIActive(t.IsShowLine), this.SetPresetRedDotVisible(!1)
    }
    OnUpdateTabIcon(t) {}
    OnSetToggleState(t, e) {
        this.GetExtendToggle(1)
            .SetToggleStateForce(t, e), this.y6f(1 === t)
    }
    GetTabToggle() {
        return this.GetExtendToggle(1)
    }
    y6f(t) {
        var e = this.CurrentData,
            i = e.OutlookType,
            e = e.PartId;
        let o = void 0;
        2 === i ? o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(e) : 3 === i && (
            o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(e)), o && (i = t ?
            o.IconSelect : o.Icon, this.SetTextureByPath(i, this.GetTexture(0)))
    }
    BindRedDot(t, e) {
        this.UnBindRedDot();
        var i = this.GetItem(3);
        this.l4e = t, this.PEg = e, RedDotController_1.RedDotController.BindRedDot(t, i, void 0, e)
    }
    UnBindRedDot() {
        this.l4e && (RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, this.GetItem(3), this.PEg),
            this.l4e = void 0, this.PEg = 0)
    }
    BindPreviewRedDot(t, e) {
        this.UnBindPreviewRedDot();
        var i = this.GetItem(5);
        this.AEg = t, this.DEg = e, RedDotController_1.RedDotController.BindRedDot(t, i, void 0, e)
    }
    UnBindPreviewRedDot() {
        this.AEg && (RedDotController_1.RedDotController.UnBindGivenUi(this.AEg, this.GetItem(5), this.DEg),
            this.AEg = void 0, this.DEg = 0)
    }
    SetPreviewRedDotVisible(t) {
        this.GetItem(5)
            .SetUIActive(t)
    }
    SetPresetRedDotVisible(t) {
        this.GetItem(6)
            .SetUIActive(t)
    }
}
class MotorcycleDiyEditPartTabItem extends(exports.MotorcycleDiyPartTabItem = MotorcycleDiyPartTabItem) {
    OnRefresh(t, e, i) {
        super.OnRefresh(t, e, i), this.SetPreviewRedDotVisible(!1)
    }
}
exports.MotorcycleDiyEditPartTabItem = MotorcycleDiyEditPartTabItem;
class MotorcycleDiyPartTabItemData extends CommonTabItemBase_1.CommonTabItemData {
    constructor() {
        super(...arguments), this.OutlookType = 0, this.PartId = 0, this.IsShowLine = !0
    }
}
exports.MotorcycleDiyPartTabItemData = MotorcycleDiyPartTabItemData;
//# sourceMappingURL=MotorcycleDiyPartTabItem.js.map
