"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageNumber = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ServerStorageUtil_1 = require("../ServerStorageUtil"),
    ServerStorageValueEntry_1 = require("./ServerStorageValueEntry");
class ServerStorageNumber extends ServerStorageValueEntry_1.ServerStorageValueEntry {
    Serialize(e) {
        e.ejg ? this.Data = e.ejg.R5n : Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageNumber Serialize error, Proto_IntData is null", ["key", this.Key], ["info", e])
    }
    Deserialize() {
        var e;
        if (this.Data) return (e = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key)).ejg = {
            R5n: this.Data
        }, e;
        Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageNumber Deserialize error, Data is null", ["key", this.Key])
    }
}
exports.ServerStorageNumber = ServerStorageNumber;
//# sourceMappingURL=ServerStorageNumber.js.map