"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageEntryBase = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
class ServerStorageEntryBase {
    constructor(e) {
        this.Key = 0, this.Key = e
    }
    MarkDirty() {
        ModelManager_1.ModelManager.ServerStorageModel.MarkDirty(this.Key)
    }
}
exports.ServerStorageEntryBase = ServerStorageEntryBase;
//# sourceMappingURL=ServerStorageEntryBase.js.map