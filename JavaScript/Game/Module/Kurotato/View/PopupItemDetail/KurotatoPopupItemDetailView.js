"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoPopupItemDetailView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid");
KurotatoItemInfoTipPanel_1 = require("../Overview/KurotatoItemInfoTipPanel");
class KurotatoPopupItemDetailView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.s4e = void 0;
        this.Ynu = void 0;
        this.IdC = new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel;
        this.Gha = [];
        this.Xy = 0;
        this.LdC = () =>
        {

            var t = this.Gha[this.Xy];
            0 === t.CardType && ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoRefineWeapon(t.SelectId)
        };
        this.wdC = () =>
        {

            var t = this.Gha[this.Xy];
            0 === t.CardType && ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoSellWeapon(t.SelectId)
        };
        this.qLn = () =>
        {

            this.Xy = (this.Xy + this.Gha.length - 1) % this.Gha.length;
            this.bdC()
        };
        this.GLn = () =>
        {

            this.Xy = (this.Xy + 1) % this.Gha.length;
            this.bdC()
        };
        this.mcC = t =>
        {

            2 !== t && this.CloseMe()
        };
        this.IyC = () =>
        {

            var t = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
            this.Gha = t.map(t => (
            {

                CardType: 0,
                SelectId: t.IncId
            }));
            this.Xy = 0;
            this.AdC();
            this.bdC()
        };
        this.Vnp = (t, e, i) =>
        {

            1 === e && (this.Ynu?.SetSelected(!1); this.Xy = i; this.bdC())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent]];
        this.BtnBindInfo = [[6;
this.LdC], [7;
this.wdC], [8;
this.qLn], [9;
this.GLn]]
    }
    async OnBeforeStartAsync()
    {

        this.PdC(), await Promise.all([this.x9a();
this.RdC()])
    }
    async x9a()
    {

        await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetCloseCallBack(() =>
        {

            this.CloseMe()
        })
    }
    async RdC()
    {

        await this.IdC.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    PdC()
    {

        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), () =>
        {

            var t = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return t.BindCallback(this.Vnp), t
        })
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC)
    }
    OnStart()
    {

        var t = this.OpenParam;
        this.Gha = t.CardData;
        this.Xy = t.Index;
        this.AdC()
    }
    AdC()
    {

        const e = ModelManager_1.ModelManager.KurotatoModel;
        var t = this.Gha.map(t => (
        {

            Type: 0,
            Id: e.GetWeaponDataByIncId(t.SelectId).WeaponId,
            IncId: t.SelectId,
            Count: 0
        }));
        this.s4e.RefreshByData(t, () =>
        {

            this.bdC()
        })
    }
    bdC()
    {

        this.Xy = Math.max(0, Math.min(this.Xy; this.Gha.length - 1)), 0 !== this.Gha.length && (this.Ynu?.SetSelected(!1); this.Ynu = this.s4e.GetLayoutItemByIndex(this.Xy); this.IdC.Refresh(this.Gha[this.Xy].CardType; this.Gha[this.Xy].SelectId); this.Ynu?.SetSelected(!0))
    }
}
exports.KurotatoPopupItemDetailView = KurotatoPopupItemDetailView;
//# sourceMappingURL=KurotatoPopupItemDetailView.js.map
