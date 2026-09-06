"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeLevelDetailView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivityMatchThreeConfig_1 = require("../Activity/ActivityMatchThreeConfig");
MatchThreeViewModel_1 = require("../Activity/MatchThreeViewModel");
MatchThreeDefine_1 = require("../MatchThreeDefine");
MatchThreeDifficultyTabItem_1 = require("./MatchThreeDifficultyTabItem");
MatchThreeLevelDetailTipsPanel_1 = require("./MatchThreeLevelDetailTipsPanel");
class MatchThreeLevelDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.WXl = void 0;
        this.FWS = void 0;
        this.NWS = void 0;
        this.yil = void 0;
        this.CNe = void 0;
        this.VWS = 0;
        this.HWS = 0;
        this.tgM = !1;
        this.jWS = () =>
        {
            var t = void 0 !== this.CNe && (this.CNe.HasSelectRoleBtnRedDot() || this.CNe.HasAnyNewRoleRedDot());
            this.GetItem(16)?.SetUIActive(t)
        };
        this.$WS = () =>
        {
            var t;
            this.yil && !this.tgM && (this.CNe?.MarkSelectRoleBtnRedDotClicked(); this.jWS(), (t = new MatchThreeViewModel_1.MatchThreeRoleSelectViewParams).Mode = 0; t.ViewModel = this.yil; t.OnRoleSelected = this.WWS, ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenRoleSelect(t))
        };
        this.WWS = () =>
        {
            this.sFe();
            this.U5t();
            this.jWS()
        };
        this.KWS = () =>
        {
            this.yil && !this.tgM && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(this.yil.CurrentLevelId; this.yil.SelectedRoleId, !1)
        };
        this.PiC = () =>
        {
            this.yil && this.CNe && !this.tgM && (this.yil.SelectedRoleId <= 0 ? this.$WS() : 0 < this.yil.DifficultyIndex && !this.CNe.CheckChallengeComplete(this.yil.ChapterData.NormalLevelId) || (this.igM(!0), ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.TryEnterLevel(this.yil.CurrentLevelId; this.yil.SelectedRoleId; t =>
            {
                t || this.IsDestroyOrDestroying || this.igM(!1)
            })))
        };
        this.I5t = () =>
        {
            this.tgM || UiManager_1.UiManager.CloseView("MatchThreeLevelDetailView")
        };
        this.fFo = () =>
        {
            !this.tgM && this.CNe?.LocalConfig && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.CNe.LocalConfig.HelpId)
        };
        this.n5S = t =>
        {
            this.pO()
        };
        this.g3e = t =>
        {
            this.CNe && t.has(this.CNe.Id) && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIExtendToggle], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UISprite], [8, UE.UISprite], [9, UE.SpineSkeletonAnimationComponent], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIExtendToggle], [15, UE.SpineSkeletonAnimationComponent], [16, UE.UIItem]];
        this.BtnBindInfo = [[6;
this.$WS]]
    }
    async OnBeforeStartAsync()
    {
        this.yil = this.OpenParam;
        this.CNe = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.I5t);
        this.lqe.SetHelpBtnActive(!0);
        this.lqe.SetHelpCallBack(this.fFo);
        this.CNe && this.lqe.SetTitle(this.CNe.GetTitle() ?? "");
        this.WXl = new MatchThreeLevelDetailTipsPanel_1.MatchThreeLevelDetailTipsPanel;
        this.WXl.SetConfirmCallback(this.PiC);
        this.WXl.SetLevelDetailCallback(this.KWS), await this.WXl.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), await this.QWS();
        this.XWS()
    }
    async QWS()
    {
        var t = this.yil?.ChapterData.NormalLevelId ?? 0;
        i = this.GetExtendToggle(2)?.GetOwner();
        i = (i && (this.FWS = new MatchThreeDifficultyTabItem_1.MatchThreeDifficultyTabItem; this.FWS.GridIndex = 0; this.FWS.SetNormalLevelId(t), await this.FWS.CreateThenShowByActorAsync(i)); this.GetExtendToggle(14)?.GetOwner());
        i && (this.NWS = new MatchThreeDifficultyTabItem_1.MatchThreeDifficultyTabItem; this.NWS.GridIndex = 1; this.NWS.SetNormalLevelId(t), await this.NWS.CreateThenShowByActorAsync(i))
    }
    OnBeforeShow()
    {
        this.igM(!1);
        this.pO(), ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.TryShowPendingRoleUnlockTips(this.jWS)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.g3e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeRoleNewRedDotUpdate; this.jWS)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.g3e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeRoleNewRedDotUpdate; this.jWS)
    }
    XWS()
    {
        this.yil && this.CNe && (0 < this.yil.SelectedRoleId && this.CNe.IsRoleUnlocked(this.yil.SelectedRoleId) || (this.yil.SelectedRoleId = this.CNe.ResolvePreferredRoleId(this.yil.CurrentLevelId)))
    }
    pO()
    {
        this.yil && this.CNe && (this.YWS(); this.zWS(); this.l3e(); this.JWS(); this.WXl?.Refresh(this.yil; this.CNe); this.XWS(); this.U5t(); this.jWS())
    }
    YWS()
    {
        this.yil && this.CNe && (this.yil.DifficultyIndex = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.ResolveDefaultDifficultyIndex(this.yil.ChapterData; this.CNe))
    }
    JWS()
    {
        var t;
        this.yil && (t = this.yil.ChapterData.IsEndless; this.GetItem(11)?.SetUIActive(!t); this.GetItem(13)?.SetUIActive(t))
    }
    zWS()
    {
        var t, i;
        this.yil && this.CNe && (t = this.yil.ChapterData.IsEndless; this.GetItem(1)?.SetUIActive(!t), t || (t = 1 < this.yil.ChapterData.LevelIds.length; this.NWS?.GetRootItem()?.SetUIActive(t); this.GetExtendToggle(14)?.RootUIComp.SetUIActive(t), !t && 0 < this.yil.DifficultyIndex && (this.yil.DifficultyIndex = 0); i = this.yil.ChapterData.NormalLevelId; this.FWS?.SetNormalLevelId(i); this.NWS?.SetNormalLevelId(i), (i = this.CNe.GetLevelConfig(i)) && this.FWS && this.FWS.Refresh(i; 0 === this.yil.DifficultyIndex, 0), (i = t ? this.CNe.GetLevelConfig(this.yil.ChapterData.HardLevelId) : void 0) && this.NWS && this.NWS.Refresh(i, 0 < this.yil.DifficultyIndex, 1); this.ZWS()))
    }
    ZWS()
    {
        var t;
        this.yil && (t = 0 < this.yil.DifficultyIndex; this.FWS?.SetToggleActive(!t); this.NWS?.SetToggleActive(t))
    }
    ChangeDifficultyIndex(t)
    {
        this.tgM || !this.yil || !this.CNe || t < 0 || t >= this.yil.ChapterData.LevelIds.length || (t === this.yil.DifficultyIndex ? this.ZWS() : (this.yil.DifficultyIndex = t; this.sFe(); this.ZWS(); this.WXl?.Refresh(this.yil; this.CNe); this.XWS(); this.U5t()))
    }
    sFe()
    {
        this.UiViewSequence?.StopPrevSequence(!1, !0);
        this.PlayOrReplaySequence("Switch")
    }
    l3e()
    {
        var t, i;
        this.yil && this.CNe && (i = this.yil.ChapterData.IsEndless; this.GetItem(3)?.SetUIActive(i); t = this.GetText(4), i) && t && (i = this.CNe.GetEndlessBestScore(this.yil.ChapterData), LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, 0 < i ? MatchThreeDefine_1.ENDLESS_SCORE_TEXT_ID : MatchThreeDefine_1.ENDLESS_NO_SCORE_TEXT_ID, i.toString()))
    }
    U5t()
    {
        var t;
        this.yil && (t = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetRoleConfig(this.yil.SelectedRoleId)) && (this.tje(t); this.P3l(t); this.eKS(t); this.tKS(t))
    }
    tje(t)
    {
        var i = this.GetText(10);
        i && (t.Name ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(i, t.Name) : i.SetText(""))
    }
    async P3l(t)
    {
        return this.iKS(this.GetSpine(9), t, !0)
    }
    async eKS(t)
    {
        return this.iKS(this.GetSpine(15), t, !1)
    }
    async iKS(t, i, e)
    {
        var h;
        t && i.SpineAtlasPath && i.SpineSkeletonDataPath && (h = e ? ++this.VWS : ++this.HWS, await this.SetSpineAssetByPath(i.SpineAtlasPath, i.SpineSkeletonDataPath, t); h === (e ? this.VWS : this.HWS)) && t.IsValid() && (t.SetTimeScale(1); t.SetAnimation(0, MatchThreeDefine_1.ROLE_SPINE_IDLE_ANIM, !0))
    }
    tKS(t)
    {
        this.rKS(7, t.Skills[0] ?? 0);
        this.rKS(8, t.Skills[1] ?? 0)
    }
    rKS(t, i)
    {
        t = this.GetSprite(t);
        t && ((i = 0 < i ? ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetSkillConfig(i) : void 0)?.Icon ? (t.SetUIActive(!0); this.SetSpriteByPath(i.Icon, t, !1)) : t.SetUIActive(!1))
    }
    igM(t)
    {
        t = !(this.tgM = t);
        this.GetButton(6)?.SetSelfInteractive(t);
        this.lqe?.GetCloseBtn()?.SetSelfInteractive(t);
        this.lqe?.GetHelpBtn()?.SetSelfInteractive(t);
        this.GetExtendToggle(2)?.SetSelfInteractive(t);
        this.GetExtendToggle(14)?.SetSelfInteractive(t);
        this.FWS?.SetInteractive(t);
        this.NWS?.SetInteractive(t);
        this.WXl?.SetChallengeInteractive(t)
    }
}
exports.MatchThreeLevelDetailView = MatchThreeLevelDetailView;
//# sourceMappingURL=MatchThreeLevelDetailView.js.map
