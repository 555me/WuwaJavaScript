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
        this.h60 = void 0;
        this.l60 = -1;
        this.zlv = void 0;
        this.GetExtraPopFrameType = () => 16;
        this.Fr1 = t =>
        {
            "PersonalRootView" === t && UiManager_1.UiManager.CloseView("BabelTowerRankView")
        };
        this.PAv = () =>
        {
            this.n60 && this.sDv()
        };
        this.AAv = () =>
        {
            this.n60 && this.DAv()
        };
        this.u60 = t =>
        {
            t = 1 === t;
            this.s60 = t;
            this.n60.SetSelfShowName(!this.s60), BabelTowerController_1.BabelTowerController.SetShowNameRequest(this.n60.Id, !this.s60), t ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelRanking_Anonymousopen") : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelRanking_Anonymousstop");
            this.c_v()
        };
        this.Bav = t =>
        {
            return -1 === t ? new LguiUtil_1.TableTextArgNew("BabelRanking_guanqia") : (t = ConfigManager_1.ConfigManager.BabelTowerConfig?.GetBabelTowerLevelConfig(t), new LguiUtil_1.TableTextArgNew(t?.NameText))
        };
        this.y1g = (t, e) =>
        {
            this.l60 = e;
            this.d60()
        };
        this.Bqe = () =>
        {
            var t = new BabelTowerRankItem_1.BabelTowerRankItem;
            return t.ShowAnonymous = this.s60;
            t.ShowRoleList = -1 !== this.l60, t
        }
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.Fr1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo; this.PAv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHeadIconChange; this.AAv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerTitleChange; this.AAv)
    }
    OnRemoveEventListener()
    {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.Fr1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo; this.PAv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHeadIconChange; this.AAv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerTitleChange; this.AAv)
    }
    DAv()
    {
        var t = this.kav(this.l60);
        this.GAg && t.MyRankData && (this.GAg.ShowAnonymous = !1; this.GAg.Refresh(t.MyRankData, !1, t.MyRankIndex))
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UILoopScrollViewComponent], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnBeforeShow()
    {
        var t = this.OpenParam;
        void 0 !== t && (this.l60 = t);
        this.zlv && this.n60 && (t = !this.n60.GetSelfShowName(); this.s60 = t; this.zlv.SetToggleState(t ? 1 : 0))
    }
    async OnBeforeStartAsync()
    {
        var t = this.OpenParam;
        t = (void 0 !== t && (this.l60 = t); this.n60 = BabelTowerController_1.BabelTowerController.GetBabelTowerData(), await BabelTowerController_1.BabelTowerController.RequestRankDataList(this.n60); this.d60(); this.GetItem(1));
        t = (t && (this.zlv = new TogTabItemSubComponent, await this.zlv.CreateThenShowByActorAsync(t.GetOwner()); this.zlv.OnToggleStateChange = this.u60); this.s60 = !this.n60.GetSelfShowName(); this.zlv?.SetToggleState(this.s60 ? 1 : 0), await this.aHi(); this.n60?.GetRawSelfData());
        this.GAg = new BabelTowerRankItem_1.BabelTowerRankItem, await this.GAg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.GetItem(3)?.SetUIActive(!1), t ? this.GAg.ShowAnonymous = this.s60 : this.GAg.ShowLockState();
        this.d60()
    }
    async aHi()
    {
        this.h60 = new CommonDropDown_1.CommonDropDown(this.GetItem(0); t => new OneTextDropDownItem_1.OneTextDropDownItem(t); t => new OneTextTitleItem_1.OneTextTitleItem(t));
        this.h60.SetOnSelectCall(this.y1g.bind(this));
        this.h60.SetShowType(0), await this.h60.Init();
        var t = this.n60?.GetAllRankLevelIds() ?? [];
        e = t.indexOf(this.l60);
        this.h60.InitScroll(t; this.Bav, Math.max(0, e));
        this.d60()
    }
    d60()
    {
        var t = this.kav(this.l60);
        e = (this.a60 = t.RankList, -1 !== this.l60);
        this.GAg && (this.GAg.ShowRoleList = e, t.MyRankData ? (this.GAg.ShowAnonymous = !1; this.GAg.Refresh(t.MyRankData, !1, t.MyRankIndex)) : this.GAg.ShowLockState());
        0 === this.a60.length ? (this.GetItem(2)?.SetUIActive(!1); this.OAg && this.OAg.SetTargetRootComponentActive(!1)) : (this.GetItem(2)?.SetUIActive(!0); this.OAg ? this.OAg.SetTargetRootComponentActive(!0) : this.OAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.Bqe, !0); this.OAg.RefreshByDataAsync(this.a60); this.Jlv(e))
    }
    Jlv(e)
    {
        if (this.OAg && !(this.OAg.GetDisplayGridNum() <= 0))
        {
            var i = this.OAg.GetDisplayGridStartIndex();
            s = this.OAg.GetDisplayGridEndIndex();
            if (!(i < 0 || s < 0))
                for (let t = i; t <= s; t++)
                {
                    var n;
                    r = this.OAg.UnsafeGetGridProxy(t, !1);
                    r && (r.ShowRoleList = e; r.ShowAnonymous = this.s60; n = this.OAg.TryGetCachedData(t)) && r.Refresh(n, !1, t)
                }
        }
    }
    kav(t)
    {
        var e = [];
        i = this.n60?.GetRawFriendData() ?? [];
        s = this.n60?.GetRawSelfData();
        if (-1 === t)
        {
            for (const a of i)
            {
                var n = BabelTowerController_1.BabelTowerController.ConvertProtoToRankData(a, e.length + 1, !1);
                n && e.push(n)
            }
            const o = this.aDv(s, -1, !1);
            return o && e.findIndex(t => t.IsMyRank) < 0 && e.push(o);
            this.hDv(e, o)
        }
        var r = t;
        for (const l of i)
        {
            var h = BabelTowerController_1.BabelTowerController.ConvertProtoToRankDataByLevel(l, r);
            h && e.push(h)
        }
        const o = this.aDv(s, r, !0);
        return o && e.findIndex(t => t.IsMyRank) < 0 && e.push(o);
        this.hDv(e, o)
    }
    aDv(t, e, i)
    {
        var s = this.n60?.GetSelfRankDataFromLocalLevelData(e);
        return s || (t ? ((s = i ? BabelTowerController_1.BabelTowerController.ConvertProtoToRankDataByLevel(t, e) : BabelTowerController_1.BabelTowerController.ConvertProtoToRankData(t, 0, !0)) && (s.IsMyRank = !0), s) : void 0)
    }
    hDv(e, t)
    {
        e.sort((t, e) => t.PassStar !== e.PassStar ? e.PassStar - t.PassStar : t.PassTime - e.PassTime);
        for (let t = 0; t < e.length; t++) e[t].Ranking = t + 1;
        return {
            RankList: e,
            MyRankData: t,
            MyRankIndex: e.findIndex(t => t.IsMyRank)
        }
    }
    c_v()
    {
        var t = this.kav(this.l60);
        t = (this.a60 = t.RankList, -1 !== this.l60);
        0 === this.a60.length ? this.GetItem(2)?.SetUIActive(!1) : (this.GetItem(2)?.SetUIActive(!0); this.OAg || (this.OAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.Bqe, !0)); this.OAg.RefreshByDataAsync(this.a60); this.Jlv(t))
    }
    sDv()
    {
        var t;
        this.GAg && this.n60 && (this.GAg.ShowRoleList = -1 !== this.l60; this.GAg.ShowAnonymous = !1, (t = this.n60.GetSelfRankDataFromLocalLevelData(this.l60)) ? this.GAg.Refresh(t, !1, 0) : this.GAg.ShowLockState())
    }
}
exports.BabelTowerRankView = BabelTowerRankView;
class TogTabItemSubComponent extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnToggleStateChange = void 0;
        this.Zlv = t =>
        {
            this.OnToggleStateChange?.(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText]]
    }
    OnStart()
    {
        var t = this.GetTabToggle();
        t = (t && t.OnStateChange.Add(this.Zlv); this.GetTabText());
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(t, "BabelRanking_Anonymouskey")
    }
    GetTabToggle()
    {
        return this.GetExtendToggle(0)
    }
    GetTabText()
    {
        return this.GetText(1)
    }
    SetToggleState(t)
    {
        var e = this.GetTabToggle();
        e && e.SetToggleState(t)
    }
}
//# sourceMappingURL=BabelTowerRankView.js.map
