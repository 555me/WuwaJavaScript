"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageLong = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ServerStorageUtil_1 = require("../ServerStorageUtil"),
    ServerStorageValueEntry_1 = require("./ServerStorageValueEntry");
class ServerStorageLong extends ServerStorageValueEntry_1.ServerStorageValueEntry {
    Serialize(e) {
        e.xjg ? this.Data = Number(MathUtils_1.MathUtils.LongToBigInt(e.xjg.R5n)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("ServerStorage", 58, "ServerStorageLong Serialize error, Proto_LongData is null", [
                "key", this.Key
            ], ["info", e])
    }
    Deserialize() {
        var e;
        if (this.Data) return (e = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key))
            .xjg = {
                R5n: this.Data
            }, e;
        Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorageLong Deserialize error, Data is null", ["key", this.Key])
    }
}
exports.ServerStorageLong = ServerStorageLong;
//# sourceMappingURL=ServerStorageLong.js.map
