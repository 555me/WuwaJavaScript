"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageSet = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ServerStorageUtil_1 = require("../ServerStorageUtil"),
    ServerStorageContainerEntry_1 = require("./ServerStorageContainerEntry");
class ServerStorageSet extends ServerStorageContainerEntry_1.ServerStorageContainerEntry {
    CreateContainer() {
        return new Set
    }
    Serialize(e) {
        if (e.Ajg) {
            var r = this.GetContainer();
            r.clear();
            for (const t of e.Ajg.R5n) r.add(t)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorageSet Serialize error, Proto_SetData is null", ["key", this.Key], ["info", e])
    }
    Deserialize() {
        var e = this.GetContainer(),
            r = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key);
        return r.Ajg = {
            R5n: [...e]
        }, r
    }
    Add(e) {
        this.Has(e) || (this.GetContainer()
            .add(e), this.MarkDirty())
    }
    Remove(e) {
        this.Has(e) && (this.GetContainer()
            .delete(e), this.MarkDirty())
    }
    Has(e) {
        return this.GetContainer()
            .has(e)
    }
    Size() {
        return this.GetContainer()
            .size
    }
    Overwrite(e) {
        var r = this.GetContainer();
        r.clear();
        for (const t of e) r.add(t);
        this.MarkDirty()
    }
}
exports.ServerStorageSet = ServerStorageSet;
//# sourceMappingURL=ServerStorageSet.js.map
