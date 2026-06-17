"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.QtaActionNames = exports.QtaViewHandler = exports.descQtaExternalReason = exports.descQtaResult =
    exports.descQtaState = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ConfigCommon_1 = require("../../../Core/Config/ConfigCommon"),
    QteInputActionMappingAll_1 = require("../../../Core/Define/ConfigQuery/QteInputActionMappingAll");
exports.descQtaState = new Map([
    [0, "0"],
    [1, "PendingEnd"],
    [2, "PendingSuccess"],
    [3, "Ended"],
    [4, "Invalid"]
]), exports.descQtaResult = new Map([
    [0, "0"],
    [1, "Success"],
    [2, "Fail"],
    [3, "Timeout"],
    [4, "DeactiveConditionMet"]
]), exports.descQtaExternalReason = new Map([
    [0, "def"],
    [1, "AnsEnd"]
]);
class QtaViewHandler {
    constructor(t) {
        this.mh0 = 0, this.QtaViewParam = void 0, t && t.QtaHandleId || Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Camera", 96, "QtaViewParam:参数无效"), this.QtaViewParam = t
    }
    SetResult(t) {
        this.mh0 = t
    }
    Finish() {
        this.QtaViewParam && this.QtaViewParam.FinishCallback?.(this.QtaViewParam.QtaHandleId, this.mh0)
    }
}
exports.QtaViewHandler = QtaViewHandler;
class QtaActionNames {
    static H3C() {
        if (0 === this.j3C.length)
            for (const t of ConfigCommon_1.ConfigCommon.ToList(QteInputActionMappingAll_1
                    .configQteInputActionMappingAll.GetConfigList())) this.j3C[t.QteInputActionId] = t
                .QteInputActionName
    }
    static Has(t) {
        return this.H3C(), !(t <= 0 || !this.j3C[t])
    }
    static Get(t) {
        return this.H3C(), this.j3C[t] || (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96,
            "[qta] 输入行为映射不存在", ["index", t]), "")
    }
}(exports.QtaActionNames = QtaActionNames)
.j3C = [];
//# sourceMappingURL=QtaDefine.js.map
