"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoWeaponTagItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class KurotatoWeaponTagItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.adC = void 0, this.hdC = t => {
            this.adC?.(this.Pe, t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [2, this.hdC]
        ]
    }
    Refresh(t, e, r) {
        this.Pe = t;
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponBuildById(t.BuildId);
        this.GetText(1).ShowTextNew(t.Name)
    }
    SetClickCb(t) {
        this.adC = t
    }
}
exports.KurotatoWeaponTagItem = KurotatoWeaponTagItem;
//# sourceMappingURL=KurotatoWeaponTagItem.js.map