"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainModel = void 0;
const ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
class NewbieMainModel extends ModelBase_1.ModelBase
{
    GetFirstUncompletedTask(e, r)
    {
        e = ConfigManager_1.ConfigManager.NewbieMainConfig?.GetTabTaskListByTabId(e.Id);
        if (e)
        {
            var a = ModelManager_1.ModelManager.QuestNewModel;
            for (const o of e)
                if (!r.IsTaskCompleted(o.Id))
                    for (const n of o.Quest)
                        if (3 !== a.GetQuestState(n)) return {
                            Task: o,
                            QuestId: n
                        }
        }
    }
    GetTabTasksCount(e)
    {
        e = ConfigManager_1.ConfigManager.NewbieMainConfig?.GetTabTaskListByTabId(e);
        return e && 0 !== e.length ? e.length : 0
    }
    IsFirstQuestInActive(e)
    {
        e = (ConfigManager_1.ConfigManager.NewbieMainConfig?.GetTabTaskListByTabId(e))?.[0]?.Quest?.[0] ?? 0;
        return !(e <= 0) && 0 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e)
    }
    GetAcceptedTaskCount(e, r)
    {
        e = ConfigManager_1.ConfigManager.NewbieMainConfig?.GetTabTaskListByTabId(e);
        if (!e) return 0;
        const a = ModelManager_1.ModelManager.QuestNewModel;
        let o = 0;
        for (const n of e) r.IsTaskCompleted(n.Id) || n.Quest.some(e => void 0 !== a.GetQuest(e)) && o++;
        return o
    }
    IsAllAcceptedTasksCompleted(e, r)
    {
        e = ConfigManager_1.ConfigManager.NewbieMainConfig?.GetTabTaskListByTabId(e);
        if (!e) return !1;
        const a = ModelManager_1.ModelManager.QuestNewModel;
        let o = !1;
        for (const t of e)
        {
            var n = t.Quest.some(e => void 0 !== a.GetQuest(e));
            if (n && (o = !0, !r.IsTaskCompleted(t.Id))) return !1
        }
        return o
    }
    IsAllTasksCompleted(e, r)
    {
        e = ConfigManager_1.ConfigManager.NewbieMainConfig?.GetTabTaskListByTabId(e);
        return !!e && e.length === r.GetCompletedTaskCount()
    }
}
exports.NewbieMainModel = NewbieMainModel;
//# sourceMappingURL=NewbieMainModel.js.map
