"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InstanceDungeonEntranceFlowAbyss = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
FormationController_1 = require("../../Formation/Controller/FormationController");
InstanceDungeonController_1 = require("../InstanceDungeonController");
InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowAbyss extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase
{
    OnCreate()
    {
        this.AddStep(() =>
        {
            ModelManager_1.ModelManager.DangoAbyssModel.InitCacheDangoOwnerMap(), ModelManager_1.ModelManager.DangoAbyssModel.SetInAbyssFlow(!0), FormationController_1.FormationController.OpenBattleTeamView(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId, !1, !0)
        });
        this.AddStep(() =>
        {
            ModelManager_1.ModelManager.DangoAbyssModel.SetInAbyssFlow(!1);
            var e = ModelManager_1.ModelManager.BattleTeamModel.OwnRoleConfigIdList[0];
            const a = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            o = {};
            e.forEach(e =>
            {
                var n = ModelManager_1.ModelManager.DangoAbyssModel.GetPlayerRoleCfgOwnerData(a, e);
                o[e.toString()] = n ? n.DangoId : 0
            });
            var n = {
                opc: o
            };
            n = (ModelManager_1.ModelManager.DangoAbyssModel.SaveCacheDangoOwnerMap(); ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.spc = n, ModelManager_1.ModelManager.DangoAbyssModel.CurrentSelectEntranceId);
            r = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
            this.jFc(r, e, n)
        })
    }
    async jFc(e, n, a)
    {
        await InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(e, n, a, 0, void 0, void 0) ? (ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(10, 5, !0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(10, 7, !0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(10, 8, !0), ModelManager_1.ModelManager.DangoAbyssModel.SaveFormationSelectRole(ModelManager_1.ModelManager.DangoAbyssModel.CurrentSelectChallengeId, n), ModelManager_1.ModelManager.BattleTeamModel.Context.SetInstanceDungeonId(void 0)) : this.RevertStep()
    }
    OnEditBattleViewCloseCall()
    {
        ModelManager_1.ModelManager.DangoAbyssModel.SetInAbyssFlow(!1)
    }
}
exports.InstanceDungeonEntranceFlowAbyss = InstanceDungeonEntranceFlowAbyss;
//# sourceMappingURL=InstanceDungeonEntranceFlowAbyss.js.map
