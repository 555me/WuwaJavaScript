"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoAttrSelectMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
KurotatoAttrSelectCard_1 = require("./KurotatoAttrSelectCard");
KurotatoCommonPopupPanel_1 = require("./KurotatoCommonPopupPanel");
class KurotatoAttrSelectMainView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OcC = new KurotatoCommonPopupPanel_1.KurotatoCommonPopupPanel;
        this.GcC = void 0;
        this.FcC = () =>
        {

            var e = ModelManager_1.ModelManager.KurotatoModel;
            e.BattleData.GetCurrencyCount() < e.GetRefreshCost() || ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoUpgradeRewardRefresh()
        };
        this.NcC = e =>
        {

            this.VcC(e)
        };
        this.mcC = e =>
        {

            4 !== e && this.CloseMe()
        };
        this.HcC = () =>
        {

            this.jcC();
            this.$cC()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIText], [7, UE.UIText]];
        this.BtnBindInfo = [[5;
this.FcC]]
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged; this.HcC)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnUpgradeRewardDataChanged; this.HcC)
    }
    async OnBeforeStartAsync()
    {

        this.WcC(), await Promise.all([this.KcC()])
    }
    async KcC()
    {

        await this.OcC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.OcC.SetCloseBtnVisible(!1);
        this.OcC.SetHelpButtonCallBack(() =>
        {

            var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdAttrSelect();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        })
    }
    WcC()
    {

        this.GcC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), () =>
        {

            var e = new KurotatoAttrSelectCard_1.KurotatoAttrSelectCard;
            return e.SetFunctionCb(this.NcC), e
        })
    }
    OnStart()
    {

        this.OcC.SetCostInfoVisible(!1);
        this.jcC();
        this.$cC()
    }
    jcC()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel;
        this.GcC.RefreshByData(e.GetUpgradeRewardData().map(e => (
        {

            ItemId: e.L8n,
            SelectionId: e.IJg,
            IsRecommend: !1,
            SelectType: 1
        })))
    }
    $cC()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel.GetRefreshCost();
        this.GetText(6).SetText(e.toString())
    }
    async VcC(e)
    {

        await ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoUpgradeRewardSelect(e)
    }
}
exports.KurotatoAttrSelectMainView = KurotatoAttrSelectMainView;
//# sourceMappingURL=KurotatoAttrSelectMainView.js.map
