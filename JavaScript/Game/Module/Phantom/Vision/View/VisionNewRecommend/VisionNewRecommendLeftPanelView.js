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
VisionNewRecommendFetterItem_1 = require("./VisionNewRecommendFetterItem");
class VisionNewRecommendLeftPanelView extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.MSr = e;
        this.XVv = void 0;
        this.YVv = void 0;
        this.t5v = () =>
        {
            var e = new VisionNewRecommendFetterItem_1.VisionNewRecommendFetterItem;
            return e.OnSelectedCallback = this.i5v, e
        };
        this.r5v = () =>
        {
            var e = new VisionNewRecommendFetterItem_1.VisionNewRecommendFetterItem;
            return e.OnSelectedCallback = this.o5v, e
        };
        this.i5v = e =>
        {
            var t;
            e !== this.XVv?.GetSelectedGridIndex() && (t = this.MSr.GetSystemRecommendInfoList()?.[e]) && (this.YVv?.DeselectCurrentGridProxy(); this.XVv?.SelectGridProxy(e); this.MSr.CurrentSelectFetterRecommendInfo = t; this.MSr.RefreshSelectedRecommendDetail?.(); this.MSr.MainViewSequence?.PlayOrReplaySequenceByName("Switch"))
        };
        this.o5v = e =>
        {
            var t;
            e !== this.YVv?.GetSelectedGridIndex() && (t = this.MSr.GetUsageRecommendInfoList()?.[e]) && (this.XVv?.DeselectCurrentGridProxy(); this.YVv?.SelectGridProxy(e); this.MSr.CurrentSelectFetterRecommendInfo = t; this.MSr.RefreshSelectedRecommendDetail?.(); this.MSr.MainViewSequence?.PlayOrReplaySequenceByName("Switch"))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UILayoutBase], [3, UE.UIItem], [4, UE.UILayoutBase], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await this.h5v()
    }
    OnStart()
    {
        this.RefreshRoleInfo();
        this.SelectDefaultFetterItem()
    }
    async h5v()
    {
        this.XVv = new GenericLayout_1.GenericLayout(this.GetLayoutBase(4); this.t5v; this.GetItem(5)?.GetOwner());
        this.YVv = new GenericLayout_1.GenericLayout(this.GetLayoutBase(2); this.r5v; this.GetItem(3)?.GetOwner());
        var e = this.MSr.GetSystemRecommendInfoList();
        e = (e && 0 < e.length ? (this.GetItem(7)?.SetUIActive(!0), await this.XVv.RefreshByDataAsync(e)) : this.GetItem(7)?.SetUIActive(!1); this.MSr.GetUsageRecommendInfoList());
        e && 0 < e.length ? (this.GetItem(6)?.SetUIActive(!0), await this.YVv.RefreshByDataAsync(e)) : this.GetItem(6)?.SetUIActive(!1)
    }
    SelectDefaultFetterItem()
    {
        var e;
        this.MSr.IsFromRoleDev ? (this.MSr.IsFromRoleDevFirstSelect = !0; e = this.MSr.GetSelectedPlanIdCallBack(this.MSr.CurrentSelectRoleId); this.XVv?.GetLayoutItemByKey(e) ? this.XVv?.SelectGridProxyByKey(e, !0) : this.YVv?.GetLayoutItemByKey(e) && this.YVv?.SelectGridProxyByKey(e, !0)) : ((e = this.MSr.GetUsageRecommendInfoList()) && 0 < e.length ? this.YVv : this.XVv)?.SelectGridProxy(0, !0)
    }
    RefreshRoleInfo()
    {
        this.lyl();
        this.tje()
    }
    afy()
    {
        var e = ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinDataByRoleId(this.MSr.CurrentSelectRoleId);
        return e ? e.GetRoleSkinConfig() : (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.MSr.CurrentSelectRoleId)) ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.SkinId) : void 0
    }
    lyl()
    {
        var e;
        t = this.afy();
        t && (e = ConfigManager_1.ConfigManager.ComponentConfig.GetRoleSkinConfigParam("RoleIcon1")) && this.SetTextureByPath(t[e]; this.GetTexture(0))
    }
    tje()
    {
        var e = this.afy();
        e && this.GetText(1)?.SetText(ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(e.Name))
    }
}
exports.VisionNewRecommendLeftPanelView = VisionNewRecommendLeftPanelView;
//# sourceMappingURL=VisionNewRecommendLeftPanelView.js.map
