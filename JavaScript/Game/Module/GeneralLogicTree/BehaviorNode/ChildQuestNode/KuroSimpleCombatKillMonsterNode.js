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
        this.Wlv = 0
    }
    get CorrelativeEntities()
    {}
    OnCreate(e)
    {
        return !!super.OnCreate(e) && e.Condition.Type === IQuest_1.EChildQuest.FinishKuroSimpleCombatKillMonster && (this.Wlv = 0; this.TrackTextRuleInner = 1, !0)
    }
    OnUpdateProgress(e)
    {
        return !!e.Phv && (this.Wlv = e.Phv.Ahv ?? 0, !0)
    }
    GetProgress()
    {
        return this.Wlv.toString()
    }
    GetProgressMax()
    {
        return ""
    }
}
exports.KuroSimpleCombatKillMonsterNode = KuroSimpleCombatKillMonsterNode;
//# sourceMappingURL=KuroSimpleCombatKillMonsterNode.js.map
