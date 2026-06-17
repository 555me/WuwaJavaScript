"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MultiMotorModel = void 0;
const ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
class MultiMotorModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.ActivityId = 0;
        this.StartFlowTime = 0
    }
    get ActivityData()
    {

        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (e) return e
    }
    GetCurrentOpenActivityAllLevel()
    {

        var e = [];
        for (const r of ConfigManager_1.ConfigManager.MultiMotorConfig.GetAllMotorMultiParkourLevel() ?? []) e.push(r.Id);
        return e
    }
    GetLevelUnLock(e)
    {

        e = this.ActivityData?.LevelDataMap.get(e);
        return !!e && e.IsUnLock
    }
    GetLevelRankBattleMap()
    {

        if (this.ActivityData) return this.ActivityData.LevelBattleRankMap
    }
    CheckInMultiMotorEditFormationState()
    {

        var e = ModelManager_1.ModelManager.EditBattleTeamModel.GetCurrentDungeonConfig;
        return !!e && 57 === e.InstSubType
    }
}
exports.MultiMotorModel = MultiMotorModel;
//# sourceMappingURL=MultiMotorModel.js.map
