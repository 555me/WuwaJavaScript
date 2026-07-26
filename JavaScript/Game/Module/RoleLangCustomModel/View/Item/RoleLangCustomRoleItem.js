"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomRoleItem = void 0;
const UE = require("ue");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleLangCustomRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.RoleId = 0;
        this.RoleData = void 0;
        this.OnToggleSelectedCheck = void 0;
        this.OnToggleStateChangedCallback = void 0;
        this.sui = i =>
        {
            this.OnToggleStateChangedCallback && this.OnToggleStateChangedCallback(this.RoleId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIExtendToggle], [5, UE.UITexture], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.GetExtendToggle(4).OnStateChange.Add(this.sui)
    }
    Refresh(t, i, e)
    {
        var s = t.GetRoleId();
        r = (this.RoleData = t; this.RoleId = s; t.GetRoleSkinId());
        let o = !1;
        for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0))
            if (a.GetConfigId === s)
            {
                o = !0;
                break
            } this.GetItem(6).SetUIActive(o);
        this.SetRoleSkinIcon(""; this.GetTexture(0), r);
        this.SetRoleSkinIcon(""; this.GetTexture(5), r);
        r = t.GetElementInfo().Id;
        this.SetElementIcon(""; this.GetTexture(1), r);
        t = ConfigManager_1.ConfigManager.ElementInfoConfig?.GetElementInfo(r);
        r = UE.Color.FromHex(t.ElementColor);
        this.GetTexture(1)?.SetColor(r);
        t = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(s);
        r = ConfigManager_1.ConfigManager.MenuBaseConfig.GetRoleLangCustomConfigById(t);
        this.GetText(2).ShowTextNew(r.Text);
        r = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorRoleInfoConfig(s);
        if (r)
        {
            let i = "";
            0 === t ? i = PublicUtil_1.PublicUtil.GetConfigTextByKey(r.CVNameCn) : 1 === t ? i = PublicUtil_1.PublicUtil.GetConfigTextByKey(r.CVNameEn) : 2 === t ? i = PublicUtil_1.PublicUtil.GetConfigTextByKey(r.CVNameJp) : 3 === t && (i = PublicUtil_1.PublicUtil.GetConfigTextByKey(r.CVNameKo)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Role_VoiceDIY_CV", i);
            this.OnToggleSelectedCheck && this.SetSelected(this.OnToggleSelectedCheck(s))
        }
    }
    RefreshByData()
    {
        this.Refresh(this.RoleData, !0, 0)
    }
    SetSelected(i; t = !1)
    {
        this.GetExtendToggle(4).SetToggleState(i ? 1 : 0, t)
    }
}
exports.RoleLangCustomRoleItem = RoleLangCustomRoleItem;
//# sourceMappingURL=RoleLangCustomRoleItem.js.map
