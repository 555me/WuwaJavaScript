"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestTreeConfig = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
NodeUnlockDefaultById_1 = require("../../../Core/Define/ConfigQuery/NodeUnlockDefaultById");
QuestTreeChapterAll_1 = require("../../../Core/Define/ConfigQuery/QuestTreeChapterAll");
QuestTreeChapterById_1 = require("../../../Core/Define/ConfigQuery/QuestTreeChapterById");
QuestTreeCustomJumpConfigAll_1 = require("../../../Core/Define/ConfigQuery/QuestTreeCustomJumpConfigAll");
QuestTreeNodeByChapterId_1 = require("../../../Core/Define/ConfigQuery/QuestTreeNodeByChapterId");
QuestTreeNodeById_1 = require("../../../Core/Define/ConfigQuery/QuestTreeNodeById");
QuestTreeNodeUnlockById_1 = require("../../../Core/Define/ConfigQuery/QuestTreeNodeUnlockById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class QuestTreeConfig extends ConfigBase_1.ConfigBase
{
    constructor()
    {
        super(...arguments);
        this.w9m = void 0
    }
    OnClear()
    {
        return !(this.w9m = void 0)
    }
    GsS()
    {
        if (!this.w9m)
        {
            var o = new Map;
            for (const t of this.GetAllCustomGotoConfig())
            {
                let e = o.get(t.QuestId);
                r = (e || (e = new Map, o.set(t.QuestId, e)), e.get(t.PreConditionType));
                r || (r = new Map, e.set(t.PreConditionType, r)), r.set(t.ConditionIndex, t)
            }
            this.w9m = o
        }
        return this.w9m
    }
    GetAllChapters()
    {
        return QuestTreeChapterAll_1.configQuestTreeChapterAll.GetConfigList() ?? []
    }
    GetChapterById(e)
    {
        return QuestTreeChapterById_1.configQuestTreeChapterById.GetConfig(e)
    }
    GetNodeListByChapterId(e)
    {
        return QuestTreeNodeByChapterId_1.configQuestTreeNodeByChapterId.GetConfigList(e) ?? []
    }
    GetNodeById(e)
    {
        return QuestTreeNodeById_1.configQuestTreeNodeById.GetConfig(e)
    }
    GetNodeUnlockConditionById(e)
    {
        return QuestTreeNodeUnlockById_1.configQuestTreeNodeUnlockById.GetConfig(e)
    }
    GetNodeUnlockConditionDefaultConfigByType(e)
    {
        return NodeUnlockDefaultById_1.configNodeUnlockDefaultById.GetConfig(e)
    }
    GetMoonChasingQuestId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MoonChasingQuestId") ?? 0
    }
    GetScrollingScaleDelta()
    {
        return CommonParamById_1.configCommonParamById.GetFloatConfig("QuestTreeScrollingScaleDelta") ?? .01
    }
    GetCustomGotoConfigByQuestIdAndType(e, r, o)
    {
        e = this.GsS().get(e)?.get(r);
        if (e) return e.get(o) || e.get(1)
    }
    GetAllCustomGotoConfig()
    {
        return QuestTreeCustomJumpConfigAll_1.configQuestTreeCustomJumpConfigAll.GetConfigList() ?? []
    }
}
exports.QuestTreeConfig = QuestTreeConfig;
//# sourceMappingURL=QuestTreeConfig.js.map
