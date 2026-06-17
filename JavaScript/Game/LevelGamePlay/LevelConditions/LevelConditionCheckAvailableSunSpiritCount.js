"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckAvailableSunSpiritCount = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckAvailableSunSpiritCount extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e) {
        var a;
        return !!ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable() && (a = ModelManager_1
            .ModelManager.SunSpiritModel.GetSunSpiritNumByPlayerIdAndAreaId(ModelManager_1.ModelManager
                .CreatureModel.GetPlayerId(), e.AreaId, !1, e => void 0 !== e.PbData && !e.PbData.oom
                ?.rom && 4 === e.StateType), this.CheckCompareValue(e.Compare, a, e.Count))
    }
}
exports.LevelConditionCheckAvailableSunSpiritCount = LevelConditionCheckAvailableSunSpiritCount;
//# sourceMappingURL=LevelConditionCheckAvailableSunSpiritCount.js.map
