"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackSkillCheckAnySceneItemCanHack = exports.QuickHackSkillCheckAnyMonsterTypeMatch = exports.QuickHackSkillCheckUsageCountEnough = exports.QuickHackSkillCheckRamEnough = exports.QuickHackSkillCheckTargetMatch = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class QuickHackSkillCheckTargetMatch {
    Check(e, c, k, r) {
        e = e.GetConfig().TargetType;
        return 2 === e || e === c
    }
}
exports.QuickHackSkillCheckTargetMatch = QuickHackSkillCheckTargetMatch;
class QuickHackSkillCheckRamEnough {
    Check(e, c, k, r) {
        var a = ModelManager_1.ModelManager.QuickHackModel.RamManager;
        return !!a && a.GetCurrentRam() >= e.GetConfig().RamCost
    }
}
exports.QuickHackSkillCheckRamEnough = QuickHackSkillCheckRamEnough;
class QuickHackSkillCheckUsageCountEnough {
    Check(e, c, k, r) {
        return 0 !== e.GetUsageCount()
    }
}
exports.QuickHackSkillCheckUsageCountEnough = QuickHackSkillCheckUsageCountEnough;
class QuickHackSkillCheckAnyMonsterTypeMatch {
    Check(e, c, k, r) {
        if (k && r && !(r.length <= 0)) {
            var a = Number(r[0]);
            for (const t of k)
                if (t.Valid)
                    if (t.Entity.GetComponent(0).GetMonsterMatchType() === a) return !0
        }
        return !1
    }
}
exports.QuickHackSkillCheckAnyMonsterTypeMatch = QuickHackSkillCheckAnyMonsterTypeMatch;
class QuickHackSkillCheckAnySceneItemCanHack {
    Check(e, c, k, r) {
        if (k) {
            var a = e.GetConfig().Id;
            for (const o of k)
                if (o.Valid) {
                    var t = o.Entity.GetComponent(366);
                    if (t && t.CheckCanHack(a)) return !0
                }
        }
        return !1
    }
}
exports.QuickHackSkillCheckAnySceneItemCanHack = QuickHackSkillCheckAnySceneItemCanHack;
//# sourceMappingURL=QuickHackSkillCondition.js.map