"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleScenePopupView = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
ActivityFunctionalTypeA_1 = require("../../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
UiSceneManager_1 = require("../../../../UiComponent/UiSceneManager");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
MotorcycleScenePopupItem_1 = require("./MotorcycleScenePopupItem");
class MotorcycleScenePopupView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Hbv = void 0;
        this.jbv = void 0;
        this.m8t = void 0;
        this.$bv = 0;
        this.Wbv = () =>
        {
            var e = new MotorcycleScenePopupItem_1.MotorcycleScenePopupItem;
            return e.OnClickToggleBack = this.Kbv;
            e.GetCurrentSceneId = () => this.$bv, e
        };
        this.Kbv = e =>
        {
            0 < this.$bv && this.$bv !== e && this.Hbv?.DeselectCurrentGridProxy();
            this.$bv = e;
            var t = this.Hbv?.GetLayoutItemByKey(e);
            t && (ModelManager_1.ModelManager.MotorcycleDiyModel.RecordHadCheckNewScene(e), t.RefreshRedDot());
            this.Hbv?.SelectGridProxyByKey(e, !0);
            this.qP_()
        };
        this.sOt = () =>
        {
            ModelManager_1.ModelManager.MotorcycleDiyModel.HasScene(this.$bv) && ControllerHolder_1.ControllerHolder.MotorcycleDiyController.UseMotorSceneRequest(this.$bv, () =>
            {
                this.SwitchScene()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILayoutBase], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async Qbv()
    {
        this.jbv = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, await this.jbv.CreateByActorAsync(this.GetItem(2).GetOwner());
        this.jbv.SetButtonVisible(!1)
    }
    async Xbv()
    {
        this.m8t = new ButtonItem_1.ButtonItem;
        this.m8t.SetFunction(this.sOt), await this.m8t.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    async OnBeforeStartAsync()
    {
        this.Hbv = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0); this.Wbv; this.GetItem(1).GetOwner()), await Promise.all([this.Qbv();
this.Xbv();
this.Ybv()]);
        this.zbv()
    }
    OnBeforeDestroy()
    {
        this.Hbv?.ClearChildren();
        this.Hbv = void 0
    }
    async Ybv()
    {
        this.Hbv && await this.Hbv.RefreshByDataAsync(ModelManager_1.ModelManager.MotorcycleDiyModel.GetMotorSceneIdList())
    }
    zbv()
    {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetCurrentSceneId();
        0 < e && (this.Hbv?.SelectGridProxyByKey(e); this.Hbv?.GetLayoutItemByKey(e)?.SetToggleState(!0, !0))
    }
    qP_()
    {
        var e, t;
        i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSceneConfig(this.$bv);
        i ? ModelManager_1.ModelManager.MotorcycleDiyModel.HasScene(this.$bv) ? (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetCurrentSceneId(); t = (e = this.$bv === e) ? "MotorUILevel_Onuse" : "MotorUILevel_useButton"; this.jbv?.SetActive(!1); this.m8t?.SetActive(!0); this.m8t?.SetEnableClick(!e); this.m8t?.SetLocalTextNew(t)) : ((e = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfig(i.UnlockItem)) && 0 < e.ItemAccess.length && (t = e.ItemAccess[0]; i = ConfigManager_1.ConfigManager.InventoryConfig?.GetAccessPathConfig(t)) && this.jbv?.SetTextByTextId(i.Description); this.m8t?.SetActive(!1); this.jbv?.SetActive(!0)) : (this.m8t?.SetActive(!1); this.jbv?.SetActive(!1))
    }
    SwitchScene()
    {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetCurrentSceneId();
        e <= 0 || (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSceneConfig(e)) && !StringUtils_1.StringUtils.IsBlank(e.SceneId) && UiSceneManager_1.UiSceneManager.SwitchUiSceneWithBlackScreen(e.SceneId, async e =>
        {
            e && await this.CloseMeAsync()
        })
    }
}
exports.MotorcycleScenePopupView = MotorcycleScenePopupView;
//# sourceMappingURL=MotorcycleScenePopupView.js.map
