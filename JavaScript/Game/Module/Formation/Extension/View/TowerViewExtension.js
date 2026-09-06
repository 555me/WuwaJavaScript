"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerViewExtension = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
TowerDefenceController_1 = require("../../../TowerDefence/TowerDefenceController");
TowerController_1 = require("../../../TowerDetailUi/TowerController");
class TowerViewExtension
{
    constructor(e)
    {
        this.Rqv = e;
        this.nYa = !1;
        this.yqv = () =>
        {
            this.Rqv()
        }
    }
    ShouldActivate()
    {
        return ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ModelManager_1.ModelManager.BattleTeamModel.Context.IsMowingInstance || TowerDefenceController_1.TowerDefenseController.CheckInUiFlow()
    }
    OnViewStart()
    {
        this.nYa = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefensePhantomChanged; this.yqv)
    }
    OnViewRefresh()
    {}
    OnDetach()
    {
        this.nYa && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefensePhantomChanged; this.yqv); this.nYa = !1)
    }
    ContributeEnterGate()
    {
        return TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() && !TowerDefenceController_1.TowerDefenseController.CheckAllPhantomsReady() ?
        {
            Ok: !1
        } :
        {
            Ok: !0
        }
    }
    OnClickTowerDetails()
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel;
        e.Context.IsMowingInstance ? UiManager_1.UiManager.OpenView("InstanceDungeonMonsterPreView", e.Context.InstanceDungeonId) : UiManager_1.UiManager.OpenView("TowerFloorDetailView")
    }
    OnClickTowerRecommend()
    {
        TowerController_1.TowerController.TowerFormationRecommendRequest(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor).finally(() =>
        {
            UiManager_1.UiManager.OpenView("TowerRecommendView")
        })
    }
}
exports.TowerViewExtension = TowerViewExtension;
//# sourceMappingURL=TowerViewExtension.js.map
