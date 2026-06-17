"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossHandBookTitleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerBossHandBookTitleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickToggleBack = void 0, this.ezg = void 0, this.N8e = () => {
            this.OnClickToggleBack?.(this.ezg, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    Refresh(e, t, i) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(e);
        e && (this.ezg = e, this.SetTextureByPath(e.SmallIconHandBook, this.GetTexture(1)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), e.Name))
    }
    OnSelected(e) {
        this.N8e()
    }
}
exports.WheelTowerBossHandBookTitleItem = WheelTowerBossHandBookTitleItem;
//# sourceMappingURL=WheelTowerBossHandBookTitleItem.js.map
