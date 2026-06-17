"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCommandFactory = void 0;
const SurvivorsRogueCommandAdditionRewardGot_1 = require("./SurvivorsRogueCommandAdditionRewardGot"),
    SurvivorsRogueCommandEvolve_1 = require("./SurvivorsRogueCommandEvolve"),
    SurvivorsRogueCommandResultSettle_1 = require("./SurvivorsRogueCommandResultSettle"),
    SurvivorsRogueCommandRewardGot_1 = require("./SurvivorsRogueCommandRewardGot"),
    SurvivorsRogueCommandRewardSelect_1 = require("./SurvivorsRogueCommandRewardSelect"),
    SurvivorsRogueCommandShop_1 = require("./SurvivorsRogueCommandShop"),
    SurvivorsRogueCommandWeaponSelect_1 = require("./SurvivorsRogueCommandWeaponSelect");
class SurvivorsRogueCommandFactory {
    static Create(o) {
        let e = void 0;
        switch (o.R5n) {
            case "jTd":
                e = 0;
                break;
            case "HTd":
                e = 1;
                break;
            case "$Td":
                e = 2;
                break;
            case "WTd":
                e = 3;
                break;
            case "QTd":
                e = 4;
                break;
            case "KTd":
                e = 5;
                break;
            case "RJd":
                e = 6
        }
        if (void 0 !== e) return new this.TypeCommandClassCtorMap[e](e)
    }
}(exports.SurvivorsRogueCommandFactory = SurvivorsRogueCommandFactory)
.TypeCommandClassCtorMap = {
    [0]: SurvivorsRogueCommandRewardGot_1.SurvivorsRogueCommandRewardGot,
    1: SurvivorsRogueCommandRewardSelect_1.SurvivorsRogueCommandRewardSelect,
    2: SurvivorsRogueCommandWeaponSelect_1.SurvivorsRogueCommandWeaponSelect,
    3: SurvivorsRogueCommandShop_1.SurvivorsRogueCommandShop,
    4: SurvivorsRogueCommandEvolve_1.SurvivorsRogueCommandEvolve,
    5: SurvivorsRogueCommandResultSettle_1.SurvivorsRogueCommandResultSettle,
    6: SurvivorsRogueCommandAdditionRewardGot_1.SurvivorsRogueCommandAdditionRewardGot
};
//# sourceMappingURL=SurvivorsRogueCommandFactory.js.map
