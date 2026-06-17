"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ServerStorageContainerEntry = void 0;
const ServerStorageEntryBase_1 = require("./ServerStorageEntryBase");
class ServerStorageContainerEntry extends ServerStorageEntryBase_1.ServerStorageEntryBase
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0
    }
    GetContainer()
    {

        return this.Pe || (this.Pe = this.CreateContainer());
        this.Pe
    }
}
exports.ServerStorageContainerEntry = ServerStorageContainerEntry;
//# sourceMappingURL=ServerStorageContainerEntry.js.map
