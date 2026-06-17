"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeSwitchItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class MotorcycleTechTreeSwitchItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickToggleBack = void 0, this.zwg = 0, this.Jwg = 0, this.jbe = () => {
            this.zwg && this.OnClickToggleBack?.(this.zwg, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    OnStart() {
        this.Jwg = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType(), this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
    Refresh(t, e, i) {
        var r = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(t);
        r && (this.zwg = t, this.SetTextureByPath(r.Icon512, this.GetTexture(1)), this.GetItem(2)
            .SetUIActive(t === this.Jwg), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.Name))
    }
    OnSelected(t) {
        this.jbe()
    }
}
exports.MotorcycleTechTreeSwitchItem = MotorcycleTechTreeSwitchItem;
//# sourceMappingURL=MotorcycleTechTreeSwitchItem.js.map
