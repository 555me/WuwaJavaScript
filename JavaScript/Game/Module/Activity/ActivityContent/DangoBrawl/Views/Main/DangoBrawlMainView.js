"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
ConfirmBoxController_1 = require("../../../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
HelpController_1 = require("../../../../../Help/HelpController");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlFuncButtonItem_1 = require("./DangoBrawlFuncButtonItem");
DangoBrawlMainButtonItem_1 = require("./DangoBrawlMainButtonItem");
class DangoBrawlMainView extends UiViewBase_1.UiViewBase
{
    constructor(t)
    {
        super(t);
        this.lqe = void 0;
        this.c3v = void 0;
        this.b3v = void 0;
        this.P3v = void 0;
        this.uXg = void 0;
        this.ERf = t =>
        {
            void 0 !== this.CNe && t === this.CNe.Id && (this.D3v(); this.BNe())
        };
        this.dpt = () =>
        {
            HelpController_1.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.GeneralHelpId)
        };
        this.Ryp = () =>
        {
            HelpController_1.HelpController.OpenHelpById(DangoBrawlDefine_1.DangoBrawlConst.ArchiveHelpId)
        };
        this.Sjt = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlShopView")
        };
        this.u6C = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlRewardsView")
        };
        this.LPd = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlRoleHandBookView")
        };
        this.QEu = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlHandBookView")
        };
        this.U3v = () =>
        {
            this.A3v(() =>
            {
                UiManager_1.UiManager.OpenView("DangoBrawlLevelView", Object.assign(new DangoBrawlInterface_1.DangoBrawlLevelViewOpenData,
                {
                    IsNormalMode: !0
                }))
            })
        };
        this.x3v = () =>
        {
            this.nQv.IsAllNormalLevelPassed() ? this.A3v(() =>
            {
                UiManager_1.UiManager.OpenView("DangoBrawlLevelView", Object.assign(new DangoBrawlInterface_1.DangoBrawlLevelViewOpenData,
                {
                    IsNormalMode: !1
                }))
            }) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.LevelUnlockAdventure)
        };
        this.AMo = () =>
        {
            this.CloseMe()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    get nQv()
    {
        return this.CNe.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UISprite], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UISprite], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIItem], [13, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.U3v], [4;
this.x3v]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        this.c3v = new DangoBrawlMainButtonItem_1.DangoBrawlMainButtonItem;
        this.b3v = new DangoBrawlMainButtonItem_1.DangoBrawlMainButtonItem;
        this.P3v = new DangoBrawlFuncButtonItem_1.DangoBrawlFuncButtonItem;
        this.uXg = new DangoBrawlFuncButtonItem_1.DangoBrawlFuncButtonItem, await Promise.all([this.lqe.CreateCaptionStateItem(this.Ryp);
this.c3v.CreateThenShowByActorAsync(this.GetButton(8).GetOwner());
this.b3v.CreateThenShowByActorAsync(this.GetButton(9).GetOwner());
this.uXg.CreateThenShowByActorAsync(this.GetButton(11).GetOwner());
this.P3v.CreateThenShowByActorAsync(this.GetButton(10).GetOwner())]);
        this.lqe.SetHelpCallBack(this.dpt);
        this.c3v.SetOnClick(this.Sjt);
        this.b3v.SetOnClick(this.u6C);
        this.uXg.SetOnClick(this.LPd);
        this.P3v.SetOnClick(this.QEu);
        this.GetText(2)?.SetUIActive(!0);
        this.GetSprite(3)?.SetUIActive(!1);
        this.GetText(5)?.SetUIActive(!0);
        this.GetSprite(6)?.SetUIActive(!1)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ERf)
    }
    OnBeforeShow()
    {
        this.CNe.HasFirstOpenPageRedDot() && this.CNe.SetFirstOpenPageRedDot(!1);
        this.B3v();
        this.D3v();
        this.Bs0();
        this.BNe()
    }
    B3v()
    {
        var t, i;
        void 0 === this.CNe || (t = (i = this.nQv.GetLevelProgress(!0))[0] >= i[1]; this.GetText(2)?.SetText(i[0] + "/" + i[1]); i = this.nQv.GetLevelProgress(!1); this.GetButton(4)?.SetSelfInteractive(t); this.GetItem(7)?.SetUIActive(!t); this.GetText(5)?.SetText(i[0] + "/" + i[1]), t) || this.UiViewSequence?.PlaySequence("Lock")
    }
    D3v()
    {
        var t;
        void 0 !== this.CNe && (t = this.nQv.GetTaskProgress(); this.c3v?.SetProgressText(DangoBrawlDefine_1.EDangoBrawlTextKey.ActShopNumFormat; this.nQv.GetLimitCoinCost()); this.b3v?.SetProgressText(t[0] + "/" + t[1]); this.P3v?.SetButtonState(); this.uXg?.SetButtonState())
    }
    Bs0()
    {
        var t = this.nQv.HasSaveData();
        this.lqe?.SetCaptionStateActive(!0);
        this.lqe?.SetCaptionStateTip(t ? "Kurotato_Has_Archive" : "Kurotato_Can_Archive");
        this.lqe?.SetCaptionChangeColor(t)
    }
    BNe()
    {
        this.c3v?.SetRedDotVisible(this.CNe.HasShopRedDot());
        this.b3v?.SetRedDotVisible(this.CNe.HasLimitRewardRedDot());
        this.P3v?.SetRedDotVisible(this.CNe.HasNewItemRedDot());
        this.uXg?.SetRedDotVisible(this.CNe.HasNewRoleRedDot());
        this.GetItem(12)?.SetUIActive(this.CNe.HasNewLevelRedDot(!1));
        this.GetItem(13)?.SetUIActive(this.CNe.HasNewLevelRedDot(!0))
    }
    A3v(t)
    {
        var i = this.nQv.GetSaveData();
        if (void 0 !== i && 0 < i.LevelId)
        {
            const o = i.LevelId;
            s = i.RoleId ?? 0;
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(538),
                [r, n] = (e.IsEscViewTriggerCallBack = !1, e.FunctionMap.set(1, () =>
                {
                    this.nQv.SetIsEnterSave(!1), t()
                }), e.FunctionMap.set(2, () =>
                {
                    this.nQv.SetIsEnterSave(!0), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestEnterInstanceDungeon(o, !0, s)
                }); this.nQv.GetLevelModeInfo(o));
            e.SetTextArgs(r, n.toString(), i.RoundNum.toString()), void ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e)
        }
        else t()
    }
}
exports.DangoBrawlMainView = DangoBrawlMainView;
//# sourceMappingURL=DangoBrawlMainView.js.map
