"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageBoolean = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ServerStorageUtil_1 = require("../ServerStorageUtil"),
    ServerStorageValueEntry_1 = require("./ServerStorageValueEntry");
class ServerStorageBoolean extends ServerStorageValueEntry_1.ServerStorageValueEntry {
    Serialize(e) {
        e.Djg ? this.Data = e.Djg.R5n : Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorageBoolean Serialize error, Proto_BoolData is null", ["key", this.Key], ["info", e])
    }
    Deserialize() {
        var e;
        if (void 0 !== this.Data) return (e = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(
                this.Key))
            .Djg = {
                R5n: this.Data
            }, e;
        Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorageBoolean Deserialize error, Data is null", ["key", this.Key])
    }
}
exports.ServerStorageBoolean = ServerStorageBoolean;
//# sourceMappingURL=ServerStorageBoolean.js.map
