"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoShopMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
KurotatoCommonPopupPanel_1 = require("../AttrSelect/KurotatoCommonPopupPanel");
KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid");
KurotatoShopSelectCard_1 = require("./KurotatoShopSelectCard");
class KurotatoShopMainView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OcC = new KurotatoCommonPopupPanel_1.KurotatoCommonPopupPanel;
        this.UdC = void 0;
        this.xdC = void 0;
        this.BdC = t =>
        {

            ModelManager_1.ModelManager.KurotatoModel.GetShopData().some(e => e.IJg === t && e.LJg) || ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoShopProductSelect(t)
        };
        this.mcC = e =>
        {

            2 !== e && this.CloseMe()
        };
        this.HcC = () =>
        {

            this.kdC();
            this.qdC();
            this.OdC()
        };
        this.IyC = () =>
        {

            this.OdC()
        };
        this.FcC = () =>
        {

            var e = ModelManager_1.ModelManager.KurotatoModel;
            e.BattleData.GetCurrencyCount() < e.GetRefreshCost() || ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoShopRewardRefresh()
        };
        this.BH1 = () =>
        {

            ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoEndShopStep(!1)
        };
        this.TyC = (t, e, r) =>
        {

            var a = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
            i = a.map(e => (
            {

                CardType: 0,
                SelectId: e.IncId
            }));
            UiManager_1.UiManager.OpenView("KurotatoPopupItemDetailView",
            {

                Index: a.findIndex(e => e.IncId === t.IncId),
                CardData: i
            })
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIText], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIHorizontalLayout], [14, UE.UIItem]];
        this.BtnBindInfo = [[6;
this.FcC]];
        this.BtnBindInfo.push([9;
this.BH1])
    }
    async OnBeforeStartAsync()
    {

        this.GdC();
        this.PdC(), await Promise.all([this.KcC()])
    }
    async KcC()
    {

        await this.OcC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.OcC.SetHelpButtonCallBack(() =>
        {

            var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdAttrSelect();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        })
    }
    GdC()
    {

        this.UdC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), () =>
        {

            var e = new KurotatoShopSelectCard_1.KurotatoShopSelectCard;
            return e.SetConfirmCb(this.BdC), e
        })
    }
    PdC()
    {

        this.xdC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(13), () =>
        {

            var e = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return e.BindCallback(this.TyC), e
        })
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnShopDataChanged; this.HcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnShopDataChanged; this.HcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC)
    }
    OnStart()
    {

        this.Ldm();
        this.kdC();
        this.qdC();
        this.OdC()
    }
    kdC()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel.GetShopData();
        this.UdC.RefreshByData(e.map(e =>
        {

            var t = e.E5s ? 1 : 0;
            return {

                Id: 1 == t ? e.E5s.L8n : e.wJg.zys,
                SelectionId: e.IJg,
                Cost: e.N2s,
                CardType: t,
                HasBuy: e.LJg,
                IsRecommend: !1,
                IsLock: e.bJg
            }
        }))
    }
    Ldm()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel;
        this.GetText(3).SetText(e.BattleData.GetBatch() + "/" + e.BattleData.GetMaxBatch())
    }
    qdC()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel;
        this.GetText(7).SetText("" + e.GetRefreshCost());
        this.GetText(8).SetUIActive(!1)
    }
    OdC()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        this.xdC.RefreshByData(e.map(e => (
        {

            Type: 0,
            Id: e.WeaponId,
            IncId: e.WeaponId,
            Count: 1
        })))
    }
}
exports.KurotatoShopMainView = KurotatoShopMainView;
//# sourceMappingURL=KurotatoShopMainView.js.map
