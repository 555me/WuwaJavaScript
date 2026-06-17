"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleInputData = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine"),
    BattleInputData_1 = require("./BattleInputData");
class PinballBattleInputData extends BattleInputData_1.BattleInputData {
    constructor() {
        super(...arguments), this.dYu = new Map([]), this.mYu = new Map([]), this._Qc = [InputDistributeDefine_1
            .inputDistributeTagDefine.FightInputRoot.ActionInputTag, InputDistributeDefine_1
            .inputDistributeTagDefine.FightInputRoot.AxisInputTag
        ]
    }
    OnGetActionMap() {
        return this.dYu
    }
    OnGetAxisMap() {
        return this.mYu
    }
    OnCheckActionInAllowFightActionNameList(t, e) {
        return !!this.dYu.has(t) || !(t = e.GetInputDistributeTag()) || !ModelManager_1.ModelManager
            .InputDistributeModel.IsTagMatchInputDistributeTags(t, this._Qc, !0)
    }
    OnCheckAxisInAllowFightAxisNameList(t, e) {
        return !!this.mYu.has(t) || !(t = e.GetInputDistributeTag()) || !ModelManager_1.ModelManager
            .InputDistributeModel.IsTagMatchInputDistributeTags(t, this._Qc, !0)
    }
}
exports.PinballBattleInputData = PinballBattleInputData;
//# sourceMappingURL=PinballBattleInputData.js.map
