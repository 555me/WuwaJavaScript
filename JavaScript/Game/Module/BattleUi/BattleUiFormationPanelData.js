"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiFormationPanelData = exports.FormationItemData = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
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
        this.DataSource = 1
    }
    Init()
    {}
    Clear()
    {
        this.PositionItemMap.clear()
    }
    UpdateFormationPanelData()
    {
        this.PositionItemMap.clear();
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0;
        t = !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance();
        for (const M of ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel.GetAllWorldTeamPlayer() : [e])
        {
            var a = M === e;
            o = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(M);
            if (o)
            {
                let e = 1;
                var r = o.GetCurrentGroupType();
                r = (!ModelManager_1.ModelManager.GameModeModel.IsMulti && 2 === r && this.MBM(o) && (e = 2); this.DataSource = e; o.GetGroup(e)?.GetRoleList());
                if (r)
                    if (a)
                        for (const f of r)
                        {
                            var n = f.RoleId;
                            i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(n);
                            this.PAl(M, n, i, f.CreatureDataId)
                        }
                else
                {
                    var s = ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(M);
                    for (const m of r)
                    {
                        var l = m.RoleId;
                        p = s?.GetRoleInfoByConfigId(l);
                        let e = 0;
                        if (p) e = p?.RoleSkinId ?? 0;
                        else
                        {
                            p = m.CreatureDataId;
                            if (!p) return;
                            e = ModelManager_1.ModelManager.CreatureModel.GetEntity(p)?.Entity?.GetComponent(0)?.GetSkinId() ?? 0
                        }
                        this.PAl(M, l, e, m.CreatureDataId)
                    }
                }
            }
            else if (!a && t)
            {
                o = ModelManager_1.ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(M)?.RoleInfos;
                if (o)
                    for (const u of o) this.PAl(M, u.RoleId, u.RoleSkinId)
            }
        }
    }
    MBM(e)
    {
        var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("PhantomTeamShowRoleIds");
        if (t && 0 !== t.length)
        {
            var a = new Set(t);
            t = e.GetGroup(2)?.GetRoleList();
            if (t)
                for (const o of t)
                    if (a.has(o.RoleId)) return !0
        }
        return !1
    }
    PAl(e, t, a; o = void 0)
    {
        var r = this.PositionItemMap.size + 1;
        n = new FormationItemData;
        n.PlayerId = e;
        n.RoleId = t;
        n.RoleSkinId = a, void 0 !== o && (n.CreatureDataId = o);
        this.PositionItemMap.set(r, n)
    }
    GetItemData(e)
    {
        return this.PositionItemMap.get(e)
    }
    GetRolePosition(e, t)
    {
        for (var [a, o] of this.PositionItemMap)
            if (o.PlayerId === e && o.RoleId === t) return a;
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
