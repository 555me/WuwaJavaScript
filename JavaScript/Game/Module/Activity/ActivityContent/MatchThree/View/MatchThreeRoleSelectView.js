"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeRoleSelectView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivityMatchThreeConfig_1 = require("../Activity/ActivityMatchThreeConfig");
MatchThreeViewModel_1 = require("../Activity/MatchThreeViewModel");
MatchThreeDefine_1 = require("../MatchThreeDefine");
MatchThreeRoleToggleItem_1 = require("./MatchThreeRoleToggleItem");
MatchThreeSkillItem_1 = require("./MatchThreeSkillItem");
class MatchThreeRoleSelectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OPt = new MatchThreeViewModel_1.MatchThreeRoleSelectViewParams;
        this.CNe = void 0;
        this.tFe = void 0;
        this.qXC = void 0;
        this.m8t = void 0;
        this.m0o = [];
        this.Wlo = [];
        this.NOe = -1;
        this.IKS = !1;
        this.VWS = 0;
        this.TKS = () =>
        {
            var t = new MatchThreeRoleToggleItem_1.MatchThreeRoleToggleItem;
            return t.SetClickCallback((t, e) =>
            {
                this.slo(e, !0)
            }), t
        };
        this.KOe = () =>
        {
            this.slo(this.NOe - 1, !0)
        };
        this.QOe = () =>
        {
            this.slo(this.NOe + 1, !0)
        };
        this.RKS = () =>
        {
            this.CloseMe()
        };
        this.p5t = () =>
        {
            var t;
            this.A$v && this.CNe && this.OPt.ViewModel && (t = this.m0o[this.NOe])?.IsUnlocked && (this.OPt.ViewModel.SelectedRoleId = t.RoleId; this.CNe.SaveSelectedRoleId(this.OPt.ViewModel.ChapterData.Chapter, t.RoleId); this.OPt.OnRoleSelected?.(); this.IKS = !0; this.CloseMe())
        }
    }
    get GTr()
    {
        return this.OPt.Mode
    }
    get A$v()
    {
        return 0 === this.GTr
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.SpineSkeletonAnimationComponent], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIButtonComponent], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIButtonComponent]];
        this.BtnBindInfo = [[9;
this.KOe], [10;
this.QOe], [14;
this.RKS]]
    }
    async OnBeforeStartAsync()
    {
        return this.OPt = this.OpenParam instanceof MatchThreeViewModel_1.MatchThreeRoleSelectViewParams ? this.OpenParam : new MatchThreeViewModel_1.MatchThreeRoleSelectViewParams;
        this.CNe = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        this.A$v && (this.m8t = new ButtonItem_1.ButtonItem(this.GetButton(11).RootUIComp); this.m8t.SetFunction(this.p5t); this.aTd());
        this.qXC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => new MatchThreeSkillItem_1.MatchThreeSkillItem; this.GetItem(7).GetOwner());
        this.wKS();
        this.LKS(), Promise.resolve()
    }
    OnBeforeShow()
    {
        if (0 !== this.m0o.length)
        {
            this.NOe = -1;
            const t = this.PKS();
            this.A$v ? this.tFe?.RefreshByData(this.m0o, () =>
            {
                this.slo(t, !1)
            }) : this.slo(t, !1)
        }
    }
    OnBeforeDestroy()
    {
        this.GetSpine(0)?.AnimationComplete.Clear();
        this.IKS || this.OPt.OnClosed?.()
    }
    OnAfterDestroy()
    {
        1 === this.GTr && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeRoleUnlockViewClosed")
    }
    aTd()
    {
        var t = (this.GetItem(3) ?? this.GetItem(2))?.GetOwner();
        t = t?.GetComponentByClass(UE.UIHorizontalLayout.StaticClass()) ?? t?.GetComponentByClass(UE.UIVerticalLayout.StaticClass()) ?? t?.GetComponentByClass(UE.UIGridLayout.StaticClass());
        t && (this.tFe = new GenericLayout_1.GenericLayout(t; this.TKS; this.GetItem(4).GetOwner()))
    }
    LKS()
    {
        var t = this.A$v;
        this.GetItem(2)?.SetUIActive(t);
        this.GetButton(9)?.RootUIComp.SetUIActive(t);
        this.GetButton(10)?.RootUIComp.SetUIActive(t);
        this.GetButton(11)?.RootUIComp.SetUIActive(t);
        this.GetItem(12)?.SetUIActive(1 === this.GTr);
        this.GetText(13)?.SetUIActive(!1);
        this.GetButton(14)?.RootUIComp.SetUIActive(!0)
    }
    wKS()
    {
        if (this.m0o.length = 0; this.CNe)
            for (const t of this.A$v ? ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetAllRoleConfigs() : [ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetRoleConfig(this.OPt.FocusRoleId)].filter(t => !!t)) this.m0o.push(this.bKS(t))
    }
    bKS(t)
    {
        var e = new MatchThreeRoleToggleItem_1.MatchThreeRoleToggleData;
        return e.RoleId = t.Id;
        e.IsUnlocked = this.CNe.IsRoleUnlocked(t.Id);
        e.PreLevel = t.PreLevel;
        e.ShowRedDot = this.CNe.HasNewRoleRedDot(t.Id), e
    }
    PKS()
    {
        const e = this.A$v ? this.OPt.ViewModel?.SelectedRoleId ?? 0 : this.OPt.FocusRoleId;
        var t = this.m0o.findIndex(t => t.RoleId === e);
        return 0 <= t ? t : 0
    }
    slo(t, e)
    {
        t < 0 || t >= this.m0o.length || (t === this.NOe ? this.DKS(this.m0o[t]) : (this.NOe = t, e && this.PlayOrReplaySequence(MatchThreeDefine_1.ROLE_SELECT_SWITCH_SEQUENCE); this.A$v && this.tFe?.SelectGridProxy(t); this.DKS(this.m0o[t]); this.kIi()))
    }
    DKS(t)
    {
        this.CNe && t.ShowRedDot && t.IsUnlocked && (this.CNe.MarkNewRoleRedDotClicked(t.RoleId); t.ShowRedDot = !1; this.A$v) && this.tFe?.GetLayoutItemByIndex(this.NOe)?.Refresh(t, !0; this.NOe)
    }
    kIi()
    {
        var t, e, i;
        !this.CNe || this.NOe < 0 || this.NOe >= this.m0o.length || (t = this.m0o[this.NOe], (e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetRoleConfig(t.RoleId)) && (t.IsUnlocked = this.CNe.IsRoleUnlocked(e.Id), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), e.Name); this.P3l(e); i = !this.A$v || t.IsUnlocked; this.GetItem(8)?.SetUIActive(this.A$v && !t.IsUnlocked); this.GetScrollViewWithScrollbar(5)?.RootUIComp.SetUIActive(i), i && this.J_p(e); this.A$v) && (this.GetButton(9)?.RootUIComp.SetUIActive(0 < this.NOe); this.GetButton(10)?.RootUIComp.SetUIActive(this.NOe < this.m0o.length - 1); this.m8t?.SetEnableClick(t.IsUnlocked); this.m8t?.SetLocalTextNew(t.IsUnlocked ? MatchThreeDefine_1.ROLE_SELECT_CONFIRM_TEXT_ID : MatchThreeDefine_1.ROLE_LOCK_BUTTON_TEXT_ID)))
    }
    async P3l(t)
    {
        var e;
        i = this.GetSpine(0);
        i && t.SpineAtlasPath && t.SpineSkeletonDataPath && (e = ++this.VWS, await this.SetSpineAssetByPath(t.SpineAtlasPath, t.SpineSkeletonDataPath, i); e === this.VWS) && i.IsValid() && (i.AnimationComplete.Clear(); i.SetTimeScale(1); i.SetAnimation(0; 1 === this.GTr ? MatchThreeDefine_1.ROLE_SPINE_POSE_ANIM : MatchThreeDefine_1.ROLE_SPINE_IDLE_ANIM, !0))
    }
    J_p(t)
    {
        this.Wlo.length = 0;
        for (const i of t.Skills)
        {
            var e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetSkillConfig(i);
            e && this.Wlo.push(e)
        }
        this.qXC?.RefreshByData(this.Wlo)
    }
}
exports.MatchThreeRoleSelectView = MatchThreeRoleSelectView;
//# sourceMappingURL=MatchThreeRoleSelectView.js.map
