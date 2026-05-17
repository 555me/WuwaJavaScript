"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LinkageRewardActivitySubView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    LinkageRewardActivityConfig_1 = require("./LinkageRewardActivityConfig"),
    LinkageRewardActivityController_1 = require("./LinkageRewardActivityController"),
    LinkageRewardActivityDefine_1 = require("./LinkageRewardActivityDefine"),
    LinkageRewardDayTextUtil_1 = require("./LinkageRewardDayTextUtil"),
    LinkageRewardRewardItem_1 = require("./LinkageRewardRewardItem"),
    LinkageRewardRewardItemA_1 = require("./LinkageRewardRewardItemA");
class LinkageRewardActivityTitle extends ActivityTitleTypeA_1.ActivityTitleTypeA {
    constructor() {
        super(...arguments), this.DHp = 3
    }
    ApplyLinkageSubTitleVisible(e) {
        this.GetText(this.DHp)?.SetUIActive(e)
    }
}
class LinkageRewardProgressPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText]
        ]
    }
    Refresh(e, i) {
        var t = Math.min(LinkageRewardProgressPanel.QUp.length, LinkageRewardProgressPanel.XUp.length),
            r = [...e].filter(e => 0 < e.RewardTime).sort((e, i) => e.RewardTime - i.RewardTime).slice(0, t);
        if (r.length < t) {
            for (const h of LinkageRewardProgressPanel.QUp) this.GetSprite(h)?.SetUIActive(!1);
            for (const l of LinkageRewardProgressPanel.XUp) this.GetText(l)?.SetUIActive(!1)
        } else {
            var a = r.map(e => e.RewardTime);
            for (let e = 0; e < t; e++) {
                var s = r[e].RewardState,
                    n = LinkageRewardProgressPanel.XUp[e],
                    o = LinkageRewardProgressPanel.QUp[e],
                    n = this.GetText(n);
                n?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(n, "LimitTimeTitleShowTime", a[e]), (0, LinkageRewardDayTextUtil_1.applyLinkageRewardKeepMilestoneDayTextStyle)(n, s), this.zUp(o, s)
            }
            e = this.JUp(a, i), i = this.GetSprite(0);
            i?.SetUIActive(!0), i?.SetFillAmount(e)
        }
    }
    zUp(i, t) {
        const r = this.GetSprite(i);
        if (r) {
            let e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Locked;
            2 === t ? e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Received : 1 === t && (e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Receivable);
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
            i && (r.SetUIActive(!1), this.SetSpriteByPath(i, r, !1, void 0, () => {
                r.SetUIActive(!0)
            }))
        }
    }
    JUp(e, i) {
        var t = [Math.max(e[0], 0), Math.max(e[1], 0), Math.max(e[2], 0)],
            r = [LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtFirstStage, LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtSecondStage, LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtThirdStage],
            a = Math.max(i, 0);
        let s = 0,
            n = 0;
        for (let e = 0; e < t.length; e++) {
            var o, h = t[e],
                l = r[e];
            if (!(h <= a)) return o = Math.max(h - s, 1), o = (a - s) / o, o = Math.max(0, Math.min(o, 1)), n + (l - n) * o;
            s = h, n = l
        }
        return 1
    }
}
LinkageRewardProgressPanel.QUp = [1, 2, 3], LinkageRewardProgressPanel.XUp = [4, 5, 6];
class LinkageRewardActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ZUp = void 0, this.LNe = void 0, this.eDp = void 0, this.tDp = void 0, this.iDp = void 0, this.zNp = void 0, this.JNp = void 0, this.S9a = void 0, this.nDp = !1, this.ZNp = 0, this.wNe = e => {
            this.ActivityBaseData.Id === e && this.Z3e()
        }, this.aDp = () => {
            var e = new LinkageRewardRewardItem_1.LinkageRewardRewardItem;
            return e.OnClickToGet = this.rJs, e
        }, this.rJs = (e, i, t) => {
            this.Z3e();
            t = t ? Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn : Protocol_1.Aki.Protocol.QZC.Proto_NormalCheckIn;
            LinkageRewardActivityController_1.LinkageRewardActivityController.ClaimAllRewardsByController(this.ZUp.Id, e, t, () => {
                this.Z3e()
            })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem]
        ]
    }
    OnSetData() {
        this.ZUp = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0),
            e = (this.LNe = new LinkageRewardActivityTitle, await this.LNe.CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(1)),
            e = (this.eDp = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.eDp.CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(2)),
            e = (this.tDp = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.tDp.CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(3)),
            e = (this.iDp = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.iDp.CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(6)),
            i = this.GetHorizontalLayout(5),
            e = (i && e?.GetOwner() && (this.zNp = new GenericLayout_1.GenericLayout(i, this.aDp, e.GetOwner()), this.e3p(i)), this.GetItem(4));
        this.S9a = new LinkageRewardProgressPanel, await this.S9a.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnStart() {
        var e = this.rJs,
            e = (this.eDp.OnClickToGet = e, this.tDp.OnClickToGet = e, this.iDp.OnClickToGet = e, this.ZUp.LocalConfig),
            i = (this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle()), StringUtils_1.StringUtils.IsEmpty(e?.DescTheme) ? e?.Desc ?? "" : e.DescTheme),
            t = !StringUtils_1.StringUtils.IsEmpty(i);
        this.LNe.SetSubTitleVisible(t), t ? (this.LNe.SetSubTitleByTextId(i), (i = e?.DescThemeIcon) && this.LNe?.SetSubTitleIconByPath(i), this.LNe.SetSubTitleIconVisible(!!i)) : this.LNe.SetSubTitleIconVisible(!1), this.LNe.ApplyLinkageSubTitleVisible(t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    async OnBeforeShowSelfAsync() {
        this.nDp = !1, this.Z3e(), await Promise.resolve()
    }
    OnTimer(e) {
        this.FNe()
    }
    FNe() {
        var [e, i] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(e), e && this.LNe.SetTimeTextByText(i)
    }
    Z3e() {
        var e = this.ZUp.GetKeepRewardDataList();
        const i = this.ZUp.GetRewardDataList(),
            t = (this.D5p(this.eDp, e[0], 0), this.D5p(this.tDp, e[1], 1), this.D5p(this.iDp, e[2], 2), ++this.ZNp);
        this.zNp?.RefreshByData(i, () => {
            t === this.ZNp && (this.lDp(i), TimerSystem_1.TimerSystem.Next(() => {
                TimerSystem_1.TimerSystem.Next(() => {
                    this.x5p(i.length)
                })
            }))
        }), this.S9a?.Refresh(e, this.ZUp.GetCurrentCheckInDay())
    }
    e3p(i) {
        var e = i.GetOwner()?.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass());
        if (e) this.JNp = e;
        else {
            let e = i.RootUIComp?.GetParentAsUIItem();
            for (; e;) {
                var t = e.GetOwner()?.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass());
                if (t) return void(this.JNp = t);
                e = e.GetParentAsUIItem()
            }
        }
    }
    lDp(e) {
        var i;
        this.nDp || e.length <= 0 || this.ZUp.GetCurrentCheckInDay() < LinkageRewardActivitySubView._Dp || (this.nDp = !0, (i = this.JNp) && i.IsValid() && ((e = e.findIndex(e => 1 === e.RewardState)) < 0 || (e = this.zNp?.GetItemByIndex(e)) && e.IsValid() && i.ScrollToLeftLater(e, !1)))
    }
    x5p(e) {
        var i, t;
        !Info_1.Info.IsInGamepad() || e <= 0 || (e = this.B5p(e)) && e.IsValid() && (!(i = e.GetOwner()?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass())) || (t = ControllerHolder_1.ControllerHolder.UiNavigationNewController?.GetCurrentNavigationFocusListener()) && t.GroupName === i.GroupName || ControllerHolder_1.ControllerHolder.UiNavigationNewController?.SetNavigationFocusForView(e, !0))
    }
    B5p(i) {
        for (let e = 0; e < i; e++) {
            var t = this.zNp?.GetItemByIndex(e);
            if (t?.IsValid()) {
                var r = t.GetOwner()?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass());
                if (r && r.IsCanFocus() && r.IsInNormalScrollDisplayByGridActor() && r.IsInScrollOrLayoutCanFocus()) return t
            }
        }
        return this.zNp?.GetItemByIndex(0)
    }
    D5p(e, i, t) {
        e && (i ? (e.SetUiActive(!0), e.RefreshWithNextState(i, !1, t, 0 < t)) : e.SetUiActive(!1))
    }
}(exports.LinkageRewardActivitySubView = LinkageRewardActivitySubView)._Dp = 5;
//# sourceMappingURL=LinkageRewardActivitySubView.js.map