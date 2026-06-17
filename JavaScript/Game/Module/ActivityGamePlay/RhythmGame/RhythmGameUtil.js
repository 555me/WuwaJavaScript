"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameUtil = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager");
class RhythmGameUtil {
    static GetRhythmGameSkillEffectParam(t) {
        var e = UE.NewArray(UE.KuroRhythmSkillEffectParam),
            t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(t);
        if (t)
            for (const n of t.SkillEffectList) {
                var r, i, a = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleEffectById(n);
                a && ((r = new UE.KuroRhythmSkillEffectParam)
                    .EffectType = a.Type, i = UE.NewArray(UE.BuiltinString), a.Param1 !== StringUtils_1
                    .EMPTY_STRING && i.Add(a.Param1), a.Param2 !== StringUtils_1.EMPTY_STRING && i.Add(a
                    .Param2), a.Param3 !== StringUtils_1.EMPTY_STRING && i.Add(a.Param3), r.EffectParams = i, e
                    .Add(r))
            }
        return e
    }
}
exports.RhythmGameUtil = RhythmGameUtil;
//# sourceMappingURL=RhythmGameUtil.js.map
