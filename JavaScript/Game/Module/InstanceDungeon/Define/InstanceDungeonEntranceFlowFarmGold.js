"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InstanceDungeonEntranceFlowFarmGold = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
FarmGoldData_1 = require("../../Activity/ActivityContent/FarmGold/FarmGoldData");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
MultiTeamRoleSelectView_1 = require("../../RoleSelect/MultiTeamRoleSelectView");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowFarmGold extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase
{
    constructor()
    {
        super(...arguments);
        this.HPM = 0;
        this.nG_ = (e, o) =>
        {
            if (!o.includes(e))
            {
                let r = e;
                for (const t of ConfigManager_1.ConfigManager.FormationConfig.GetFightFormationConfig(this.HPM).TrialRole)
                {
                    var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(t);
                    if (a?.Id === e)
                    {
                        r = a.ParentId;
                        break
                    }
                }
                if (r !== e && o.includes(r)) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BossRushSameFormation"), !1;
                for (const n of o)
                {
                    let e = n;
                    var l = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(n);
                    if ((e = l ? l.ParentId : e) === r) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BossRushSameFormation"), !1
                }
            }
            return !0
        }
    }
    OnCreate()
    {
        this.AddStep(() =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.OpenDefaultFarmGoldView()
        });
        this.AddStep(() =>
        {
            var e = ModelManager_1.ModelManager.ActivityModel.GetActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_FarmGold);
            0 === e.length ? this.RevertStep() : UiManager_1.UiManager.OpenView("MultiTeamRoleSelectView"; this.RB_(e[0]))
        })
    }
    RB_(e)
    {
        var r = [];
        const l = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
        var o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(l);
        a = (this.HPM = o.FightFormationId, ConfigManager_1.ConfigManager.FormationConfig.GetFightFormationConfig(o.FightFormationId));
        for (const _ of ModelManager_1.ModelManager.RoleModel.GetRoleList()) 0 !== _.GetRoleId() && r.push(MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(_, !1, a.RecommendFormation.includes(_.GetRoleId())));
        var t = [];
        for (const c of a.TrialRole)
        {
            var n = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(c);
            n = n ? ModelManager_1.ModelManager.RoleModel.GetRoleDataById(n.Id) : void 0;
            n && t.push(MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(n, !1, !1))
        }
        var o = [],
            [i, s] = (0 < t.length && o.push(MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushTrailRole", t)), o.push(MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushNormalRole", r)); e.GetBattleSelectRolesAndTags(l));
        for (let e = 0; e < i.length; e++)
        {
            var M = i[e];
            if (ModelManager_1.ModelManager.RoleModel.IsMainRole(M) && void 0 === ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(M))
            {
                i[e] = 0, s[e] = 0;
                break
            }
        }
        o = MultiTeamRoleSelectView_1.MultiTeamRoleSelectData.Phrase(5, 3, i, () =>
        {
            this.RevertStep(), ModelManager_1.ModelManager.RoleModel.ClearGamePlayRoleEdit("FarmGold")
        }; e => 0 !== e.filter(e => 0 < e).length || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Text_NoRole_Text"), !1), (r, o) =>
        {
            e.SaveLevelBattleSelectRolesAndTags(l, r, o);
            var a = Protocol_1.Aki.Protocol._hS.create();
            for (let e = 0; e < r.length; e++) 0 !== r[e] && a.ajC.push(o[e]);
            ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText._hS = a, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(l, r, FarmGoldData_1.FarmGoldData.CurrentSelectEntranceId, 0, ModelManager_1.ModelManager.InstanceDungeonEntranceModel.TransitionOption, ModelManager_1.ModelManager.TowerDefenseModel.GetProtocolPhantomIdList(r)).then(e =>
            {
                e || this.RevertStep()
            }), ModelManager_1.ModelManager.RoleModel.ClearGamePlayRoleEdit("FarmGold")
        }, void 0, o, void 0, "", "Activity_103300004_StartFight");
        return ModelManager_1.ModelManager.BattleTeamModel.Context.SetInstanceDungeonId(l);
        o.SetMultiTeamTagData(MultiTeamRoleSelectView_1.MultiTeamTagDataItem.Phrase(s, "FarmGold"));
        o.RoleViewSource = 3;
        o.IfCanSelectCheck = this.nG_, o
    }
}
exports.InstanceDungeonEntranceFlowFarmGold = InstanceDungeonEntranceFlowFarmGold;
//# sourceMappingURL=InstanceDungeonEntranceFlowFarmGold.js.map
