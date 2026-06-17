"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsPreviewViewOrganItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RacingBetsPreviewViewOrganItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Id = 0, this.OnToggleCallBack = void 0, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex, this.Id)
        }
    }
    OnStart() {
        this.GetExtendToggle(0)
            .bLockStateOnSelect = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, i) {
        this.Id = t;
        t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(this.Id);
        this.SetTextureByPath(t.IconPath, this.GetTexture(1))
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
    OnSelected(t) {
        this.SetToggleState(!0)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
}
exports.RacingBetsPreviewViewOrganItem = RacingBetsPreviewViewOrganItem;
//# sourceMappingURL=RacingBetsPreviewViewOrganItem.js.map
