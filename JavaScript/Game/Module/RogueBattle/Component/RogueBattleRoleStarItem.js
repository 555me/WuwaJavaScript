"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleRoleStarItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class RogueBattleRoleStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetSprite(0)
            .SetUIActive(!0)
    }
    Refresh(t, e, r) {
        this.GetSprite(1)
            .SetUIActive(1 === t), this.GetSprite(2)
            .SetUIActive(2 === t), this.GetItem(3)
            .SetUIActive(1 === t), this.GetItem(4)
            .SetUIActive(2 === t)
    }
}
exports.RogueBattleRoleStarItem = RogueBattleRoleStarItem;
//# sourceMappingURL=RogueBattleRoleStarItem.js.map
