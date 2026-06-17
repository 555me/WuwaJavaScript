"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ServerStorageValueEntry = void 0;
const ServerStorageEntryBase_1 = require("./ServerStorageEntryBase");
class ServerStorageValueEntry extends ServerStorageEntryBase_1.ServerStorageEntryBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0
    }
    Set(e)
    {

        this.Data !== e && (this.Data = e; this.MarkDirty())
    }
    Get()
    {

        return this.Data
    }
}
exports.ServerStorageValueEntry = ServerStorageValueEntry;
//# sourceMappingURL=ServerStorageValueEntry.js.map
