"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ServerStorageEntryBase = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../Manager/ModelManager");
class ServerStorageEntryBase
{

    constructor(e)
    {

        this.Key = Protocol_1.Aki.Protocol.Wjg.Proto_Default;
        this.Key = e
    }
    MarkDirty()
    {

        ModelManager_1.ModelManager.ServerStorageModel.MarkDirty(this.Key)
    }
}
exports.ServerStorageEntryBase = ServerStorageEntryBase;
//# sourceMappingURL=ServerStorageEntryBase.js.map
