"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ModelManagerBase = void 0;
const Log_1 = require("../Common/Log");
class ModelManagerBase {
    constructor() {}
    static Add(o) {
        this.MK.push(o)
    }
    static Init() {
        for (const r of this.MK) try {
            if (!r.Init()) return Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 1,
                "模块初始化失败，请往上查看具体出错模块日志解决问题", ["model", r.constructor.name]), !1
        } catch (o) {
            return o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 1,
                "模块初始化执行异常", o, ["error", o.message], ["model", r.constructor.name]) : Log_1.Log
            .CheckError() && Log_1.Log.Error("UiCore", 1, "模块初始化执行异常", ["error", o], ["model", r.constructor
                .name
            ]), !1
        }
        return !0
    }
    static Clear() {
        let r = !0;
        for (const e of this.MK) try {
            e.Clear() || (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 63, "模块清理失败，请往上查看具体出错模块日志解决问题", [
                "model", e.constructor.name
            ]), r = !1)
        } catch (o) {
            o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 63, "模块清理执行异常", o,
                    ["error", o.message], ["model", e.constructor.name]) : Log_1.Log.CheckError() && Log_1.Log
                .Error("UiCore", 63, "模块清理执行异常", ["error", o], ["model", e.constructor.name]), r = !1
        }
        return this.MK.length = 0, r
    }
    static LeaveLevel() {
        for (const o of this.MK)
            if (!o.LeaveLevel()) return Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 1,
                "模块系统退出关卡失败，请往上查看具体出错模块日志解决问题", ["model", o.constructor.name]), !1;
        return !!this.OnLeaveLevel() || (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 1,
            "模块系统退出关卡失败，请往上查看具体出错模块日志解决问题"), !1)
    }
    static ChangeMode() {
        for (const o of this.MK)
            if (!o.ChangeMode()) return Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 3,
                "模块系统退出模式失败，请往上查看具体出错模块日志解决问题", ["model", o.constructor.name]), !1;
        return !!this.OnChangeMode() || (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 3,
            "模块系统退出模式失败，请往上查看具体出错模块日志解决问题"), !1)
    }
    static OnInit() {
        return !0
    }
    static OnClear() {
        return !0
    }
    static OnLeaveLevel() {
        return !0
    }
    static OnChangeMode() {
        return !0
    }
}(exports.ModelManagerBase = ModelManagerBase)
.MK = [];
//# sourceMappingURL=ModelManagerBase.js.map
