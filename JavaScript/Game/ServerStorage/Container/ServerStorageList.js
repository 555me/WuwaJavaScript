"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageList = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ServerStorageUtil_1 = require("../ServerStorageUtil"),
    ServerStorageContainerEntry_1 = require("./ServerStorageContainerEntry");
class ServerStorageList extends ServerStorageContainerEntry_1.ServerStorageContainerEntry {
    CreateContainer() {
        return []
    }
    Serialize(e) {
        var r;
        e.Pjg ? ((r = this.GetContainer())
            .length = 0, r.push(...e.Pjg.R5n)) : Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage",
            58, "ServerStorageList Serialize error, Proto_ListData is null", ["key", this.Key], ["info", e])
    }
    Deserialize() {
        var e = this.GetContainer(),
            r = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key);
        return r.Pjg = {
            R5n: e
        }, r
    }
    Add(e) {
        this.Has(e) || (this.GetContainer()
            .push(e), this.MarkDirty())
    }
    Remove(e) {
        var r = this.GetContainer(),
            e = r.indexOf(e); - 1 !== e && (r.splice(e, 1), this.MarkDirty())
    }
    Has(e) {
        return this.GetContainer()
            .includes(e)
    }
    Size() {
        return this.GetContainer()
            .length
    }
}
exports.ServerStorageList = ServerStorageList;
//# sourceMappingURL=ServerStorageList.js.map
