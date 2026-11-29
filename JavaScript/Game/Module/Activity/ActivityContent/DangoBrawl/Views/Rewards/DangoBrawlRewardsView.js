"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRewardTabItem = exports.DangoBrawlGiftItem = exports.DangoBrawlRewardsView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
SmallItemGrid_1 = require("../../../../../Common/SmallItemGrid/SmallItemGrid");
HotKeyComponentUtil_1 = require("../../../../../UiNavigation/UIComponent/HotKeyComponentUtil");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlRewardItem_1 = require("./DangoBrawlRewardItem");
REWARD_ITEM_WIDTH = 130;
class DangoBrawlRewardsView extends UiTickViewBase_1.UiTickViewBase
{
    constructor(t)
    {
        super(t);
        this.lqe = void 0;
        this.npg = void 0;
        this.B7t = void 0;
        this.W0g = void 0;
        this.mFi = [];
        this.Afl = 0;
        this.fVl = -1;
        this._qp = [0, 1, 2];
        this.Hwn = () =>
        {
            var t = new DangoBrawlRewardTabItem;
            return t.SetTabClickCallback(this.l6c), t
        };
        this.l6c = t =>
        {
            this.fVl = this.mFi[t].Id;
            this.B7t?.SelectGridProxy(t);
            this.apg(!0)
        };
        this.Ffm = () =>
        {
            var t = new DangoBrawlRewardItem_1.DangoBrawlRewardItem;
            return t.SetReceiveClickCallback(this.hpg), t
        };
        this.Q0g = () =>
        {
            var t = new DangoBrawlGiftItem;
            return t.ReceiveCallback = this.JmM, t
        };
        this.JmM = () =>
        {
            this.Og()
        };
        this.Og = () =>
        {
            this.apg();
            this.ZmM();
            this.NOu()
        };
        this.lPe = () =>
        {
            this.CloseMe()
        };
        this.UOe = () =>
        {
            var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.CNe.Id);
            void 0 !== t && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t.LimitScoreRewardId)
        };
        this.hpg = () =>
        {
            var t = this.CNe.GetTaskCanClaimableIdListByTabId(this.fVl);
            t.length <= 0 || ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestTaskReward(t; this.Og)
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    get oQv()
    {
        return this.CNe.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIScrollViewWithScrollbarComponent], [5, UE.UIItem], [6, UE.UIText], [7, UE.UISprite], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UISprite], [11, UE.UIText]];
        this.BtnBindInfo = [[1;
this.UOe]]
    }
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnStart()
    {
        this.lpg();
        this.wsc();
        this.egM()
    }
    wsc()
    {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.Hwn; this.GetItem(3).GetOwner());
        this.mFi = this.tgM();
        this.B7t.RefreshByData(this.mFi, () =>
        {
            this.B7t?.GetLayoutItemByIndex(0)?.SetToggleSelect(!0, !0)
        })
    }
    tgM()
    {
        var t = [];
        for (const i of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRewardTabConfigList()) t.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlRewardTabData(i.Id, i.Name ?? ""),
        {
            CanReceive: this.oQv.IsTaskHasRedDot(i.Id)
        }));
        return t
    }
    lpg()
    {
        this.npg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4); this.Ffm, void 0)
    }
    apg(t = !1)
    {
        var i = this.oQv.GetTaskDataList(this.fVl);
        i.sort((t, i) => this._qp.indexOf(t.Status) - this._qp.indexOf(i.Status));
        let e = t ? () => this.npg?.ScrollToTop(0) : void 0;
        this.npg?.RefreshByData(i, e, !0)
    }
    egM()
    {
        this.W0g = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.Q0g);
        this.Afl = this.GetSprite(7).GetWidth()
    }
    ZmM()
    {
        var t = this.oQv.GetCurrentMilestone();
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetAllDangoBrawlScoreAwardConfig();
        this.dx_(t, [...i.map(t => t.Id)])
    }
    dx_(e, r)
    {
        this.GetText(6)?.SetText(e.toString());
        let s = 0;
        a = 0;
        var o = r.length;
        if (o <= 0) this.W0g?.RefreshByData([]);
        else
        {
            let i = 0;
            for (let t = 0; t < o; t++)
            {
                var h = r[t];
                h = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetScoreRewardConfigById(h);
                if (e >= h.Score) s += 1 / o;
                else if (e > i)
                {
                    var n = h.Score;
                    l = this.Afl / o - REWARD_ITEM_WIDTH;
                    n = (e - i) / (n - i);
                    a = (l * n + REWARD_ITEM_WIDTH / 2) / this.Afl;
                    break
                }
                i = h.Score
            }
            var t = s + a;
            _ = (this.GetSprite(7).SetFillAmount(t); this.GetSprite(10));
            _.SetChangeColor(0 < t, _.changeColor);
            this.W0g?.RefreshByData([...r])
        }
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetCloseCallBack(this.lPe)
    }
    OnBeforeShow()
    {
        HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "RewardTakeDataCallback", () => this.oQv.GetLastNotTakenScoreRewardIndex());
        this.Og();
        this.tEC()
    }
    OnTick(t)
    {
        this.tEC()
    }
    igM()
    {
        for (const t of this.mFi) t.CanReceive = this.oQv.IsTaskHasRedDot(t.Id)
    }
    NOu()
    {
        if (void 0 !== this.B7t)
        {
            this.igM();
            var i = this.B7t.GetLayoutItemList();
            for (let t = 0; t < i.length && t < this.mFi.length; t++) i[t].SetRedDotVisible(this.mFi[t].CanReceive)
        }
    }
    tEC()
    {
        var t = ModelManager_1.ModelManager.ActivityModel;
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime") ?? "";
        t = t?.GetRemainTimeText(this.CNe.EndOpenTime, i) ?? "";
        this.GetText(11)?.SetText(t)
    }
}
exports.DangoBrawlRewardsView = DangoBrawlRewardsView;
class DangoBrawlGiftItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Mne = 0;
        this.K0g = void 0;
        this.sft = void 0;
        this.ReceiveCallback = void 0;
        this.hJs = t =>
        {
            var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetScoreRewardConfigById(this.Mne);
            this.oQv.IsScoreRewardCanReceived(i.Id) ? (i = this.ReceiveCallback ?? (() =>
            {}), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestDangoBrawlScoreReward(i)) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.sft[0].ItemId)
        }
    }
    get oQv()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData.GetOutGameData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.K0g = new SmallItemGrid_1.SmallItemGrid;
        this.K0g.Initialize(this.GetItem(2).GetOwner());
        this.K0g.BindOnCanExecuteChange((t, i, e) => !1);
        this.K0g.BindOnExtendToggleClicked(this.hJs)
    }
    Refresh(t, i, e)
    {
        this.Mne = t;
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetScoreRewardConfigById(t);
        r = this.GetSprite(0);
        s = this.GetText(1);
        a = this.oQv.GetCurrentMilestone() >= t.Score;
        r = (r.SetChangeColor(a, r.changeColor); s.SetText(t.Score.toString()); s.SetChangeColor(a, s.changeColor), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId));
        this.sft = r[0];
        this.cNe(t)
    }
    cNe(t)
    {
        var i = this.oQv.IsScoreRewardCanReceived(t.Id);
        e = this.oQv.IsScoreRewardReceived(t.Id);
        r = !i && !e;
        t = {
            Type: 4,
            Data: t,
            ItemConfigId: this.sft[0].ItemId,
            BottomText: this.sft[1].toString(),
            IsReceivableVisible: i,
            IsReceivedVisible: e,
            IsRedDotVisible: i
        };
        this.K0g.Apply(t);
        this.K0g.SetLockBlackVisible(r)
    }
}
exports.DangoBrawlGiftItem = DangoBrawlGiftItem;
class DangoBrawlRewardTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.vua = -1;
        this.HEu = void 0;
        this.kqe = t =>
        {
            1 !== t ? this.SetToggleSelect(!0, !1) : this.HEu?.(this.vua)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    Refresh(t, i, e)
    {
        this.vua = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name);
        this.SetRedDotVisible(t.CanReceive)
    }
    SetRedDotVisible(t)
    {
        this.GetItem(2)?.SetUIActive(t)
    }
    SetTabClickCallback(t)
    {
        this.HEu = t
    }
    OnDeselected(t)
    {
        this.SetToggleSelect(!1, !1)
    }
    SetToggleSelect(t, i)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, i)
    }
}
exports.DangoBrawlRewardTabItem = DangoBrawlRewardTabItem;
//# sourceMappingURL=DangoBrawlRewardsView.js.map
