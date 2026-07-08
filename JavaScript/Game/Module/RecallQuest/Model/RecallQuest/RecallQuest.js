"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuest = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
Quest_1 = require("../../../QuestNew/Model/Quest/Quest");
class RecallQuest extends Quest_1.Quest
{
    constructor(e, s)
    {
        super(e, s);
        this.SourceQuest = void 0;
        e = s.RecallConfig;
        s = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e?.RecallId ?? 0);
        this.SourceQuest = s
    }
    CanShowInRecall()
    {
        return 11 !== this.SourceQuest?.Type
    }
}
exports.RecallQuest = RecallQuest;
//# sourceMappingURL=RecallQuest.js.map
