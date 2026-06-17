"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSubDungeonItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchSubDungeonItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite]
        ]
    }
    Refresh(e, t, r) {
        this.GetSprite(3)
            ?.SetUIActive(0 !== r), this.GetSprite(0)
            ?.SetUIActive(e.IsFinished), this.GetSprite(2)
            ?.SetUIActive(e.IsFinished && 0 !== r), this.GetSprite(1)
            ?.SetUIActive(!e.IsUnLock)
    }
}
exports.FloroRanchSubDungeonItem = FloroRanchSubDungeonItem;
//# sourceMappingURL=FloroRanchSubDungeonItem.js.map
