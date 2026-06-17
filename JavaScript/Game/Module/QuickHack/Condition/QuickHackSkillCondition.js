"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.QuickHackSkillCheckAnyTargetNotBeenUsedSkill = exports.QuickHackSkillCheckAnySceneItemCanHack = exports
    .QuickHackSkillCheckAnyMonsterTypeMatch = exports.QuickHackSkillCheckUsageCountEnough = exports
    .QuickHackSkillCheckRamEnough = exports.QuickHackSkillCheckTargetMatch = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class QuickHackSkillCheckTargetMatch {
    Check(e, c, r, k) {
        e = e.GetConfig()
            .TargetType;
        return 2 === e || e === c
    }
}
exports.QuickHackSkillCheckTargetMatch = QuickHackSkillCheckTargetMatch;
class QuickHackSkillCheckRamEnough {
    Check(e, c, r, k) {
        var a = ModelManager_1.ModelManager.QuickHackModel.RamManager;
        return !!a && a.GetCurrentRam() >= e.GetConfig()
            .RamCost
    }
}
exports.QuickHackSkillCheckRamEnough = QuickHackSkillCheckRamEnough;
class QuickHackSkillCheckUsageCountEnough {
    Check(e, c, r, k) {
        return 0 !== e.GetUsageCount()
    }
}
exports.QuickHackSkillCheckUsageCountEnough = QuickHackSkillCheckUsageCountEnough;
class QuickHackSkillCheckAnyMonsterTypeMatch {
    Check(e, c, r, k) {
        if (r && k && !(k.length <= 0)) {
            var a = Number(k[0]);
            for (const t of r)
                if (t.Valid)
                    if (t.Entity.GetComponent(0)
                        .GetMonsterMatchType() === a) return !0
        }
        return !1
    }
}
exports.QuickHackSkillCheckAnyMonsterTypeMatch = QuickHackSkillCheckAnyMonsterTypeMatch;
class QuickHackSkillCheckAnySceneItemCanHack {
    Check(e, c, r, k) {
        if (r) {
            var a = e.GetConfig()
                .Id;
            for (const i of r)
                if (i.Valid) {
                    var t = i.Entity.GetComponent(370);
                    if (t && t.CheckCanHack(a)) return !0
                }
        }
        return !1
    }
}
exports.QuickHackSkillCheckAnySceneItemCanHack = QuickHackSkillCheckAnySceneItemCanHack;
class QuickHackSkillCheckAnyTargetNotBeenUsedSkill {
    Check(e, c, r, k) {
        if (r) {
            var a = ModelManager_1.ModelManager.QuickHackModel.TargetBeenUsedSkillRecordMap;
            if (!a) return !0;
            var t = e.GetConfig()
                .Id;
            for (const l of r)
                if (l.Valid) {
                    var i = a.get(l.Id);
                    if (!i) return !0;
                    if (!i.has(t)) return !0
                }
        }
        return !1
    }
}
exports.QuickHackSkillCheckAnyTargetNotBeenUsedSkill = QuickHackSkillCheckAnyTargetNotBeenUsedSkill;
//# sourceMappingURL=QuickHackSkillCondition.js.map
