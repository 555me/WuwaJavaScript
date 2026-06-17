"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefensePlayerMarkItem = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil"),
    TrapDefenseMarkItem_1 = require("./TrapDefenseMarkItem");
class TrapDefensePlayerMarkItem extends TrapDefenseMarkItem_1.TrapDefenseMarkItem {
    OnInitialize() {}
    get MarkType() {
        return 1
    }
    get WorldPosition() {
        return GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation() ?? Vector_1.Vector
            .ZeroVectorProxy
    }
}
exports.TrapDefensePlayerMarkItem = TrapDefensePlayerMarkItem;
//# sourceMappingURL=TrapDefensePlayerMarkItem.js.map
