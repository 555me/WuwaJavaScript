"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageModel = void 0;
const Log_1 = require("../../Core/Common/Log"),
    ModelBase_1 = require("../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ServerStorageDefine_1 = require("./ServerStorageDefine");
class ServerStorageModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ve = new Map, this.v$g = new Set, this.EH1 = void 0, this.y$g = e => {
            this.suC(), this.EH1 = void 0
        }
    }
    S$g(e) {
        var r;
        return this.ve.has(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
            "Container is already created", ["key", e]), this.ve.get(e)) : (r = ServerStorageDefine_1
            .serverStorageEntryRegistry[e]) ? (r = new r(e), this.ve.set(e, r), r) : void(Log_1.Log
            .CheckError() && Log_1.Log.Error("ServerStorage", 58, "EClientStorageSystemIdType Unregister", [
                "key", e
            ]))
    }
    InitStorageInfo(e) {
        this.ve.clear();
        for (const o of e) {
            var r = this.Get(o.Rjg);
            void 0 === r ? Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
                "Container is undefined", ["key", o.Rjg]) : (r.Serialize(o), this.ve.set(o.Rjg, r))
        }
    }
    Get(e) {
        var r = this.ve.get(e);
        return void 0 === r ? this.S$g(e) : r
    }
    MarkDirty(e) {
        this.v$g.add(e), void 0 === this.EH1 && (this.EH1 = TimerSystem_1.RealTimeTimerSystem.Delay(this.y$g,
            ServerStorageDefine_1.SERVER_STORAGE_SAVE_DELAY))
    }
    OnClear() {
        return void 0 !== this.EH1 && (TimerSystem_1.RealTimeTimerSystem.Remove(this.EH1), this.suC(), this
            .EH1 = void 0), !0
    }
    suC() {
        if (!(this.v$g.size <= 0)) {
            var e = [];
            for (const o of this.v$g) {
                var r = this.ve.get(o);
                void 0 === r ? Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58,
                        "Container is undefined", ["key", o]) : void 0 === (r = r.Deserialize()) ? Log_1.Log
                    .CheckError() && Log_1.Log.Error("ServerStorage", 58, "Deserialize Info is undefined", [
                        "key", o
                    ]) : e.push(r)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("ServerStorage", 58, "SaveDirtyCache", ["StorageInfo", e]),
                ControllerHolder_1.ControllerHolder.ServerStorageController.SendStorageInfoUpdateRequest(e),
                this.v$g.clear()
        }
    }
}
exports.ServerStorageModel = ServerStorageModel;
//# sourceMappingURL=ServerStorageModel.js.map
