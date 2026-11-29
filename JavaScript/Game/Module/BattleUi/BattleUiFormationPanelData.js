"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiFormationPanelData = exports.FormationItemData = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
actionNames = [InputMappingsDefine_1.actionMappings.切换角色1, InputMappingsDefine_1.actionMappings.切换角色2, InputMappingsDefine_1.actionMappings.切换角色3, InputMappingsDefine_1.actionMappings.切换角色4];
class FormationItemData
{
    constructor()
    {
        this.PlayerId = 0;
        this.RoleId = 0;
        this.RoleSkinId = 0;
        this.CreatureDataId = 0
    }
}
exports.FormationItemData = FormationItemData;
class BattleUiFormationPanelData
{
    constructor()
    {
        this.HIt = void 0;
        this.Nk_ = new Map;
        this.PositionItemMap = new Map;
        this.OverrideItemMap = new Map;
        this.H6M = (e, t, i) =>
        {
            var r;
            e = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity?.GetComponent(0);
            e && ModelManager_1.ModelManager.CreatureModel.GetPlayerId() !== (r = e.GetPlayerId()) && (this.j6M(r; e.GetRoleId()); t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t ?? 0)?.Entity?.GetComponent(0)) && (t = this.GetRolePosition(r; t.GetRoleId()); this.$6M(t, r; e.GetRoleId(); e.GetSkinId(); e.GetCreatureDataId()))
        };
        this.rZe = (e, t) =>
        {
            var e = e.Entity.GetComponent(0);
            t = t?.Entity?.GetComponent(0);
            i = e.GetPlayerId();
            e.IsMecha() ? this.W6M(i; e.GetRoleId(); e.GetSkinId(); e.GetCreatureDataId()) : !0 === t?.IsMecha() && this.j6M(i; t.GetRoleId())
        }
    }
    Init()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOtherChangeRole; this.rZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMechaChangeDriver; this.H6M)
    }
    Clear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOtherChangeRole; this.rZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMechaChangeDriver; this.H6M);
        this.PositionItemMap.clear();
        this.OverrideItemMap.clear()
    }
    RoleIsMecha(e)
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e,
        {
            ParamType: 0,
            IncludeMecha: !0
        })?.IsMecha() ?? !1
    }
    RoleIsUsing(e, t)
    {
        return ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(e)?.GetCurrentGroup()?.GetCurrentRole()?.RoleId === t
    }
    UpdateFormationPanelData()
    {
        this.PositionItemMap.clear();
        this.OverrideItemMap.clear();
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0;
        t = !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance();
        i = [];
        for (const M of ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel.GetAllWorldTeamPlayer() : [e])
        {
            var r = M === e;
            n = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(M);
            if (n)
            {
                n = n.GetGroup(1)?.GetRoleList();
                if (n)
                    if (r)
                        for (const v of n)
                        {
                            var a;
                            o = v.RoleId;
                            this.RoleIsMecha(o) || (a = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(o); this.PAl(M, o, a, v.CreatureDataId))
                        }
                else
                {
                    var s = ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(M);
                    for (const _ of n)
                    {
                        var h = _.RoleId;
                        l = s?.GetRoleInfoByConfigId(h);
                        let e = 0;
                        if (l) e = l?.RoleSkinId ?? 0;
                        else
                        {
                            l = _.CreatureDataId;
                            if (!l) return;
                            e = ModelManager_1.ModelManager.CreatureModel.GetEntity(l)?.Entity?.GetComponent(0)?.GetSkinId() ?? 0
                        }
                        this.RoleIsMecha(_.RoleId) ? i.push([M, h, e, _.CreatureDataId]) : this.PAl(M, h, e, _.CreatureDataId)
                    }
                }
            }
            else if (!r && t)
            {
                n = ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(M)?.RoleInfos;
                if (n)
                    for (const d of n) this.RoleIsMecha(d.RoleId) ? i.push([M, d.RoleId, d.RoleSkinId, void 0]) : this.PAl(M, d.RoleId, d.RoleSkinId)
            }
        }
        for (const p of i) this.W6M(p[0], p[1], p[2], p[3])
    }
    W6M(e, t, i; r = void 0)
    {
        var n;
        this.RoleIsUsing(e, t) && (n = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(t,
        {
            IncludeMecha: !0,
            OwnerPlayerId: e,
            ParamType: 0
        })) && void 0 !== (n = (n.EntityHandle?.Entity?.GetComponent(402))?.GetDriverRoleId()) && (n = this.GetRolePosition(e, n); this.$6M(n, e, t, i, r))
    }
    PAl(e, t, i; r = void 0)
    {
        var n = this.PositionItemMap.size + 1;
        a = new FormationItemData;
        a.PlayerId = e;
        a.RoleId = t;
        a.RoleSkinId = i, void 0 !== r && (a.CreatureDataId = r);
        this.PositionItemMap.set(n, a)
    }
    $6M(e, t, i, r; n = void 0)
    {
        var a = new FormationItemData;
        a.PlayerId = t;
        a.RoleId = i;
        a.RoleSkinId = r, void 0 !== n && (a.CreatureDataId = n);
        this.OverrideItemMap.set(e, a)
    }
    j6M(e, t)
    {
        this.OverrideItemMap.delete(this.GetOverrideRolePosition(e, t))
    }
    GetItemData(e, t)
    {
        var i;
        return void 0 !== t ? 0 < (i = this.GetOverrideRolePosition(e, t)) ? this.OverrideItemMap.get(i) : (i = this.GetRolePosition(e, t); this.PositionItemMap.get(i)) : this.OverrideItemMap.get(e) || this.PositionItemMap.get(e)
    }
    GetRolePosition(e, t)
    {
        var i, r;
        n = this.GetOverrideRolePosition(e, t);
        if (0 < n) return n;
        for ([i, r] of this.PositionItemMap)
            if (r.PlayerId === e && r.RoleId === t) return i;
        return 0
    }
    GetOverrideRolePosition(e, t)
    {
        for (var [i, r] of this.OverrideItemMap)
            if (r.PlayerId === e && r.RoleId === t) return i;
        return 0
    }
    GetActionNames()
    {
        return actionNames
    }
    SetInputType(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 49, "切换编队ActionInputHandler", ["type", e]);
        this.HIt = this.Nk_.get(e)
    }
    RegisterInputHandler(e, t)
    {
        this.Nk_.set(e, t)
    }
    GetInputHandler()
    {
        return this.HIt
    }
}
exports.BattleUiFormationPanelData = BattleUiFormationPanelData;
//# sourceMappingURL=BattleUiFormationPanelData.js.map
