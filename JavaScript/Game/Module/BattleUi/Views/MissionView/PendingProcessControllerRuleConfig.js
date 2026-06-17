"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.pendingProcessExCheckList = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
class PendingProcessControllerRuleConfigBase {}
class SpringManorPendingProcessControllerRuleConfig extends PendingProcessControllerRuleConfigBase {
    IsActive() {
        return ModelManager_1.ModelManager.SpringManorModel?.CheckInInstance() ?? !1
    }
    PendingProgressExCheck(e) {
        var r = ModelManager_1.ModelManager.SpringManorModel;
        switch (e.ProcessType) {
            case 0:
                var n = e.ShowData;
                return n ? 2 === ModelManager_1.ModelManager.BattleUiModel.CheckMissionViewItem(n, e.Reason) || r
                    .IsActivityQuest(n.TreeConfigId ?? 0) : !1;
            case 2:
                n = e.ShowData;
                return n ? 2 === ModelManager_1.ModelManager.BattleUiModel.CheckMissionViewItem(e.ShowData, 0) || r
                    .IsActivityQuest(n.TreeConfigId ?? 0) : !1;
            case 3:
                return r.IsMainQuest(e.Info.QuestId ?? 0)
        }
        return !0
    }
}
exports.pendingProcessExCheckList = [new SpringManorPendingProcessControllerRuleConfig];
//# sourceMappingURL=PendingProcessControllerRuleConfig.js.map
