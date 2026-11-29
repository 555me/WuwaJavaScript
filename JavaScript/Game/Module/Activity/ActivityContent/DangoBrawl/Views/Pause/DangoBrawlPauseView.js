"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPauseViewCaptionPanel = exports.ECaptionComponent = exports.DangoBrawlPauseView = exports.EDangoBrawlPauseViewFrom = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
ConfirmBoxController_1 = require("../../../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlProgressItemData_1 = require("../../Datas/DangoBrawlProgressItemData");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlRetryCountItem_1 = require("../Common/DangoBrawlRetryCountItem");
DangoBrawlRoundAddProgressItem_1 = require("../Settle/DangoBrawlRoundAddProgressItem");
DangoBrawlProgressItem_1 = require("./DangoBrawlProgressItem");
var EDangoBrawlPauseViewFrom, ECaptionComponent;
! function (e)
{
    e[e.BattlePanel = 0] = "BattlePanel";
    e[e.BackpackView = 1] = "BackpackView"
}(EDangoBrawlPauseViewFrom = exports.EDangoBrawlPauseViewFrom || (exports.EDangoBrawlPauseViewFrom = {}));
class DangoBrawlPauseView extends UiViewBase_1.UiViewBase
{
    constructor(e)
    {
        super(e);
        this.HmM = void 0;
        this.jmM = void 0;
        this.$mM = void 0;
        this.WmM = void 0;
        this.Kda = void 0;
        this.KmM = () => new DangoBrawlProgressItem_1.DangoBrawlProgressItem;
        this.QmM = () => new DangoBrawlRoundAddProgressItem_1.DangoBrawlRoundAddProgressItem;
        this.rmM = () => new DangoBrawlRetryCountItem_1.DangoBrawlRetryCountItem;
        this.yJu = () =>
        {
            (ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager())?.SetIsLeavingBattle(!1);
            this.CloseMe()
        };
        this.XmM = () =>
        {
            var e;
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.TryLeaveIfActivityClosed() || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(551)).FunctionMap.set(2, () =>
            {
                ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RestartInstanceDungeon(!0)
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e))
        };
        this.h8f = () =>
        {
            var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
            e?.SetIsLeavingBattle(!0), e?.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle).then(() =>
            {})
        };
        this.YmM = () =>
        {
            var e = Object.assign(new DangoBrawlDefine_1.AfterLeaveInstanceDungeonOpenViewParam,
            {
                OpenViewName: DangoBrawlDefine_1.EDangoBrawlViewName.MainView
            });
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestLeaveInstanceDungeon(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIHorizontalLayout], [8, UE.UIItem], [9, UE.UIHorizontalLayout], [10, UE.UIItem], [11, UE.UIHorizontalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.yJu], [1;
this.XmM], [0;
this.h8f], [3;
this.YmM]]
    }
    async OnBeforeStartAsync()
    {
        this.HmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4); this.KmM);
        this.jmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.QmM);
        this.$mM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9); this.KmM);
        this.WmM = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11); this.rmM);
        this.Kda = new DangoBrawlPauseViewCaptionPanel, await Promise.all([this.Kda.CreateThenShowByActorAsync(this.GetItem(14).GetOwner())])
    }
    OnStart()
    {
        var e = "number" == typeof this.OpenParam ? this.OpenParam : void 0;
        if (void 0 !== e) switch (e)
        {
            case EDangoBrawlPauseViewFrom.BattlePanel:
            case EDangoBrawlPauseViewFrom.BackpackView:
        }
        this.nOe()
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.SetIsPauseByView(!0, "DangoBrawlPauseView")
    }
    OnBeforeHide()
    {
        ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.SetIsPauseByView(!1, "DangoBrawlPauseView")
    }
    nOe()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData.InstBase;
        r = e?.e8n ?? 0;
        r = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(r);
        a = e?.sz0 ?? 0;
        e = e?.nz0 ?? 0;
        o = r?.AdditionRound ?? 0;
        i = r?.HpCount ?? 0;
        r = r?.WinCount ?? 0;
        i = (this.WmM?.RefreshByData(DangoBrawlUtil_1.DangoBrawlUtil.BuildRetryHeartList(i, e)), 0 < o && r <= a);
        this.GetHorizontalLayout(4).RootUIComp.SetUIActive(!i);
        this.GetItem(6).SetUIActive(i), i ? (e = a - r; i = this.BuildBrawlProgressItemDataList(r, a); o = this.BuildBrawlProgressItemDataList(o, e, !0); this.$mM?.RefreshByData(i); this.jmM?.RefreshByData(o)) : (e = this.BuildBrawlProgressItemDataList(r, a); this.HmM?.RefreshByData(e))
    }
    BuildBrawlProgressItemDataList(r, a; o = !1)
    {
        var i = [];
        for (let e = 0; e < r; e++)
        {
            var t = new DangoBrawlProgressItemData_1.DangoBrawlProgressItemData(e);
            e < a && (t.IsWin = !0), o || e !== r - 1 || (t.IsLast = !0), i.push(t)
        }
        return i
    }
}
exports.DangoBrawlPauseView = DangoBrawlPauseView,
    function (e)
    {
        e[e.SprTitleIcon = 0] = "SprTitleIcon";
        e[e.TxtTitle = 1] = "TxtTitle";
        e[e.BtnHelpInfo = 2] = "BtnHelpInfo";
        e[e.BtnBack = 3] = "BtnBack";
        e[e.PnlCost = 4] = "PnlCost";
        e[e.PnlTabInfo = 5] = "PnlTabInfo";
        e[e.PnlHome = 6] = "PnlHome";
        e[e.PnlTabInfoNoInter = 7] = "PnlTabInfoNoInter"
    }(ECaptionComponent = exports.ECaptionComponent || (exports.ECaptionComponent = {}));
class DangoBrawlPauseViewCaptionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.xpt = () =>
        {
            UiManager_1.UiManager.IsViewOpen("DangoBrawlPauseView") && (UiManager_1.UiManager.CloseView("DangoBrawlPauseView"), ModelManager_1.ModelManager.DangoBrawlModel.ApplyPlayRate())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[ECaptionComponent.BtnBack, UE.UIButtonComponent]];
        this.BtnBindInfo = [[ECaptionComponent.BtnBack;
this.xpt]]
    }
}
exports.DangoBrawlPauseViewCaptionPanel = DangoBrawlPauseViewCaptionPanel;
//# sourceMappingURL=DangoBrawlPauseView.js.map
