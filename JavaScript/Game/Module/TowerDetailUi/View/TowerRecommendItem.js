"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerRecommendItem = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid");
FormationController_1 = require("../../Formation/Controller/FormationController");
RoleController_1 = require("../../RoleUi/RoleController");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayoutNew_1 = require("../../Util/Layout/GenericLayoutNew");
LguiUtil_1 = require("../../Util/LguiUtil");
PERCENT = .01;
class TowerRecommendItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super();
        this.tFe = void 0;
        this.tRo = void 0;
        this.c9f = void 0;
        this.nFe = (e, r, t) =>
        {
            var i = new MediumItemGrid_1.MediumItemGrid;
            r = (i.Initialize(r.GetOwner()), ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.Q6n));
            o = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(e.Q6n, e.ajC);
            r = {
                Type: 2,
                ItemConfigId: e.Q6n,
                SkinId: r.SkinId,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [e.F6n],
                ElementId: r.ElementId,
                IsDisable: !this.iRo(e),
                SkillBranchIndex: -1 < o ? o : void 0
            };
            return i.Apply(r),
            {
                Key: t,
                Value: i
            }
        };
        this.oRo = () =>
        {
            this.tRo.forEach(e =>
            {
                var r = this.c9f.get(e);
                r && RoleController_1.RoleController.ModifyRoleSkillBranchInCurrentGamePlay(e, r, !1)
            });
            var e = UiManager_1.UiManager.GetViewByName("TowerChallengeFormationView");
            e ? e.ApplyRecommendFormation(this.tRo) : FormationController_1.FormationController.SetBattleTeam(this.tRo), UiManager_1.UiManager.CloseView("TowerRecommendView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIInteractionGroup], [2, UE.UIText], [3, UE.UIText], [4, UE.UIHorizontalLayout]];
        this.BtnBindInfo = [[0;
this.oRo]]
    }
    OnStart()
    {
        this.tRo = [];
        this.c9f = new Map
    }
    Refresh(e, r, t)
    {
        this.c9f.clear();
        this.GetText(2).SetText("" + (t + 1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Text_ExplorationDegree_Text", MathUtils_1.MathUtils.GetFloatPointFloorString(e.PGs * PERCENT, 2));
        this.tFe = new GenericLayoutNew_1.GenericLayoutNew(this.GetHorizontalLayout(4); this.nFe);
        var i = [];
        for (const o of e.ajn) i.push(o);
        this.c9f.set(o.Q6n, o.ajC);
        i.sort((e, r) =>
        {
            var t, i;
            return e.F6n === r.F6n ? (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.Q6n).QualityId) === (i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(r.Q6n).QualityId) ? r.Q6n - e.Q6n : i - t : r.F6n - e.F6n
        });
        this.tFe.RebuildLayoutByDataNew(i)
    }
    iRo(e)
    {
        e = e.Q6n;
        if (ModelManager_1.ModelManager.RoleModel.IsMainRole(e))
        {
            var r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerRoleId();
            if (ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)?.ElementId !== ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r)?.GetElementInfo()?.Id) return this.GetInteractionGroup(1).SetInteractable(!1), !1;
            this.tRo.push(r)
        }
        else
        {
            if (!ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)) return this.GetInteractionGroup(1).SetInteractable(!1), !1;
            this.tRo.push(e)
        }
        return !0
    }
    OnBeforeDestroy()
    {
        this.tRo.length = 0;
        this.tFe = void 0;
        this.c9f.clear();
        this.c9f = void 0
    }
}
exports.TowerRecommendItem = TowerRecommendItem;
//# sourceMappingURL=TowerRecommendItem.js.map
