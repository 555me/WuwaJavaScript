"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LinkageRewardActivitySubView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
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
        super(...arguments), this.rzp = 3
    }
    ApplyLinkageSubTitleVisible(e) {
        this.GetText(this.rzp)
            ?.SetUIActive(e)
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
        var t = Math.min(LinkageRewardProgressPanel.r2p.length, LinkageRewardProgressPanel.o2p.length),
            r = [...e].filter(e => 0 < e.RewardTime)
            .sort((e, i) => e.RewardTime - i.RewardTime)
            .slice(0, t);
        if (r.length < t) {
            for (const h of LinkageRewardProgressPanel.r2p) this.GetSprite(h)
                ?.SetUIActive(!1);
            for (const o of LinkageRewardProgressPanel.o2p) this.GetText(o)
                ?.SetUIActive(!1)
        } else {
            e = r.map(e => e.RewardTime);
            for (let e = 0; e < t; e++) {
                var s = r[e].RewardState,
                    a = LinkageRewardProgressPanel.o2p[e],
                    n = LinkageRewardProgressPanel.r2p[e],
                    a = this.GetText(a);
                a?.SetUIActive(!0), (0, LinkageRewardDayTextUtil_1.applyLinkageRewardDayTextStyle)(a, s), this
                    .s2p(n, s)
            }
            e = this.a2p(e, i), i = this.GetSprite(0);
            i?.SetUIActive(!0), i?.SetFillAmount(e)
        }
    }
    s2p(i, t) {
        const r = this.GetSprite(i);
        if (r) {
            let e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Locked;
            2 === t ? e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Received : 1 ===
                t && (e = LinkageRewardActivityDefine_1.linkageRewardProgressPointSpriteIds.Receivable);
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
            i && (r.SetUIActive(!1), this.SetSpriteByPath(i, r, !1, void 0, () => {
                r.SetUIActive(!0)
            }))
        }
    }
    a2p(e, i) {
        var t = [Math.max(e[0], 0), Math.max(e[1], 0), Math.max(e[2], 0)],
            r = [LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtFirstStage,
                LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtSecondStage,
                LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtThirdStage
            ],
            s = Math.max(i, 0);
        let a = 0,
            n = 0;
        for (let e = 0; e < t.length; e++) {
            var h, o = t[e],
                d = r[e];
            if (!(o <= s)) return h = Math.max(o - a, 1), h = (s - a) / h, h = Math.max(0, Math.min(h, 1)), n +
                (d - n) * h;
            a = o, n = d
        }
        return LinkageRewardActivityConfig_1.linkageRewardProgressFillKeyFrames.AtThirdStage
    }
}
LinkageRewardProgressPanel.r2p = [1, 2, 3], LinkageRewardProgressPanel.o2p = [4, 5, 6];
class LinkageRewardActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
        constructor() {
            super(...arguments), this.h2p = void 0, this.LNe = void 0, this.l2p = void 0, this._2p = void 0, this
                .u2p = void 0, this.P9p = void 0, this.U9p = void 0, this.S9a = void 0, this.m2p = !1, this.A9p = 0,
                this.Ql0 = !1, this.uc0 = -1, this.cc0 = 0, this.dc0 = !0, this.wNe = e => {
                    this.ActivityBaseData.Id === e && this.Xl0()
                }, this.f2p = () => {
                    var e = new LinkageRewardRewardItem_1.LinkageRewardRewardItem;
                    return e.OnClickToGet = this.rJs, e
                }, this.rJs = (e, i, t) => {
                    t = t ? Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn : Protocol_1.Aki.Protocol.QZC
                        .Proto_NormalCheckIn;
                    LinkageRewardActivityController_1.LinkageRewardActivityController.ClaimAllRewardsByController(
                        this.h2p.Id, e, t, () => {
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
            this.h2p = this.ActivityBaseData
        }
        async OnBeforeStartAsync() {
            var e = this.GetItem(0),
                e = (this.LNe = new LinkageRewardActivityTitle, await this.LNe.CreateThenShowByActorAsync(e
                    .GetOwner()), this.GetItem(1)),
                e = (this.l2p = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.l2p
                    .CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(2)),
                e = (this._2p = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this._2p
                    .CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(3)),
                e = (this.u2p = new LinkageRewardRewardItemA_1.LinkageRewardRewardItemA, await this.u2p
                    .CreateThenShowByActorAsync(e.GetOwner()), this.GetItem(6)),
                i = this.GetHorizontalLayout(5),
                e = (i && e?.GetOwner() && (this.P9p = new GenericLayout_1.GenericLayout(i, this.f2p, e.GetOwner()),
                    this.D9p(i)), this.GetItem(4));
            this.S9a = new LinkageRewardProgressPanel, await this.S9a.CreateThenShowByActorAsync(e.GetOwner())
        }
        OnStart() {
            var e = this.rJs;
            this.l2p.OnClickToGet = e, this._2p.OnClickToGet = e, this.u2p.OnClickToGet = e, this.LNe
                .SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData
                .GetTitle()), this.LNe.SetSubTitleVisible(!1), this.LNe.SetSubTitleIconVisible(!1), this.LNe
                .ApplyLinkageSubTitleVisible(!1)
        }
        OnRefreshView() {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, this.ActivityBaseData.Id)
        }
        OnAddEventListener() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
        }
        OnRemoveEventListener() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
        }
        async OnBeforeShowSelfAsync() {
            this.m2p = !1, this.uc0 = -1, this.cc0 = 0, this.dc0 = !0, this.Z3e(!0), await Promise.resolve()
        }
        OnCommonViewStateChange(e) {
            this.dc0 = !e, this.dc0 && 0 <= this.uc0 && this.mc0(this.h2p.GetRewardDataList()
                .length)
        }
        OnTimer(e) {
            this.FNe()
        }
        FNe() {
            var [e, i] = this.GetTimeVisibleAndRemainTime();
            this.LNe.SetTimeTextVisible(e), e && this.LNe.SetTimeTextByText(i)
        }
        Xl0() {
            this.Ql0 || (this.Ql0 = !0, TimerSystem_1.TimerSystem.Next(() => {
                this.Ql0 = !1, this.Z3e()
            }))
        }
        Z3e(e = !1) {
            var i = this.h2p.GetKeepRewardDataList();
            const t = this.h2p.GetRewardDataList(),
                r = (this.Z$p(this.l2p, i[0], 0), this.Z$p(this._2p, i[1], 1), this.Z$p(this.u2p, i[2], 2), ++this
                    .A9p);
            this.P9p?.RefreshByData(t, () => {
                var e;
                r === this.A9p && (e = this.gc0(t), this.uc0 = e, this.p2p(e), this.mc0(t.length))
            }, e), this.S9a?.Refresh(i, this.h2p.GetCurrentCheckInDay())
        }
        D9p(i) {
            var e = i.GetOwner()
                ?.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass());
            if (e) this.U9p = e;
            else {
                let e = i.RootUIComp?.GetParentAsUIItem();
                for (; e;) {
                    var t = e.GetOwner()
                        ?.GetComponentByClass(UE.UIScrollViewWithScrollbarComponent.StaticClass());
                    if (t) return void(this.U9p = t);
                    e = e.GetParentAsUIItem()
                }
            }
        }
        p2p(e) {
            var i;
            this.m2p || e < 0 || (this.m2p = !0, (i = this.U9p) && i.IsValid() && (e = this.P9p?.GetItemByIndex(e))
                ?.IsValid() && i.ScrollToLeftLater(e, !1))
        }
        gc0(i) {
            for (let e = 0; e < i.length; e++)
                if (1 === i[e].RewardState) return e;
            var e = i.findIndex(e => 0 === e.RewardState);
            if (0 <= e) return e;
            for (let e = i.length - 1; 0 <= e; e--)
                if (2 === i[e].RewardState) return e;
            return 0
        }
        fc0(e, i) {
            var t;
            return !(!Info_1.Info.IsInGamepad() || i <= 0 || e < 0 || !this.dc0 || !(i = this.Cc0(e, i))
                ?.IsValid() || !(t = i.GetOwner()
                    ?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass())) || ((e = this.P9p
                        ?.GetItemByIndex(e))
                    ?.IsValid() && this.U9p?.ScrollToLeftLater(e, !1), (e = ControllerHolder_1.ControllerHolder
                        .UiNavigationNewController?.GetCurrentNavigationFocusListener()) && e.GroupName !== t
                    .GroupName) || (ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    ?.SetNavigationFocusForView(i, !0), 0))
        }
        mc0(e) {
            var i;
            !Info_1.Info.IsInGamepad() || e <= 0 || this.dc0 && (i = ++this.cc0, this.pc0(i, e,
                LinkageRewardActivitySubView.vc0))
        }
        pc0(e, i, t) {
            TimerSystem_1.TimerSystem.Next(() => {
                e !== this.cc0 || this.fc0(this.uc0, i) || t <= 0 || this.pc0(e, i, t - 1)
            })
        }
        Cc0(e, i) {
            e = (this.P9p?.GetLayoutItemByIndex(e))
                ?.GetNavigationFocusItem();
            return e?.IsValid() ? e : void 0
        }
        Z$p(e, i, t) {
            e && (i ? (e.SetUiActive(!0), e.RefreshWithNextState(i, !1, t, 0 < t)) : e.SetUiActive(!1))
        }
    }(exports.LinkageRewardActivitySubView = LinkageRewardActivitySubView)
    .vc0 = 600;
//# sourceMappingURL=LinkageRewardActivitySubView.js.map
