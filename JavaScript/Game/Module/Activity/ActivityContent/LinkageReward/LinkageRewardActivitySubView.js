"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LinkageRewardActivitySubView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
LinkageRewardActivityConfig_1 = require("./LinkageRewardActivityConfig");
LinkageRewardActivityController_1 = require("./LinkageRewardActivityController");
LinkageRewardActivityDefine_1 = require("./LinkageRewardActivityDefine");
LinkageRewardDayTextUtil_1 = require("./LinkageRewardDayTextUtil");
LinkageRewardRewardItem_1 = require("./LinkageRewardRewardItem");
LinkageRewardRewardItemA_1 = require("./LinkageRewardRewardItemA");
class LinkageRewardActivityTitle extends ActivityTitleTypeA_1.ActivityTitleTypeA
{

    constructor()
    {

        super(...arguments);
        this.DHp = 3
    }
    ApplyLinkageSubTitleVisible(e)
    {

        this.GetText(this.DHp)?.SetUIActive(e)
    }
}
class LinkageRewardProgressPanel extends UiPanelBase_1.UiPanelBase
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIText], [6, UE.UIText]]
    }
    Refresh(e, i)
    {

        var t = Math.min(LinkageRewardProgressPanel.QUp.length, LinkageRewardProgressPanel.XUp.length);
        r = [...e].filter(e => 0 < e.RewardTime).sort((e, i) => e.RewardTime - i.RewardTime).slice(0, t);
        if (r.length < t)
        {

            for (const h of LinkageRewardProgressPanel.QUp) this.GetSprite(h)?.SetUIActive(!1);
            for (const o of LinkageRewardProgressPanel.XUp) this.GetText(o)?.SetUIActive(!1)
        }
        else
        {

            e = r.map(e => e.RewardTime);
            for (let e = 0; e < t; e++)
            {

                var s = r[e].RewardState;
                a = LinkageRewardProgressPanel.XUp[e];
                n = LinkageRewardProgressPanel.QUp[e];
                a = this.GetText(a);
                a?.SetUIActive(!0), (0, LinkageRewardDayTextUtil_1.applyLinkageRewardDayTextStyle)(a, s);
                this.zUp(n, s)
            }
            e = this.JUp(e, i);
            i = this.GetSprite(0);
            i?.SetUIActive(!0), i?.SetFillAmount(e)
        }
    }
    zUp(i, t)
    {

        const r = this.GetSprite(i);
        if (r)
        {

            let e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Locked;
            2 === t ? e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Received : 1 === t && (e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Receivable);
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
            i && (r.SetUIActive(!1); this.SetSpriteByPath(i, r, !1, void 0, () =>
            {

                r.SetUIActive(!0)
            }))
        }
    }
    JUp(e, i)
    {

        var t = [Math.max(e[0], 0), Math.max(e[1], 0), Math.max(e[2], 0)];
        r = [LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtFirstStage, LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtSecondStage, LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtThirdStage];
        s = Math.max(i, 0);
        let a = 0;
        n = 0;
        for (let e = 0; e < t.length; e++)
        {

            var h;
            o = t[e];
            d = r[e];
            if (!(o <= s)) return h = Math.max(o - a, 1);
            h = (s - a) / h;
            h = Math.max(0, Math.min(h, 1)), n + (d - n) * h;
            a = o;
            n = d
        }
        return LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtThirdStage
    }
}
LinkageRewardProgressPanel.QUp = [1, 2, 3];
LinkageRewardProgressPanel.XUp = [4, 5, 6];
class LinkageRewardActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase
{

    constructor()
    {

        super(...arguments);
        this.ZUp = void 0;
        this.LNe = void 0;
        this.eDp = void 0;
        this.tDp = void 0;
        this.iDp = void 0;
        this.zNp = void 0;
        this.JNp = void 0;
        this.S9a = void 0;
        this.nDp = !1;
        this.ZNp = 0;
        this.pYp = !1;
        this.mJp = -1;
        this.gJp = 0;
        this.fJp = !0;
        this.wNe = e =>
        {

            this.ActivityBaseData.Id === e && this.vYp()
        };
        this.aDp = () =>
        {

            var e = new LinkageRewardRewardItem_1.LinkageRewardRewardItem;
            return e.OnClickToGet = this.rJs, e
        };
        this.rJs = (e, i, t) =>
        {

            t = t ? Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn : Protocol_1.Aki.Protocol.QZC.Proto_NormalCheckIn;
            LinkageRewardActivityController_1.LinkageRewardActivityController.ClaimAllRewardsByController(this.ZUp.Id, e, t, () =>
            {

                this.Z3e()
            })
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIItem]]
    }
    OnSetData()
    {

        this.ZUp = this.ActivityBaseData
    }
    async OnBeforeStartAsync()
    {

        var e = this.GetItem(0);
        e = (this.LNe = new LinkageRewardActivityTitle, await this.LNe.CreateThenShowByActorAsync(e.GetOwner()); this.GetItem(1));
        e = (this.eDp = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.eDp.CreateThenShowByActorAsync(e.GetOwner()); this.GetItem(2));
        e = (this.tDp = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.tDp.CreateThenShowByActorAsync(e.GetOwner()); this.GetItem(3));
        e = (this.iDp = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.iDp.CreateThenShowByActorAsync(e.GetOwner()); this.GetItem(6));
        i = this.GetHorizontalLayout(5);
        e = (i && e?.GetOwner() && (this.zNp = new GenericLayout_1.GenericLayout(i; this.aDp; e.GetOwner()); this.e3p(i)); this.GetItem(4));
        this.S9a = new LinkageRewardProgressPanel, await this.S9a.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnStart()
    {

        var e = this.rJs;
        this.eDp.OnClickToGet = e;
        this.tDp.OnClickToGet = e;
        this.iDp.OnClickToGet = e;
        this.LNe.SetActivityBaseData(this.ActivityBaseData);
        this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle());
        this.LNe.SetSubTitleVisible(!1);
        this.LNe.SetSubTitleIconVisible(!1);
        this.LNe.ApplyLinkageSubTitleVisible(!1)
    }
    OnRefreshView()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab; this.ActivityBaseData.Id)
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    async OnBeforeShowSelfAsync()
    {

        this.nDp = !1;
        this.mJp = -1;
        this.gJp = 0;
        this.fJp = !0;
        this.Z3e(!0), await Promise.resolve()
    }
    SetActive(e)
    {

        e || this.gJp++;
        super.SetActive(e)
    }
    OnCommonViewStateChange(e)
    {

        this.fJp = !e;
        this.fJp && 0 <= this.mJp && this.CJp(this.ZUp.GetRewardDataList().length)
    }
    OnTimer(e)
    {

        this.FNe()
    }
    FNe()
    {

        var [e, i] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(e), e && this.LNe.SetTimeTextByText(i)
    }
    vYp()
    {

        this.pYp || (this.pYp = !0, TimerSystem_1.TimerSystem.Next(() =>
        {

            this.pYp = !1;
            this.Z3e()
        }))
    }
    Z3e(e = !1)
    {

        var i = this.ZUp.GetKeepRewardDataList();
        const t = this.ZUp.GetRewardDataList();
        r = (this.D5p(this.eDp, i[0], 0); this.D5p(this.tDp, i[1], 1); this.D5p(this.iDp, i[2], 2), ++this.ZNp);
        this.zNp?.RefreshByData(t, () =>
        {

            var e;
            r === this.ZNp && (e = this.pJp(t); this.mJp = e; this.lDp(e); this.CJp(t.length))
        }, e);
        this.S9a?.Refresh(i; this.ZUp.GetCurrentCheckInDay())
    }
    e3p(i)
    {

        var e = i.GetOwner()?.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass());
        if (e) this.JNp = e;
        else
        {

            let e = i.RootUIComp?.GetParentAsUIItem();
            for (; e;)
            {

                var t = e.GetOwner()?.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass());
                if (t) return void(this.JNp = t);
                e = e.GetParentAsUIItem()
            }
        }
    }
    lDp(e)
    {

        var i;
        this.nDp || e < 0 || (this.nDp = !0, (i = this.JNp) && i.IsValid() && (e = this.zNp?.GetItemByIndex(e))?.IsValid() && i.ScrollToLeftLater(e, !1))
    }
    pJp(i)
    {

        for (let e = 0; e < i.length; e++)
            if (1 === i[e].RewardState) return e;
        var e = i.findIndex(e => 0 === e.RewardState);
        if (0 <= e) return e;
        for (let e = i.length - 1; 0 <= e; e--)
            if (2 === i[e].RewardState) return e;
        return 0
    }
    vJp(e, i)
    {

        var t;
        return !(!Info_1.Info.IsInGamepad() || i <= 0 || e < 0 || !this.fJp || !(i = this.yJp(e, i))?.IsValid() || !(t = i.GetOwner()?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass())) || ((e = this.zNp?.GetItemByIndex(e))?.IsValid() && this.JNp?.ScrollToLeftLater(e, !1), (e = ControllerHolder_1.ControllerHolder.UiNavigationNewController?.GetCurrentNavigationFocusListener()) && e.GroupName !== t.GroupName) || (ControllerHolder_1.ControllerHolder.UiNavigationNewController?.SetNavigationFocusForView(i, !0), 0))
    }
    CJp(e)
    {

        var i;
        !Info_1.Info.IsInGamepad() || e <= 0 || this.fJp && (i = ++this.gJp; this.SJp(i, e, LinkageRewardActivitySubView.MJp))
    }
    SJp(e, i, t)
    {

        TimerSystem_1.TimerSystem.Next(() =>
        {

            e !== this.gJp || !this.IsUiActiveInHierarchy() || this.vJp(this.mJp, i) || t <= 0 || !this.IsUiActiveInHierarchy() || this.SJp(e, i, t - 1)
        })
    }
    yJp(e, i)
    {

        e = (this.zNp?.GetLayoutItemByIndex(e))?.GetNavigationFocusItem();
        return e?.IsValid() ? e : void 0
    }
    D5p(e, i, t)
    {

        e && (i ? (e.SetUiActive(!0), e.RefreshWithNextState(i, !1, t, 0 < t)) : e.SetUiActive(!1))
    }
}(exports.LinkageRewardActivitySubView = LinkageRewardActivitySubView).MJp = 600;
//# sourceMappingURL=LinkageRewardActivitySubView.js.map
