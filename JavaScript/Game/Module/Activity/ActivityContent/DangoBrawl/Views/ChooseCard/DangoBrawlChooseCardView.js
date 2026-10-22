"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlChooseCardView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlCardItemData_1 = require("../../Datas/DangoBrawlCardItemData");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlCardItem_1 = require("./DangoBrawlCardItem");
class DangoBrawlChooseCardView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.zYS = -1;
        this.WRM = new Array(3).fill(void 0);
        this.IEu = [];
        this.KRM = [2, 7, 8];
        this.xQu = void 0;
        this.X8u = void 0;
        this.Y5i = () =>
        {
            var e = Object.assign(new DangoBrawlCardItem_1.DangoBrawlCardItem,
            {
                ClickCardCallBack: this.ZW1,
                ClickCardHyperlinkCallBack: this.ezS
            });
            return e.BindCanToggleExecuteChange(this.A5e), e
        };
        this.tzS = e =>
        {
            e < 0 || e >= this.WRM.length || (this.izS(); this.QRM(e))
        };
        this.ZW1 = e =>
        {
            var t;
            this.zYS !== e && (t = 0 <= this.zYS && this.zYS < this.WRM.length ? this.WRM[this.zYS] : void 0; this.zYS = e, t?.SetToggleState(!1, !1))
        };
        this.ezS = (e, t) =>
        {
            this.rzS(e, t)
        };
        this.iWS = e =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: e.ItemId,
                AllowCombine: !1,
                UseActData: !1,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0
            }))
        };
        this.A5e = e => e !== this.zYS;
        this.p5t = () =>
        {
            this.zYS < 0 ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips001") : (this.X8u?.SetTipsVisible(!1), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestEventSelect(this.zYS), (0 <= this.zYS && this.zYS < this.WRM.length ? this.WRM[this.zYS] : void 0)?.PlayChooseSeq(); this.CloseMe())
        };
        this.ozS = () =>
        {
            this.Hide()
        };
        this.D1c = () =>
        {
            this.X8u?.SetTipsVisible(!1)
        };
        this._yM = () =>
        {
            this.Show()
        }
    }
    get e8S()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [6, UE.UIButtonComponent], [5, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.p5t], [4;
this.ozS], [6;
this.D1c]]
    }
    async OnBeforeStartAsync()
    {
        this.e8S?.SetViewIsInThreeChoose(!0), await Promise.all(this.PLg());
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.SetMaskAttach(this.GetButton(6));
        this.X8u.OnCombineInfoClick = this.iWS;
        this.GetButton(6)?.RootUIComp.SetUIActive(!1);
        this.Qh_(), await this.X8u.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.X8u.SetTipsVisible(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover; this._yM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlChooseCardRefresh; this.tzS)
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged, !0);
        this.azS(!0)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged, !1);
        this.azS(!1)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover; this._yM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlChooseCardRefresh; this.tzS);
        this.X8u?.SetTipsVisible(!1);
        this.e8S?.SetViewIsInThreeChoose(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed)
    }
    PLg()
    {
        var t = [];
        for (let e = 0; e < this.WRM.length; e++)
        {
            var i = this.Y5i();
            this.WRM[e] = i, t.push(i.CreateThenShowByActorAsync(this.GetItem(this.KRM[e]).GetOwner()))
        }
        return t
    }
    Qh_()
    {
        this.xQu = this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass())
    }
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnStart()
    {
        this.BWu()
    }
    BWu()
    {
        this.izS();
        for (let e = 0; e < this.WRM.length; e++) this.QRM(e)
    }
    QRM(e)
    {
        var t = this.WRM[e];
        void 0 !== t && (e < this.IEu.length ? (t.GetRootItem()?.SetUIActive(!0), t.Refresh(this.IEu[e]; this.zYS === e, e)) : t.GetRootItem()?.SetUIActive(!1))
    }
    izS()
    {
        this.IEu.splice(0);
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.EventSelectServerData.CardInfos;
        if (void 0 !== e)
            for (const t of e) this.IEu.push(new DangoBrawlCardItemData_1.DangoBrawlCardItemData(t.CardId, t.RemainRefreshCount))
    }
    azS(e)
    {
        this.xQu?.SetEnableUiBlur(e)
    }
    async rzS(e, t)
    {
        void 0 !== this.X8u && (await this.X8u.Refresh(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: e,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
            ShowCombine: !0,
            ShowSell: !1,
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
        })), void 0 !== (e = this.X8u.GetRootItem())) && (t = LguiUtil_1.LguiUtil.GetAdaptiveTipsPosition(t, e); e.SetUIWorldLocation(t.ToUeVectorOld()); this.X8u.SetTipsVisible(!0))
    }
}
exports.DangoBrawlChooseCardView = DangoBrawlChooseCardView;
//# sourceMappingURL=DangoBrawlChooseCardView.js.map
