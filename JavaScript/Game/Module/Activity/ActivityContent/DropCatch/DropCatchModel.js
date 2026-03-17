"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchModel = void 0;
const ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
class DropCatchModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.quC = new Map
    }
    AddGameplayScoreRecord(e, r) {
        this.quC.set(e, r)
    }
    GetGameplayScoreRecord(e) {
        return this.quC.get(e) ?? 0
    }
    OnClear() {
        return this.quC.clear(), !0
    }
}
exports.DropCatchModel = DropCatchModel;
//# sourceMappingURL=DropCatchModel.js.map