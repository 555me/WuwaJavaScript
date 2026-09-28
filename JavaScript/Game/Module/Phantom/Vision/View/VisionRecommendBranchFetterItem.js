"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecommendBranchFetterItem = void 0;
const UE = require("ue");
PhantomPlanParamById_1 = require("../../../../../Core/Define/ConfigQuery/PhantomPlanParamById");
PhantomRecommendByRoleId_1 = require("../../../../../Core/Define/ConfigQuery/PhantomRecommendByRoleId");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
VisionEquipmentRecommendItem_1 = require("./VisionEquipmentRecommendItem");
RecommendSkillBranchItem_1 = require("./VisionNewRecommend/RecommendSkillBranchItem");
class VisionRecommendBranchFetterItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnSelectedCallback = void 0;
        this.EYS = void 0;
        this._BC = void 0;
        this.dFe = 0;
        this.Pe = void 0;
        this.iBC = e =>
        {
            e = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, e);
            return ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(e)?.Icon ?? ""
        };
        this.N8e = e =>
        {
            1 === e && this.OnSelectedCallback?.(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    async OnBeforeStartAsync()
    {
        this._BC = new RecommendSkillBranchItem_1.RecommendSkillBranchItem, await this._BC.CreateByActorAsync(this.GetItem(2).GetOwner());
        this._BC.SetUiActive(!0);
        this.EYS = new VisionEquipmentRecommendItem_1.VisionRecommendFetterItem, await this.EYS.CreateThenShowByActorAsync(this.GetExtendToggle(0).GetOwner())
    }
    OnStart()
    {
        var e = this.GetExtendToggle(0);
        e?.SetToggleState(0);
        e.bLockStateOnSelect = !0
    }
    Refresh(e, t, i)
    {
        this.Pe = e;
        this.EYS.Refresh(e, t, i);
        this.IYS()
    }
    IYS()
    {
        var e = PhantomRecommendByRoleId_1.configPhantomRecommendByRoleId.GetConfig(this.dFe);
        t = 1 <= (e?.PhantomPlanParamId.length ?? 0) && ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(this.dFe);
        i = e?.RecommendFetterGroups.indexOf(this.Pe.GetRecommendFetterGroupId());
        t = t && void 0 !== i && 0 <= i && i < (e?.PhantomPlanParamId.length ?? 0);
        this.GetItem(1).SetUIActive(t), t && (t = e.PhantomPlanParamId[i]; e = PhantomPlanParamById_1.configPhantomPlanParamById.GetConfig(t).SkillBranchId; i = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(this.dFe, e), e <= 0 || i < 0 ? this.GetItem(1).SetUIActive(!1) : (this._BC?.SetActiveBranchIndex(i); this._BC?.RefreshIcon(this.iBC)))
    }
    SetRoldId(e)
    {
        this.dFe = e
    }
    OnSelected(e)
    {
        this.EUt(!0, e)
    }
    OnDeselected(e)
    {
        this.EUt(!1, e)
    }
    EUt(e; t = !1)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, t)
    }
    GetKey(e, t)
    {
        return e
    }
}
exports.VisionRecommendBranchFetterItem = VisionRecommendBranchFetterItem;
//# sourceMappingURL=VisionRecommendBranchFetterItem.js.map
