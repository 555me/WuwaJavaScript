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
        this.K60 = void 0;
        this.OAg = void 0;
        this.GAg = void 0;
        this.Q60 = !1;
        this.X60 = [];
        this.VIy = new BabelTowerRankItemData_1.BabelTowerRankItemData;
        this.Y60 = void 0;
        this.z60 = TOTAL_RANK_LEVEL_ID;
        this.apv = void 0;
        this.GetExtraPopFrameType = () => 16;
        this.Fr1 = e =>
        {
            "PersonalRootView" === e && UiManager_1.UiManager.CloseView("BabelTowerRankView")
        };
        this.Z60 = e =>
        {
            e = 1 === e;
            this.Q60 = e;
            this.K60.SetSelfShowName(!this.Q60), BabelTowerController_1.BabelTowerController.SetShowNameRequestAsync(this.K60.Id, !this.Q60), e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelRanking_Anonymousopen") : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelRanking_Anonymousstop");
            this.ivv()
        };
        this.Mcv = e =>
        {
            return e === TOTAL_RANK_LEVEL_ID ? new LguiUtil_1.TableTextArgNew("BabelRanking_guanqia") : (e = ConfigManager_1.ConfigManager.BabelTowerConfig?.GetBabelTowerLevelConfig(e), new LguiUtil_1.TableTextArgNew(e?.NameText))
        };
        this.y1g = (e, t) =>
        {
            this.z60 = t;
            this.t80()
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
        void 0 !== e && (this.z60 = e);
        this.apv && this.K60 && (e = !this.K60.GetSelfShowName(); this.Q60 = e; this.apv.SetToggleState(e ? 1 : 0))
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e = (void 0 !== e && (this.z60 = e); this.K60 = BabelTowerController_1.BabelTowerController.GetBabelTowerData(), await BabelTowerController_1.BabelTowerController.RequestRankDataList(this.K60); this.GetItem(1));
        e && (this.apv = new TogTabItemSubComponent, await this.apv.CreateThenShowByActorAsync(e.GetOwner()); this.apv.OnToggleStateChange = this.Z60);
        this.Q60 = !this.K60.GetSelfShowName();
        this.apv?.SetToggleState(this.Q60 ? 1 : 0);
        this.GAg = new BabelTowerRankItem_1.BabelTowerRankItem, await this.GAg.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.GetItem(3)?.SetUIActive(!1);
        this.OAg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.Bqe), await this.aHi();
        this.t80()
    }
    async aHi()
    {
        this.Y60 = new CommonDropDown_1.CommonDropDown(this.GetItem(0); e => new OneTextDropDownItem_1.OneTextDropDownItem(e); e => new OneTextTitleItem_1.OneTextTitleItem(e));
        this.Y60.SetOnSelectCall(this.y1g.bind(this));
        this.Y60.SetShowType(0), await this.Y60.Init();
        var e = this.K60?.GetAllRankLevelIds() ?? [];
        t = e.indexOf(this.z60);
        this.Y60.InitScroll(e; this.Mcv, Math.max(0, t))
    }
    t80()
    {
        this.HIy();
        this.jIy();
        this.Esi()
    }
    ivv()
    {
        this.HIy();
        this.Esi()
    }
    $Iy(e, t, i)
    {
        var s = new BabelTowerRankItemData_1.BabelTowerRankItemData;
        if (s.IsMyRank = i, BabelTowerController_1.BabelTowerController.ConvertProtoToRankData(t, s; this.z60)) return e.push(s), s
    }
    HIy()
    {
        var t = this.X60;
        t.length = 0;
        for (const i of this.K60?.GetRawFriendData() ?? []) this.$Iy(t, i, !1);
        var e = this.K60?.GetRawSelfData();
        e && this.$Iy(t, e, !0), t.sort((e, t) => e.PassStar !== t.PassStar ? t.PassStar - e.PassStar : e.PassTime !== t.PassTime ? e.PassTime - t.PassTime : e.PlayerId - t.PlayerId);
        for (let e = 0; e < t.length; e++) t[e].Ranking = e + 1
    }
    jIy()
    {
        var e;
        this.GAg && ((e = this.X60.findIndex(e => e.IsMyRank)) < 0 ? this.GAg.ShowLockState() : (this.VIy.CopyFrom(this.X60[e]); this.VIy.ShowName = !0; this.GAg.Refresh(this.VIy, !1, e)))
    }
    Esi()
    {
        var e = 0 < this.X60.length;
        this.GetItem(2)?.SetUIActive(e);
        this.OAg.SetTargetRootComponentActive(e), e && this.OAg.RefreshByData(this.X60)
    }
}
exports.BabelTowerRankView = BabelTowerRankView;
class TogTabItemSubComponent extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnToggleStateChange = void 0;
        this.lpv = e =>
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
        e = (e && e.OnStateChange.Add(this.lpv); this.GetTabText());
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
