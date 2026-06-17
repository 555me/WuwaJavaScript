"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageUtil = void 0;
const Log_1 = require("../../Core/Common/Log"),
    LocalStorage_1 = require("../Common/LocalStorage"),
    ModelManager_1 = require("../Manager/ModelManager"),
    ServerStorageBoolean_1 = require("./Container/ServerStorageBoolean"),
    ServerStorageLong_1 = require("./Container/ServerStorageLong"),
    ServerStorageNumber_1 = require("./Container/ServerStorageNumber"),
    ServerStorageSet_1 = require("./Container/ServerStorageSet"),
    ServerStorageString_1 = require("./Container/ServerStorageString");
class ServerStorageUtil {
    static CreateDefaultStorageInfo(e) {
        return {
            Rjg: e,
            bjg: void 0,
            Ljg: void 0,
            wjg: void 0,
            Pjg: void 0,
            Ajg: void 0,
            Djg: void 0,
            Ujg: void 0,
            xjg: void 0,
            Bjg: void 0
        }
    }
    static OverrideLocalNumberToServerNumber(e, r) {
        var o, a = ModelManager_1.ModelManager.ServerStorageModel.Get(r);
        return a instanceof ServerStorageNumber_1.ServerStorageNumber ? void 0 === a.Get() && void 0 !== (o =
            LocalStorage_1.LocalStorage.GetPlayer(e)) && ("number" != typeof o ? (Log_1.Log.CheckError() &&
            Log_1.Log.Error("ServerStorage", 58, "LocalStorage number type mismatch", ["localKey", e], [
                "value", o
            ]), !1) : (a.Set(o), !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorage number type mismatch", ["serverKey", r], ["value", a]), !1)
    }
    static OverrideLocalNumberToServerLong(e, r) {
        var o, a = ModelManager_1.ModelManager.ServerStorageModel.Get(r);
        return a instanceof ServerStorageLong_1.ServerStorageLong ? void 0 === a.Get() && void 0 !== (o =
            LocalStorage_1.LocalStorage.GetPlayer(e)) && ("number" != typeof o ? (Log_1.Log.CheckError() &&
            Log_1.Log.Error("ServerStorage", 58, "LocalStorage long type mismatch", ["localKey", e], [
                "value", o
            ]), !1) : (a.Set(o), !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorage long type mismatch", ["serverKey", r], ["value", a]), !1)
    }
    static OverrideLocalStringToServerString(e, r) {
        var o, a = ModelManager_1.ModelManager.ServerStorageModel.Get(r);
        return a instanceof ServerStorageString_1.ServerStorageString ? void 0 === a.Get() && void 0 !== (o =
            LocalStorage_1.LocalStorage.GetPlayer(e)) && ("string" != typeof o && Log_1.Log.CheckError() &&
            Log_1.Log.Error("ServerStorage", 58, "LocalStorage string type mismatch", ["localKey", e], ["value",
                o
            ]), a.Set(o), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorage string type mismatch", ["serverKey", r], ["value", a]), !1)
    }
    static OverrideLocalBooleanToServerBoolean(e, r) {
        var o, a = ModelManager_1.ModelManager.ServerStorageModel.Get(r);
        return a instanceof ServerStorageBoolean_1.ServerStorageBoolean ? void 0 === a.Get() && void 0 !== (o =
            LocalStorage_1.LocalStorage.GetPlayer(e)) && ("boolean" != typeof o ? (Log_1.Log.CheckError() &&
            Log_1.Log.Error("ServerStorage", 58, "LocalStorage boolean type mismatch", ["localKey", e], [
                "value", o
            ]), !1) : (a.Set(o), !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "ServerStorage boolean type mismatch", ["serverKey", r], ["value", a]), !1)
    }
    static OverrideLocalListToServerSet(e, r) {
        var o = LocalStorage_1.LocalStorage.GetPlayer(e);
        if (void 0 === o) return !1;
        if (!Array.isArray(o) || !o.every(e => "number" == typeof e)) return Log_1.Log.CheckError() && Log_1.Log
            .Error("ServerStorage", 58, "LocalStorage set type mismatch", ["localKey", e], ["value", o]), !1;
        var a = ModelManager_1.ModelManager.ServerStorageModel.Get(r);
        if (!(a instanceof ServerStorageSet_1.ServerStorageSet)) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "ServerStorage", 58, "ServerStorage set type mismatch", ["serverKey", r], ["value", a]), !1;
        for (const t of o) a.Has(t) || a.Add(t);
        return !0
    }
    static OverrideLocalBooleanMapToServerSet(e, r) {
        e = LocalStorage_1.LocalStorage.GetPlayer(e);
        if (void 0 === e) return !1;
        var o, a = ModelManager_1.ModelManager.ServerStorageModel.Get(r);
        if (!(a instanceof ServerStorageSet_1.ServerStorageSet)) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "ServerStorage", 58, "ServerStorage set type mismatch", ["serverKey", r], ["value", a]), !1;
        for ([o] of e) a.Has(o) || a.Add(o);
        return !0
    }
}
exports.ServerStorageUtil = ServerStorageUtil;
//# sourceMappingURL=ServerStorageUtil.js.map
