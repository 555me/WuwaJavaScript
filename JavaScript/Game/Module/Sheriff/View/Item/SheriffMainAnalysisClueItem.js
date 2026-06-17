"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffMainAnalysisClueItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class SheriffMainAnalysisClueItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .SetActive(!1), this.GetButton(4)
            .RootUIComp.SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1)
    }
    Refresh(e) {
        this.SetUiActive(void 0 !== e), void 0 !== e && (e = ConfigManager_1.ConfigManager.SheriffConfig
            .GetClueConfigById(e), this.GetText(1)
            .ShowTextNew(e.Name), this.SetTextureByPath(e.Icon, this.GetTexture(2)))
    }
}
exports.SheriffMainAnalysisClueItem = SheriffMainAnalysisClueItem;
//# sourceMappingURL=SheriffMainAnalysisClueItem.js.map
