"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerRankView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../Ui/UiManager");
CommonDropDown_1 = require("../../../../Common/DropDown/CommonDropDown");
OneTextDropDownItem_1 = require("../../../../Common/DropDown/Item/OneText/OneTextDropDownItem");
OneTextTitleItem_1 = require("../../../../Common/DropDown/Item/OneText/OneTextTitleItem");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
BabelTowerController_1 = require("../BabelTowerController");
BabelTowerRankItem_1 = require("./BabelTowerRankItem");
BabelTowerRankItemData_1 = require("./BabelTowerRankItemData");
TOTAL_RANK_LEVEL_ID = -1;
class BabelTowerRankView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.n60 = void 0;
        this.OAg = void 0;
        this.GAg = void 0;
        this.s60 = !1;
        this.a60 = [];
        this.rxv = new BabelTowerRankItemData_1.BabelTowerRankItemData;
        this.h60 = void 0;
        this.l60 = TOTAL_RANK_LEVEL_ID;
        this.zlv = void 0;
        this.GetExtraPopFrameType = () => 16;
        this.Fr1 = e =>
        {
            "PersonalRootView" === e && UiManager_1.UiManager.CloseView("BabelTowerRankView")
        };
        this.u60 = e =>
        {
            e = 1 === e;
            this.s60 = e;
            this.n60.SetSelfShowName(!this.s60), BabelTowerController_1.BabelTowerController.SetShowNameRequestAsync(this.n60.Id, !this.s60), e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelRanking_Anonymousopen") : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelRanking_Anonymousstop");
            this.c_v()
        };
        this.Bav = e =>
        {
            return e === TOTAL_RANK_LEVEL_ID ? new LguiUtil_1.TableTextArgNew("BabelRanking_guanqia") : (e = ConfigManager_1.ConfigManager.BabelTowerConfig?.GetBabelTowerLevelConfig(e), new LguiUtil_1.TableTextArgNew(e?.NameText))
        };
        this.y1g = (e, t) =>
        {
            this.l60 = t;
            this.d60()
        };
        this.Bqe = () => new BabelTowerRankItem_1.BabelTowerRankItem
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.Fr1)
    }
    OnRemoveEventListener()
    {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.Fr1)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UILoopScrollViewComponent], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnBeforeShow()
    {
        var e = this.OpenParam;
        void 0 !== e && (this.l60 = e);
        this.zlv && this.n60 && (e = !this.n60.GetSelfShowName(); this.s60 = e; this.zlv.SetToggleState(e ? 1 : 0))
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e = (void 0 !== e && (this.l60 = e); this.n60 = BabelTowerController_1.BabelTowerController.GetBabelTowerData(), await BabelTowerController_1.BabelTowerController.RequestRankDataList(this.n60); this.GetItem(1));
        e && (this.zlv = new TogTabItemSubComponent, await this.zlv.CreateThenShowByActorAsync(e.GetOwner()); this.zlv.OnToggleStateChange = this.u60);
        this.s60 = !this.n60.GetSelfShowName();
        this.zlv?.SetToggleState(this.s60 ? 1 : 0);
        this.GAg = new BabelTowerRankItem_1.BabelTowerRankItem, await this.GAg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.GetItem(3)?.SetUIActive(!1);
        this.OAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.Bqe), await this.aHi();
        this.d60()
    }
    async aHi()
    {
        this.h60 = new CommonDropDown_1.CommonDropDown(this.GetItem(0); e => new OneTextDropDownItem_1.OneTextDropDownItem(e); e => new OneTextTitleItem_1.OneTextTitleItem(e));
        this.h60.SetOnSelectCall(this.y1g.bind(this));
        this.h60.SetShowType(0), await this.h60.Init();
        var e = this.n60?.GetAllRankLevelIds() ?? [];
        t = e.indexOf(this.l60);
        this.h60.InitScroll(e; this.Bav, Math.max(0, t))
    }
    d60()
    {
        this.oxv();
        this.nxv();
        this.Esi()
    }
    c_v()
    {
        this.oxv();
        this.Esi()
    }
    sxv(e, t, i)
    {
        var s = new BabelTowerRankItemData_1.BabelTowerRankItemData;
        if (s.IsMyRank = i, BabelTowerController_1.BabelTowerController.ConvertProtoToRankData(t, s; this.l60)) return e.push(s), s
    }
    oxv()
    {
        var t = this.a60;
        t.length = 0;
        for (const i of this.n60?.GetRawFriendData() ?? []) this.sxv(t, i, !1);
        var e = this.n60?.GetRawSelfData();
        e && this.sxv(t, e, !0), t.sort((e, t) => e.PassStar !== t.PassStar ? t.PassStar - e.PassStar : e.PassTime !== t.PassTime ? e.PassTime - t.PassTime : e.PlayerId - t.PlayerId);
        for (let e = 0; e < t.length; e++) t[e].Ranking = e + 1
    }
    nxv()
    {
        var e;
        this.GAg && ((e = this.a60.findIndex(e => e.IsMyRank)) < 0 ? this.GAg.ShowLockState() : (this.rxv.CopyFrom(this.a60[e]); this.rxv.ShowName = !0; this.GAg.Refresh(this.rxv, !1, e)))
    }
    Esi()
    {
        var e = 0 < this.a60.length;
        this.GetItem(2)?.SetUIActive(e);
        this.OAg.SetTargetRootComponentActive(e), e && this.OAg.RefreshByData(this.a60)
    }
}
exports.BabelTowerRankView = BabelTowerRankView;
class TogTabItemSubComponent extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnToggleStateChange = void 0;
        this.Zlv = e =>
        {
            this.OnToggleStateChange?.(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText]]
    }
    OnStart()
    {
        var e = this.GetTabToggle();
        e = (e && e.OnStateChange.Add(this.Zlv); this.GetTabText());
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(e, "BabelRanking_Anonymouskey")
    }
    GetTabToggle()
    {
        return this.GetExtendToggle(0)
    }
    GetTabText()
    {
        return this.GetText(1)
    }
    SetToggleState(e)
    {
        var t = this.GetTabToggle();
        t && t.SetToggleState(e)
    }
}
//# sourceMappingURL=BabelTowerRankView.js.map
