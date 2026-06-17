"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBuffItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerBuffItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yrf = () => {
            this.Srf()
        }, this.s8c = () => {
            this.Srf()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.yrf],
            [1, this.s8c]
        ]
    }
    Refresh(e) {
        var i = 0 < e;
        this.GetButton(1)
            ?.RootUIComp.SetUIActive(i), this.GetButton(0)
            ?.RootUIComp.SetUIActive(!i), i && (i = ConfigManager_1.ConfigManager.WheelTowerConfig
                .GetBuffConfigById(e), this.GetText(3)
                ?.ShowTextNew(i.Name), this.SetTextureShowUntilLoaded(i.Icon, this.GetTexture(2)), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(4), i.Desc, ...i.DescParam))
    }
    Srf() {
        UiManager_1.UiManager.OpenView("WheelTowerBuffSelectView")
    }
}
exports.WheelTowerBuffItem = WheelTowerBuffItem;
//# sourceMappingURL=WheelTowerBuffItem.js.map
