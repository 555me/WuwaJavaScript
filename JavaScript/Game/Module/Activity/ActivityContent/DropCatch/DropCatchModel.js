"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchModel = void 0;
const ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
class DropCatchModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.edC = new Map
    }
    AddGameplayScoreRecord(e, r) {
        this.edC.set(e, r)
    }
    GetGameplayScoreRecord(e) {
        return this.edC.get(e) ?? 0
    }
    OnClear() {
        return this.edC.clear(), !0
    }
}
exports.DropCatchModel = DropCatchModel;
//# sourceMappingURL=DropCatchModel.js.map