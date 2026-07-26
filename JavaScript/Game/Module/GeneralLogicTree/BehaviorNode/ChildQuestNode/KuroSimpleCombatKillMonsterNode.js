"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KuroSimpleCombatKillMonsterNode = void 0;
const IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
ChildQuestNodeBase_1 = require("./ChildQuestNodeBase");
class KuroSimpleCombatKillMonsterNode extends ChildQuestNodeBase_1.ChildQuestNodeBase
{
    constructor()
    {
        super(...arguments);
        this.sdv = 0
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {
        return !!super.OnCreate(e) && e.Condition.Type === IQuest_1.EChildQuest.FinishKuroSimpleCombatKillMonster && (this.sdv = 0; this.TrackTextRuleInner = 1, !0)
    }
    OnUpdateProgress(e)
    {
        return !!e.luv && (this.sdv = e.luv._uv ?? 0, !0)
    }
    GetProgress()
    {
        return this.sdv.toString()
    }
    GetProgressMax()
    {
        return ""
    }
}
exports.KuroSimpleCombatKillMonsterNode = KuroSimpleCombatKillMonsterNode;
//# sourceMappingURL=KuroSimpleCombatKillMonsterNode.js.map
