"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckDungeonTypes = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    paramList = [
        ["Type1", "SubType1"],
        ["Type2", "SubType2"],
        ["Type3", "SubType3"],
        ["Type4", "SubType4"],
        ["Type5", "SubType5"],
        ["Type6", "SubType6"],
        ["Type7", "SubType7"],
        ["Type8", "SubType8"]
    ],
    typeSet = new Set,
    subTypeSet = new Set;
class LevelConditionCheckDungeonTypes extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, a) {
        typeSet.clear(), subTypeSet.clear();
        for (const t of paramList) {
            var r = e?.LimitParams?.get(t[0]);
            if (void 0 !== r) break;
            var p = e?.LimitParams?.get(t[1]);
            if (void 0 !== p) break;
            r = Number(r), p = Number(p);
            isNaN(r) || isNaN(p) || (typeSet.add(r), subTypeSet.add(p))
        }
        var n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
            n = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(n);
        return !!n && !!typeSet.has(n.InstType) && !!subTypeSet.has(n.InstSubType)
    }
}
exports.LevelConditionCheckDungeonTypes = LevelConditionCheckDungeonTypes;
//# sourceMappingURL=LevelConditionCheckDungeonTypes.js.map
