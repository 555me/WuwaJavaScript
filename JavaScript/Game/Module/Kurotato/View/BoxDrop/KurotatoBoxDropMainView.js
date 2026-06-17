"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoBoxDropMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
KurotatoCardInfoItem_1 = require("../AttrSelect/KurotatoCardInfoItem");
KurotatoCommonPopupPanel_1 = require("../AttrSelect/KurotatoCommonPopupPanel");
class KurotatoBoxDropMainView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OcC = new KurotatoCommonPopupPanel_1.KurotatoCommonPopupPanel;
        this.eVi = new KurotatoCardInfoItem_1.KurotatoCardInfoItem;
        this.ldC = new ButtonItem_1.ButtonItem;
        this._dC = new ButtonItem_1.ButtonItem;
        this.udC = () =>
        {

            this.jcC()
        };
        this.mcC = e =>
        {

            1 !== e && this.CloseMe()
        };
        this.cdC = () =>
        {

            this.ddC()
        };
        this.mdC = () =>
        {

            this.fdC()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent]]
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnChestRewardDataChanged; this.udC)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnChestRewardDataChanged; this.udC)
    }
    async OnBeforeStartAsync()
    {

        await Promise.all([this.KcC();
this.Y5i();
this.nQm();
this.gdC()])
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
    async Y5i()
    {

        await this.eVi.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    async nQm()
    {

        await this.ldC.CreateThenShowByActorAsync(this.GetButton(5).GetOwner());
        this.ldC.SetFunction(this.mdC)
    }
    async gdC()
    {

        await this._dC.CreateThenShowByActorAsync(this.GetButton(6).GetOwner());
        this._dC.SetFunction(this.cdC)
    }
    OnStart()
    {

        this.OcC.SetCostInfoVisible(!1);
        this.jcC()
    }
    jcC()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel;
        this.eVi.Refresh(
        {

            Id: e.GetChestItemId(),
            SelectionId: 0,
            Cost: 0,
            HasBuy: !1,
            IsRecommend: !1,
            CardType: 1,
            HasLock: !1,
            ShowLock: !1
        });
        this.ldC.SetText("+" + e.GetChestSoldPrice())
    }
    async ddC()
    {

        await ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoChestRewardSelect(!1) && this.CloseMe()
    }
    async fdC()
    {

        await ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoChestRewardSelect(!0) && this.CloseMe()
    }
}
exports.KurotatoBoxDropMainView = KurotatoBoxDropMainView;
//# sourceMappingURL=KurotatoBoxDropMainView.js.map
