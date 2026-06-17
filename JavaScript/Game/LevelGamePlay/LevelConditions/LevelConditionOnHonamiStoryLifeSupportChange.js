"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionOnHonamiStoryLifeSupportChange = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnHonamiStoryLifeSupportChange extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, r, ...o) {
        var n, l;
        return !!e.LimitParams && ([o, n] = o, !!(l = e.LimitParams.get("CheckLower"))) && ("TRUE" === l ? n <
            o : !!(l = e.LimitParams.get("CheckPercent")) && (o = Number(l), e = ControllerHolder_1
                .ControllerHolder.FormationAttributeController.GetMax(13), !isNaN(o)) && n / e * 100 < o)
    }
}
exports.LevelConditionOnHonamiStoryLifeSupportChange = LevelConditionOnHonamiStoryLifeSupportChange;
//# sourceMappingURL=LevelConditionOnHonamiStoryLifeSupportChange.js.map
