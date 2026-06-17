"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskDailyTask = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    QuestUtil_1 = require("../../QuestNew/QuestUtil"),
    WorldMapController_1 = require("../../WorldMap/WorldMapController"),
    SkipTask_1 = require("./SkipTask"),
    DEFAULT_TASK_ID = "0";
class SkipTaskDailyTask extends SkipTask_1.SkipTask {
    OnRun(r) {
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005)) {
            let a = void 0,
                l = void 0,
                i = Number.MAX_SAFE_INTEGER;
            var o = ModelManager_1.ModelManager.DailyTaskModel.GetAllDailyQuest(),
                r = (r !== DEFAULT_TASK_ID ? a = o.get(parseInt(r))
                    ?.TreeId : o.forEach(e => {
                        var r = e.TreeId,
                            o = e.GetCurrentActiveChildQuestNode();
                        o && (o = e.GetTrackDistance(o.NodeId)) < i && (i = o, a = r, l = e)
                    }), l.GetCurrentTrackCustomBoard());
            if (!QuestUtil_1.QuestUtil.HandleTrackCustomBoard(r)) {
                o = ModelManager_1.ModelManager.MapModel.GetAllDynamicMarks()
                    .get(12);
                if (o) {
                    let e = void 0;
                    for (const t of o.values())
                        if (t.TreeId === a) {
                            e = t;
                            break
                        } e && (r = {
                        MarkId: e.MarkId,
                        MarkType: 12,
                        OpenFogId: 0
                    }, WorldMapController_1.WorldMapController.OpenView(2, !1, r), this.Finish())
                }
            }
        } else ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable")
    }
}
exports.SkipTaskDailyTask = SkipTaskDailyTask;
//# sourceMappingURL=SkipTaskDailyTask.js.map
