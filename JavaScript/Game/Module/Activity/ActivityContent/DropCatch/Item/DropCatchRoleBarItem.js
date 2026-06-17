"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRoleBarItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class DropCatchRoleBarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
}
exports.DropCatchRoleBarItem = DropCatchRoleBarItem;
//# sourceMappingURL=DropCatchRoleBarItem.js.map
