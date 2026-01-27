"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskDailyTask = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WorldMapController_1 = require("../../WorldMap/WorldMapController"),
    SkipTask_1 = require("./SkipTask"),
    DEFAULT_TASK_ID = "0";
class SkipTaskDailyTask extends SkipTask_1.SkipTask {
    OnRun(a) {
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005)) {
            let r = void 0;
            var l = ModelManager_1.ModelManager.DailyTaskModel.GetAllDailyQuest();
            if (a !== DEFAULT_TASK_ID) r = l.get(parseInt(a))?.TreeId;
            else {
                let o = new Map;
                l.forEach(e => {
                    var r = e.TreeId,
                        a = e.GetCurrentActiveChildQuestNode();
                    a && (e = e.GetTrackDistance(a.NodeId), o.set(e, r))
                }), o = new Map([...o.entries()].sort((e, r) => e[0] - r[0])), r = o.values().next().value
            }
            a = ModelManager_1.ModelManager.MapModel.GetAllDynamicMarks().get(12);
            if (a) {
                let e = void 0;
                for (const o of a.values())
                    if (o.TreeId === r) {
                        e = o;
                        break
                    } e && (l = {
                    MarkId: e.MarkId,
                    MarkType: 12,
                    OpenFogId: 0
                }, WorldMapController_1.WorldMapController.OpenView(2, !1, l), this.Finish())
            }
        } else ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable")
    }
}
exports.SkipTaskDailyTask = SkipTaskDailyTask;
//# sourceMappingURL=SkipTaskDailyTask.js.map