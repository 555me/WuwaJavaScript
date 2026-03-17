"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographTab = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PhotographTab extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem]
        ]
    }
    OnBeforeShow() {
        this.RefreshRedDot()
    }
    RefreshRedDot() {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(21);
        this.GetItem(1)?.SetUIActive(e.Get() ?? !0)
    }
}
exports.PhotographTab = PhotographTab;
//# sourceMappingURL=PhotographTab.js.map