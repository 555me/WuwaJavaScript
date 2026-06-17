"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingBattleDamageNumFormatRule = exports.PinballBattleDamageNumFormatRule = void 0;
const CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
class PinballBattleDamageNumFormatRule {
    FormatNumber(e) {
        return e >= CommonDefine_1.MILLION ? Math.floor(e / CommonDefine_1.MILLION) + "M" : e >= CommonDefine_1
            .THOUSAND ? Math.floor(e / CommonDefine_1.THOUSAND) + "K" : e.toString()
    }
}
exports.PinballBattleDamageNumFormatRule = PinballBattleDamageNumFormatRule;
const DAMAGECHECK = 1e5;
class BossPilingBattleDamageNumFormatRule {
    constructor() {
        this.Fpp = -1
    }
    FormatNumber(e) {
        return -1 === this.Fpp && (this.Fpp = CommonParamById_1.configCommonParamById.GetIntConfig(
                "BossPilingBattleDamageNumFormatRuleEnable")), 0 !== this.Fpp && e >= DAMAGECHECK ? (Math.floor(e /
                DAMAGECHECK * 100) / 100)
            .toString() + "M" : e.toString()
    }
}
exports.BossPilingBattleDamageNumFormatRule = BossPilingBattleDamageNumFormatRule;
//# sourceMappingURL=DamageNumFormatRule.js.map
