"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequentialRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class SequentialRoundStepExecutor {
    constructor(t, o, e, i) {
        this.ZB0 = t, this.ek0 = o, this.tk0 = e, this.w00 = i
    }
    async Execute(t, o, e) {
        var i = this.ZB0(t);
        if (i) {
            for (const s of o) {
                if (this.ek0() !== e) return void this.tk0();
                if (i.includes(s) && (this.tk0(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "开始行动", [
                        "type", s.Type
                    ], ["id", s.Id]), await s.ExecuteAction(), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "WuWaGo", 18, "结束行动", ["type", s.Type], ["id", s.Id]), this.w00(e))) return void this.tk0()
            }
            this.tk0()
        }
    }
}
exports.SequentialRoundStepExecutor = SequentialRoundStepExecutor;
//# sourceMappingURL=SequentialRoundStepExecutor.js.map
