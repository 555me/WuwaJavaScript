"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaLog = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    QtaDefine_1 = require("./QtaDefine");
class QtaLog {
    static A5(e, o, t, r, a) {
        var s = o?.QtaId ?? 0,
            _ = o?.HandleId ?? 0,
            i = o?.Source ?? 0,
            c = QtaDefine_1.descQtaState.get(o?.State ?? 0) ?? 0,
            o = o?.PendingResultType ?? 0,
            g = `[qta:${s}|hd:${_}|src:${i}|ste:${c}|ret:(${o})${QtaDefine_1.descQtaResult.get(o)??0}] ` + t;
        switch (e) {
            case 0:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 96, g, ...r);
                break;
            case 1:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, g, ...r);
                break;
            case 2:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, g, ...r);
                break;
            case 3:
                a ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 96, g, a, ...r) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("Battle", 96, g, ...r)
        }
    }
    static Info(e, o, ...t) {
        this.A5(0, e, o, t)
    }
    static Error(e, o, ...t) {
        this.A5(3, e, o, t)
    }
}
exports.QtaLog = QtaLog;
//# sourceMappingURL=QtaLog.js.map
