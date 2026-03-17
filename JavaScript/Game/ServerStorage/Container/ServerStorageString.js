"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageString = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ServerStorageUtil_1 = require("../ServerStorageUtil"),
    ServerStorageValueEntry_1 = require("./ServerStorageValueEntry");
class ServerStorageString extends ServerStorageValueEntry_1.ServerStorageValueEntry {
    Serialize(e) {
        e.ijg ? this.Data = e.ijg.R5n : Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageString Serialize error, Proto_StringData is null", ["key", this.Key], ["info", e])
    }
    Deserialize() {
        var e;
        if (this.Data) return (e = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key)).ijg = {
            R5n: this.Data
        }, e;
        Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageString Deserialize error, Data is null", ["key", this.Key])
    }
}
exports.ServerStorageString = ServerStorageString;
//# sourceMappingURL=ServerStorageString.js.map