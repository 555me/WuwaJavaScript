"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiAsyncTaskManager = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    UiAsyncTaskQueue_1 = require("./UiAsyncTaskQueue");
class UiAsyncTaskManager {
    constructor(s = !1) {
        this.ShowLogInfo = s, this.Rk_ = void 0
    }
    async RunTask(s) {
        this.Rk_ || (this.Rk_ = new Map);
        var e = s.Name;
        let i = this.Rk_.get(e);
        return i || ((i = new UiAsyncTaskQueue_1.UiAsyncTaskQueue)
                .RunAfterCallback = this.gjd.bind(this), this.Rk_.set(e, i)), i.EnQueue(s), i.ProcessQueue(),
            await s.Promise
    }
    CancelAllTask() {
        if (this.Rk_ && 0 !== this.Rk_.size) {
            for (const s of this.Rk_.values()) s.Cancel();
            this.Rk_.clear()
        }
    }
    CancelPendingByName(s) {
        this.Rk_?.get(s)
            ?.CancelPending()
    }
    gjd() {}
}
exports.UiAsyncTaskManager = UiAsyncTaskManager;
//# sourceMappingURL=UiAsyncTaskManager.js.map
