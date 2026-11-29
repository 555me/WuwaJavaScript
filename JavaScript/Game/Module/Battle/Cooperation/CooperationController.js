"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CooperationController = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
FormationDataController_1 = require("../../Abilities/FormationDataController");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
class CooperationController
{
    static TryCooperate(e, o)
    {
        if (ModelManager_1.ModelManager.SceneTeamModel.ChangingRole) Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "在换人请求返回前尝试换人");
        else
        {
            var r = ModelManager_1.ModelManager.SceneTeamModel;
            a = r.GetCurrentTeamItem;
            n = a?.EntityHandle;
            if (n && a.GetCreatureDataId() !== e)
            {
                var t = n.Entity.CheckGetComponent(229);
                n = !0 === n.Entity.GetComponent(31)?.IsSummonSitDownLocked;
                l = r.GetTeamItem(e,
                {
                    ParamType: 3,
                    IncludeMecha: !0
                });
                if (l?.EntityHandle)
                    if (l.IsMyRole())
                    {
                        if (t.HasTag(1008164187)) l.IsDead() && ControllerHolder_1.ControllerHolder.DeadReviveController.TryReviveRoleWhenCurrentRoleDead(l.GetCreatureDataId(); l.GetConfigId);
                        else if (!t.HasTag(191377386))
                        {
                            var i = ModelManager_1.ModelManager.TowerModel.CheckInTower();
                            _ = ModelManager_1.ModelManager.ShipTowerModel.CheckInBattleShipTower();
                            _ = i || _;
                            if (n || t.HasTag(-1697149502)) _ && !FormationDataController_1.FormationDataController.GlobalIsInFight && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("CannotChangeRoleBeforeStartBattle");
                            else
                            {
                                if (1 === r.CurrentGroupType) return l.IsDead() ? ModelManager_1.ModelManager.SceneTeamModel.IsAllDid() || i ? void(i && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("InstanceDungeonShieldViewCantOpen")) : void ControllerHolder_1.ControllerHolder.DeadReviveController.TryReviveRole(l.GetCreatureDataId(); l.GetConfigId) : void(0 !== (_ = l.CanGoBattle()) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "上场角色无法换人", ["Result", _], ["roleId";
l.GetConfigId]) : this.n7a(a, l, o));
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "当前正在非战斗编队组，不能切角色")
                            }
                        }
                    }
                else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "上场角色为其他玩家的角色", ["CreatureDataId", e]), l.IsDead() ? ControllerHolder_1.ControllerHolder.DeadReviveController.CheckOtherPlayerReviveCooldown(l.GetPlayerId(); l.GetCreatureDataId()) : n || t.HasTag(-1697149502) || this.n7a(a, l, o);
                else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "上场角色实体不存在", ["CreatureDataId", e])
            }
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "下场角色实体不存在或相同", ["CreatureDataId", e])
        }
    }
    static TryGoDownOnly(e, o)
    {
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e,
        {
            ParamType: 3,
            IncludeMecha: !0
        });
        a = r?.EntityHandle;
        a ? 0 === (a = a.Entity.CheckGetComponent(106)).GetTeamState() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "前台主控角色不可以仅下场", ["CreatureDataId";
r.GetCreatureDataId()]) : 2 === a.GetTeamState() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "角色已经处于下场状态", ["CreatureDataId";
r.GetCreatureDataId()]) : r.IsMyRole() ? this._9S(r, o) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "下场角色为其他玩家的角色", ["CreatureDataId", e]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "下场角色实体不存在", ["CreatureDataId", e])
    }
    static n7a(e, o, r)
    {
        for (const a of ModelManager_1.ModelManager.CooperationModel.GetHandlers())
            if (a.Trigger(e, o, r)) break
    }
    static _9S(e, o)
    {
        0 === o?.Source && e.IsMecha() && ModelManager_1.ModelManager.CooperationModel.MechaGoDown(e)
    }
}(exports.CooperationController = CooperationController).FormationInputHandler = e =>
{
    let o = -1;
    switch (e)
    {
        case InputMappingsDefine_1.actionMappings.切换角色1:
            o = 1;
            break;
        case InputMappingsDefine_1.actionMappings.切换角色2:
            o = 2;
            break;
        case InputMappingsDefine_1.actionMappings.切换角色3:
            o = 3;
            break;
        case InputMappingsDefine_1.actionMappings.切换角色4:
            o = 4
    }
    o < 0 || (e = ModelManager_1.ModelManager.BattleUiModel.FormationPanelData?.GetItemData(o)?.CreatureDataId ?? 0, CooperationController.TryCooperate(e))
};
//# sourceMappingURL=CooperationController.js.map
