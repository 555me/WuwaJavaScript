"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationNetHandler = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
formationViewNames = ["Formation2DView", "Formation3DView"];
class FormationNetHandler
{
    static RegisterNetEvent()
    {
        Net_1.Net.Register(20593, FormationNetHandler.aqv)
    }
    static UnregisterNetEvent()
    {
        Net_1.Net.UnRegister(20593)
    }
    static FlushCachedNotify(e)
    {
        FormationNetHandler.Cxy(e) && void 0 !== FormationNetHandler.r5t && !FormationNetHandler.pxy() && (e = FormationNetHandler.r5t.gUs, ModelManager_1.ModelManager.FormationModel.UpdatePlayerFormations(e); FormationNetHandler.r5t = void 0)
    }
    static Cxy(o)
    {
        return formationViewNames.some(e => e === o)
    }
    static pxy()
    {
        return formationViewNames.some(e =>
        {
            e = UiManager_1.UiManager.GetViewByName(e);
            return void 0 !== e && !e.IsDestroyOrDestroying
        })
    }
    static lCg()
    {
        var e = ModelManager_1.ModelManager.FormationModel.IsCurrentFormationHasSpecialTrialRole();
        ModelManager_1.ModelManager.OnlineModel.DisableOnline(2, e)
    }
    static BAg()
    {
        var e = ModelManager_1.ModelManager.FormationModel;
        if (e.IsFormationHasSpecialTrialRole())
            for (const o of e.GetFormationAllSpecialTrialRole()) ModelManager_1.ModelManager.TrialRoleModel.SetTrialRoleVisibility(o, !0)
    }
    static GetFormationDataRequest()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "请求所有编队数据");
        var e = new Protocol_1.Aki.Protocol.Wis;
        Net_1.Net.Call(20343, e; e =>
        {})
    }
    static async EditFormationRequest(e)
    {
        var o = ModelManager_1.ModelManager.FormationModel;
        e = FormationNetHandler.hqv(e);
        r = FormationNetHandler.BuildUpdateFormationMessage(e);
        e = (ModelManager_1.ModelManager.SceneTeamModel.RefreshLastTransform(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "更新单机编队", ["formations", e]), await Net_1.Net.CallAsync(23144, r));
        return FormationNetHandler.lCg(), e?.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrFormationRoleNotActive && (o.IsFormationHasSpecialTrialRole() || o.IsEditingFormationHasSpecialTrialRole()) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Error_Trial_Role_Expired"), e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs
    }
    static async UpdateFormationRequest(e, o, r, t)
    {
        var a = new Protocol_1.Aki.Protocol.M6s;
        e = (a.GVn = e; a.OVn = o; a.C5n = r; a.NVn = t, FormationNetHandler.BuildUpdateFormationMessage([a]));
        o = (ModelManager_1.ModelManager.SceneTeamModel.RefreshLastTransform(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "更新单机编队", ["formation", a]), await Net_1.Net.CallAsync(23144, e));
        return o?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs
    }
    static async UpdateFightRoleRequest()
    {
        var e = ModelManager_1.ModelManager.FormationModel;
        o = e.GetEditingRoleIdSet(-1);
        if (o.size <= 0) return !1;
        var r = e.CurrentFormationData.CurrentRolePosition;
        let t = e.GetEditingRoleId(-1, r);
        if (!t || e.IsRoleDead(t))
            for (const n of o)
                if (n !== t && !e.IsRoleDead(n))
                {
                    t = n;
                    break
                } if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "更新联机编队,找不到当前角色"), !1;
        var a = [];
        for (const i of o) a.push(i);
        r = new Protocol_1.Aki.Protocol.$is;
        r.FVn = t;
        r.C5n = a, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "更新联机编队", ["message", r]), ModelManager_1.ModelManager.SceneTeamModel.RefreshLastTransform();
        o = await Net_1.Net.CallAsync(24496, r);
        return o?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs
    }
    static async RenameFormationRequest(e, o)
    {
        var r = new Protocol_1.Aki.Protocol._Xy;
        r = (r.GVn = e; r.H8n = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "请求编队改名", ["formationId", e], ["name", o]), await Net_1.Net.CallAsync(26314, r));
        return r?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && ModelManager_1.ModelManager.FormationModel.SetFormationName(e, o), r.Q4n
    }
    static async ReorderFormationRequest(e, o)
    {
        var r = new Protocol_1.Aki.Protocol.NeS;
        r = (r.GVn = e; r.CVn = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "请求编队排序", ["formationId", e], ["targetId", o]), await Net_1.Net.CallAsync(27566, r));
        r = r?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs;
        return r && ModelManager_1.ModelManager.FormationModel.ReorderFormation(e, o), r
    }
    static BuildUpdateFormationMessage(e)
    {
        var o = new Protocol_1.Aki.Protocol.Nis;
        return o.kVn = e, o
    }
    static hqv(e)
    {
        var o, r;
        t = ModelManager_1.ModelManager.FormationModel;
        a = [];
        for ([o, r] of t.GetAllEditingFormation())
        {
            var n, i;
            _ = o === e;
            _ && r.length <= 0 || (o === t.CurrentFormationId && FormationNetHandler.lqv(o, r) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "更新单机编队,新旧编队相同") : (n = _ ? FormationNetHandler._qv(r) : r[0] ?? 0, (i = new Protocol_1.Aki.Protocol.M6s).GVn = o; i.OVn = _; i.C5n = r; i.NVn = n, a.push(i)))
        }
        return a
    }
    static lqv(e, o)
    {
        var r = ModelManager_1.ModelManager.FormationModel.GetFormationData(e)?.RoleIdList;
        if (void 0 === r || r.length !== o.length) return !1;
        for (let e = 0; e < r.length; e++)
            if (r[e] !== o[e]) return !1;
        return !0
    }
    static _qv(e)
    {
        var o = ModelManager_1.ModelManager.FormationModel;
        r = o.CurrentFormationData.CurrentRolePosition;
        let t = e[0] ?? 0;
        if (1 <= r && r <= e.length && (t = e[r - 1]), o.IsRoleDead(t))
            for (const a of e)
                if (a !== t && !o.IsRoleDead(a))
                {
                    t = a;
                    break
                } return t
    }
    static RequestSwitchSkillBranch(e, o, r)
    {
        var t = ModelManager_1.ModelManager.InstanceDungeonModel;
        if (t.GetMatchTeamInfo())
        {
            var a = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            if (t.GetPrewarPlayerReadyState(a)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InstanceDungeon", 110, "[玩法技能分支] [匹配] 玩家准备状态为true,不能切换技能形态", ["configId", e], ["playerId", a]), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_700039_Text"), r(0 === ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(e, o) ? 1 : 0), !1
        }
        t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(e, o);
        return ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit ? ControllerHolder_1.ControllerHolder.RoleController.ModifyRoleSkillBranchInCurrentGamePlay(e, t) : ControllerHolder_1.ControllerHolder.RoleController.RequestRoleSkillBranchModify(e, t), !0
    }
}(exports.FormationNetHandler = FormationNetHandler).r5t = void 0;
FormationNetHandler.aqv = e =>
{
    var o = e.gUs;
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "更新背包编队", ["formations", o]), ModelManager_1.ModelManager.OnlineModel.RefreshWorldTeamRoleInfo(o), ModelManager_1.ModelManager.GameModeModel.IsMulti && FormationNetHandler.pxy() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "更新背包编队时联机打开界面中,进行缓存"); FormationNetHandler.r5t = e) : (ModelManager_1.ModelManager.FormationModel.UpdatePlayerFormations(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshOnlineTeamList), FormationNetHandler.lCg(), FormationNetHandler.BAg())
};
//# sourceMappingURL=FormationNetHandler.js.map
