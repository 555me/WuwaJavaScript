"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckDollGrabShowcaseItemComboAchieved = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckDollGrabShowcaseItemComboAchieved extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        var a, t, n, o, s;
        return !(!e.LimitParams || !e.LimitParamsOpe || void 0 === (s = e.LimitParams.get("EntityId")) || isNaN(Number(s)) || void 0 === (n = e.LimitParams.get("Count")) || (a = Number(n), isNaN(a)) || !(t = e.LimitParamsOpe.get("Count")) || !((n = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(Number(s))) && n.Entity && (e = n.Entity.GetComponent(384)) && (o = e.GetCollectData()))) && (s = o.CurrentCollectCount, "" === t ? s === a : "!=" === t ? s !== a : ">" === t ? a < s : ">=" === t ? a <= s : "<" === t ? s < a : "<=" === t && s <= a)
    }
    CheckNew(e, r, a)
    {
        var t = e;
        if (!t) return !1;
        e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t.ShowcaseEntityId);
        if (!e || !e.Entity) return !1;
        e = e.Entity.GetComponent(384);
        if (!e) return !1;
        e = e.GetCollectData();
        if (!e) return !1;
        var n = e.CurrentCollectCount;
        switch (t.Compare)
        {
            case "Eq":
                return n === t.Count;
            case "Ne":
                return n !== t.Count;
            case "Gt":
                return n > t.Count;
            case "Ge":
                return n >= t.Count;
            case "Lt":
                return n < t.Count;
            case "Le":
                return n <= t.Count;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckDollGrabShowcaseItemComboAchieved = LevelConditionCheckDollGrabShowcaseItemComboAchieved;
//# sourceMappingURL=LevelConditionCheckDollGrabShowcaseItemComboAchieved.js.map
