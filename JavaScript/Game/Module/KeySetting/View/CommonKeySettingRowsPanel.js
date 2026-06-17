"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonKeySettingRowsPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    KeySettingRowBaseItem_1 = require("../../Menu/KeySettingsView/KeySettingRowBaseItem"),
    DynScrollView_1 = require("../../Util/ScrollView/DynScrollView"),
    CommonKeySettingRowContainerItem_1 = require("./CommonKeySettingRowContainerItem");
class CommonKeySettingRowsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.EPi = void 0, this.MPi = void 0, this.LSi = (e, t, i) => {
            return new CommonKeySettingRowContainerItem_1.CommonKeySettingRowContainerItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIDynScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.EPi = new KeySettingRowBaseItem_1.KeySettingRowBaseItem, this.MPi = new DynScrollView_1
            .DynamicScrollView(this.GetUIDynScrollViewComponent(0), this.GetItem(1), this.EPi, this.LSi),
            await this.MPi.Init()
    }
    Refresh(e, t) {
        for (const i of e) i.IsExpandDetail = !1;
        this.MPi?.RefreshByData(e)
    }
    StopScroll() {
        this.GetUIDynScrollViewComponent(0)
            .StopMovement()
    }
}
exports.CommonKeySettingRowsPanel = CommonKeySettingRowsPanel;
//# sourceMappingURL=CommonKeySettingRowsPanel.js.map
