"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendLeftPanelView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
VisionNewRecommendBranchFetterItem_1 = require("./VisionNewRecommendBranchFetterItem");
class VisionNewRecommendLeftPanelView extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.MSr = e;
        this.wey = void 0;
        this.Ley = void 0;
        this.Uey = () =>
        {
            var e = new VisionNewRecommendBranchFetterItem_1.VisionNewRecommendBranchFetterItem;
            return e.OnSelectedCallback = this.xey;
            e.SetRoldId(this.MSr.CurrentSelectRoleId), e
        };
        this.Bey = () =>
        {
            var e = new VisionNewRecommendBranchFetterItem_1.VisionNewRecommendBranchFetterItem;
            return e.OnSelectedCallback = this.Gey;
            e.SetRoldId(this.MSr.CurrentSelectRoleId), e
        };
        this.xey = e =>
        {
            var t;
            e !== this.wey?.GetSelectedGridIndex() && (t = this.MSr.GetSystemRecommendInfoList()?.[e]) && (this.Ley?.DeselectCurrentGridProxy(); this.wey?.SelectGridProxy(e); this.MSr.CurrentSelectFetterRecommendInfo = t; this.MSr.RefreshSelectedRecommendDetail?.(); this.MSr.MainViewSequence?.PlayOrReplaySequenceByName("Switch"))
        };
        this.Gey = e =>
        {
            var t;
            e !== this.Ley?.GetSelectedGridIndex() && (t = this.MSr.GetUsageRecommendInfoList()?.[e]) && (this.wey?.DeselectCurrentGridProxy(); this.Ley?.SelectGridProxy(e); this.MSr.CurrentSelectFetterRecommendInfo = t; this.MSr.RefreshSelectedRecommendDetail?.(); this.MSr.MainViewSequence?.PlayOrReplaySequenceByName("Switch"))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UILayoutBase], [3, UE.UIItem], [4, UE.UILayoutBase], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await this.Ney()
    }
    OnStart()
    {
        this.RefreshRoleInfo();
        this.SelectDefaultFetterItem()
    }
    async Ney()
    {
        this.wey = new GenericLayout_1.GenericLayout(this.GetLayoutBase(4); this.Uey; this.GetItem(5)?.GetOwner());
        this.Ley = new GenericLayout_1.GenericLayout(this.GetLayoutBase(2); this.Bey; this.GetItem(3)?.GetOwner());
        var e = this.MSr.GetSystemRecommendInfoList();
        e = (e && 0 < e.length ? (this.GetItem(7)?.SetUIActive(!0), await this.wey.RefreshByDataAsync(e)) : this.GetItem(7)?.SetUIActive(!1); this.MSr.GetUsageRecommendInfoList());
        e && 0 < e.length ? (this.GetItem(6)?.SetUIActive(!0), await this.Ley.RefreshByDataAsync(e)) : this.GetItem(6)?.SetUIActive(!1)
    }
    SelectDefaultFetterItem()
    {
        var e;
        this.MSr.IsFromRoleDev ? (this.MSr.IsFromRoleDevFirstSelect = !0; e = this.MSr.GetSelectedPlanIdCallBack(this.MSr.CurrentSelectRoleId); this.Ley?.GetLayoutItemByKey(e) ? this.Ley?.SelectGridProxyByKey(e, !0) : this.wey?.GetLayoutItemByKey(e) && this.wey?.SelectGridProxyByKey(e, !0)) : ((e = this.MSr.GetUsageRecommendInfoList()) && 0 < e.length ? this.Ley : this.wey)?.SelectGridProxy(0, !0)
    }
    RefreshRoleInfo()
    {
        this.lyl();
        this.tje()
    }
    D9y()
    {
        var e = ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinDataByRoleId(this.MSr.CurrentSelectRoleId);
        return e ? e.GetRoleSkinConfig() : (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.MSr.CurrentSelectRoleId)) ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.SkinId) : void 0
    }
    lyl()
    {
        var e;
        t = this.D9y();
        t && (e = ConfigManager_1.ConfigManager.ComponentConfig.GetRoleSkinConfigParam("RoleIcon1")) && this.SetTextureByPath(t[e]; this.GetTexture(0))
    }
    tje()
    {
        var e = this.D9y();
        e && this.GetText(1)?.SetText(ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(e.Name))
    }
}
exports.VisionNewRecommendLeftPanelView = VisionNewRecommendLeftPanelView;
//# sourceMappingURL=VisionNewRecommendLeftPanelView.js.map
