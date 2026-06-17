"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskQuestByType = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SkipTask_1 = require("./SkipTask");
class SkipTaskQuestByType extends SkipTask_1.SkipTask {
    OnRun(e) {
        var e = Number(e);
        void 0 === e || e < 0 ? UiManager_1.UiManager.OpenView("QuestView") : (e = ModelManager_1.ModelManager
            .QuestNewModel.GetFirstShowQuestByType(e), UiManager_1.UiManager.OpenView("QuestView", e?.Id ??
                void 0), this.Finish())
    }
}
exports.SkipTaskQuestByType = SkipTaskQuestByType;
//# sourceMappingURL=SkipTaskQuestByType.js.map
