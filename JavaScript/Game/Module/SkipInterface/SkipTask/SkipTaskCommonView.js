"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskCommonView = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    UiConfig_1 = require("../../../Ui/Define/UiConfig"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SkipTask_1 = require("./SkipTask");
class SkipTaskCommonView extends SkipTask_1.SkipTask {
    OnRun(i, e) {
        var o, r;
        i && (o = i, UiConfig_1.UiConfig.TryGetViewInfo(o) ? (void 0 !== e ? (r = Number(e), UiManager_1
                .UiManager.OpenView(o, isNaN(r) ? e : r)) : UiManager_1.UiManager.OpenView(o), this
            .Finish()) : Log_1.Log.CheckError() && Log_1.Log.Error("SkipInterface", 90,
            "[SkipTaskCommonView.OnRun] 未找到界面信息，检查界面名称拼写：" + i))
    }
}
exports.SkipTaskCommonView = SkipTaskCommonView;
//# sourceMappingURL=SkipTaskCommonView.js.map
