"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationEventBridge = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
FormationController_1 = require("./FormationController");
FormationNetHandler_1 = require("./FormationNetHandler");
class FormationEventBridge
{
    static RegisterAll()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, FormationEventBridge.FWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, FormationEventBridge.xkt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, FormationEventBridge.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, FormationEventBridge.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PrewarFormationChanged, FormationEventBridge.Q3t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PrewarReadyChanged, FormationEventBridge.X3t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DissolvePrewar, FormationEventBridge.$3t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLevelUp, FormationEventBridge.TQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkinChange, FormationEventBridge.A$_)
    }
    static UnregisterAll()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, FormationEventBridge.FWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, FormationEventBridge.xkt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, FormationEventBridge.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, FormationEventBridge.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PrewarFormationChanged, FormationEventBridge.Q3t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PrewarReadyChanged, FormationEventBridge.X3t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DissolvePrewar, FormationEventBridge.$3t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLevelUp, FormationEventBridge.TQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkinChange, FormationEventBridge.A$_)
    }
    static sqv(e, t)
    {
        var n = ModelManager_1.ModelManager.BattleTeamModel;
        let r = !1;
        for (const i of n.GetAllSlots())
        {
            var o = i.RoleData;
            void 0 !== o && o.IsSelf && o.ConfigId === e && (t(o); r = !0)
        }
        r && n.Context.IsMultiInstanceDungeon && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.MatchChangeRoleRequest(n.OwnRoleConfigIdList[0])
    }
}(exports.FormationEventBridge = FormationEventBridge).FWe = () =>
{
    FormationController_1.FormationController.PreloadFormationUi()
};
FormationEventBridge.xkt = () =>
{
    FormationNetHandler_1.FormationNetHandler.GetFormationDataRequest()
};
FormationEventBridge.xie = () =>
{
    var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem?.GetConfigId;
    void 0 !== e && 0 !== e && ModelManager_1.ModelManager.FormationModel.CurrentFormationData?.SetCurrentRole(e)
}, FormationEventBridge.$Ge = e =>
{
    FormationNetHandler_1.FormationNetHandler.FlushCachedNotify(e)
};
FormationEventBridge.Q3t = () =>
{
    ModelManager_1.ModelManager.BattleTeamModel.RefreshAllMultiRoleData()
};
FormationEventBridge.X3t = (e, t) =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam]玩家{PlayerId} 返回准备游戏,是否准备:{IsReady}", ["{PlayerId}", e], ["{IsReady}", t]), ModelManager_1.ModelManager.BattleTeamModel.SetPlayerReady(e, t)
}, FormationEventBridge.$3t = () =>
{
    FormationController_1.FormationController.CloseBattleTeamView()
};
FormationEventBridge.TQe = (e, t, n) =>
{
    FormationEventBridge.sqv(e; e =>
    {
        e.Level = n
    }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "角色升级时")
}, FormationEventBridge.A$_ = e =>
{
    var t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
    if (t)
    {
        const n = t.GetRoleSkinId();
        FormationEventBridge.sqv(e; e =>
        {
            e.SkinId = n
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "角色皮肤更换时")
    }
};
//# sourceMappingURL=FormationEventBridge.js.map
