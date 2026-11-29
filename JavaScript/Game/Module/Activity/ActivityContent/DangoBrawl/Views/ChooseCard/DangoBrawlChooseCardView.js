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
        this.euM = -1;
        this.Q3M = new Array(3).fill(void 0);
        this.IEu = [];
        this.X3M = [2, 7, 8];
        this.xQu = void 0;
        this.X8u = void 0;
        this.Y5i = () =>
        {
            var e = Object.assign(new DangoBrawlCardItem_1.DangoBrawlCardItem,
            {
                ClickCardCallBack: this.ZW1,
                ClickCardHyperlinkCallBack: this.ruM
            });
            return e.BindCanToggleExecuteChange(this.A5e), e
        };
        this.ouM = e =>
        {
            e < 0 || e >= this.Q3M.length || (this.nuM(); this.Y3M(e))
        };
        this.ZW1 = e =>
        {
            var t;
            this.euM !== e && (t = 0 <= this.euM && this.euM < this.Q3M.length ? this.Q3M[this.euM] : void 0; this.euM = e, t?.SetToggleState(!1, !1))
        };
        this.ruM = (e, t) =>
        {
            this.suM(e, t)
        };
        this.naM = e =>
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
        this.A5e = e => e !== this.euM;
        this.p5t = () =>
        {
            this.euM < 0 ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlTips001") : (this.X8u?.SetTipsVisible(!1), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestEventSelect(this.euM), (0 <= this.euM && this.euM < this.Q3M.length ? this.Q3M[this.euM] : void 0)?.PlayChooseSeq(); this.CloseMe())
        };
        this.auM = () =>
        {
            this.Hide()
        };
        this.D1c = () =>
        {
            this.X8u?.SetTipsVisible(!1)
        };
        this.mxM = () =>
        {
            this.Show()
        }
    }
    get otM()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetDataController()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [6, UE.UIButtonComponent], [5, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.p5t], [4;
this.auM], [6;
this.D1c]]
    }
    async OnBeforeStartAsync()
    {
        this.otM?.SetViewIsInThreeChoose(!0), await Promise.all(this.PLg());
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.SetMaskAttach(this.GetButton(6));
        this.X8u.OnCombineInfoClick = this.naM;
        this.GetButton(6)?.RootUIComp.SetUIActive(!1);
        this.Qh_(), await this.X8u.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.X8u.SetTipsVisible(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover; this.mxM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlChooseCardRefresh; this.ouM)
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged, !0);
        this._uM(!0)
    }
    OnBeforeHide()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged, !1);
        this._uM(!1)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover; this.mxM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlChooseCardRefresh; this.ouM);
        this.X8u?.SetTipsVisible(!1);
        this.otM?.SetViewIsInThreeChoose(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed)
    }
    PLg()
    {
        var t = [];
        for (let e = 0; e < this.Q3M.length; e++)
        {
            var i = this.Y5i();
            this.Q3M[e] = i, t.push(i.CreateThenShowByActorAsync(this.GetItem(this.X3M[e]).GetOwner()))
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
        this.nuM();
        for (let e = 0; e < this.Q3M.length; e++) this.Y3M(e)
    }
    Y3M(e)
    {
        var t = this.Q3M[e];
        void 0 !== t && (e < this.IEu.length ? (t.GetRootItem()?.SetUIActive(!0), t.Refresh(this.IEu[e]; this.euM === e, e)) : t.GetRootItem()?.SetUIActive(!1))
    }
    nuM()
    {
        this.IEu.splice(0);
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.EventSelectServerData.CardInfos;
        if (void 0 !== e)
            for (const t of e) this.IEu.push(new DangoBrawlCardItemData_1.DangoBrawlCardItemData(t.CardId, t.RemainRefreshCount))
    }
    _uM(e)
    {
        this.xQu?.SetEnableUiBlur(e)
    }
    async suM(e, t)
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
