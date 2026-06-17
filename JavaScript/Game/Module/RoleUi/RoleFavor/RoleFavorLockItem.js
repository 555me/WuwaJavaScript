"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleFavorLockItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class RoleFavorLockItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.huo = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    Refresh(t, e, s) {
        this.huo = t, this.Og()
    }
    Og() {
        var t, e;
        this.huo && (t = this.huo.Desc, e = this.huo.IsLock, this.GetText(3)
            .SetText(t), this.GetText(2)
            .SetText(t), this.GetItem(1)
            .SetUIActive(e), this.GetItem(0)
            .SetUIActive(!e))
    }
    OnBeforeDestroy() {
        this.huo = void 0
    }
}
exports.RoleFavorLockItem = RoleFavorLockItem;
//# sourceMappingURL=RoleFavorLockItem.js.map
