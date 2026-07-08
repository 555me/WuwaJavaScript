"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewcomerSplashView = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
ActivityController_1 = require("../../ActivityController");
ActivitySevenDaySignData_1 = require("../SevenDaySign/ActivitySevenDaySignData");
NEWCOMER_LOGO_MALE_RESOURCE_ID = "T_RoleLogoMale";
NEWCOMER_LOGO_FEMALE_RESOURCE_ID = "T_RoleLogoFemale";
class NewcomerSplashView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.H3e = void 0;
        this.KAp = 0;
        this.cF0 = () =>
        {
            this.dF0(this.KAp) && (ActivityController_1.ActivityController.OpenActivityById(this.KAp, 3); this.CloseMe())
        };
        this.rOe = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.SetAllowClickBack(!1), e
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UILayoutBase], [5, UE.UIButtonComponent], [2, UE.UIItem], [6, UE.UITexture], [7, UE.UITexture]];
        this.BtnBindInfo = [[5;
this.cF0]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e = "number" == typeof e ? e : Number(e);
        this.dF0(e) && (this.KAp = e; this.H3e = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1); this.rOe), await Promise.resolve())
    }
    dF0(e)
    {
        return Number.isFinite(e) && !(e <= 0) && (e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e)) && e instanceof ActivitySevenDaySignData_1.ActivitySevenDaySignData && !!e.CheckIfInShowTime() || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ActivityAdvice"); this.CloseMe(), !1)
    }
    OnBeforeShow()
    {
        this.xSv();
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("NewPlayerSplashScreenItem");
        if (e) try
        {
            var r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e);
            this.H3e?.RefreshByData(r)
        }
        catch
        {
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ActivityAdvice");
            this.CloseMe()
        }
        finally
        {
            ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(10)
        }
    }
    xSv()
    {
        var e;
        r = this.GetTexture(6);
        i = this.GetTexture(7);
        r && i && (e = 1 === (ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ?? 2) ? NEWCOMER_LOGO_MALE_RESOURCE_ID : NEWCOMER_LOGO_FEMALE_RESOURCE_ID; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && (this.SetTextureByPath(e, r); this.SetTextureByPath(e, i))
    }
}
exports.NewcomerSplashView = NewcomerSplashView;
//# sourceMappingURL=NewcomerSplashView.js.map
