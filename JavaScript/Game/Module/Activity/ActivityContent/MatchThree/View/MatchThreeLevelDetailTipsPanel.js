"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeLevelDetailTipsPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
ActivityMatchThreeConfig_1 = require("../Activity/ActivityMatchThreeConfig");
MatchThreeDefine_1 = require("../MatchThreeDefine");
class MatchThreeLevelDetailTipsPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.T8e = void 0;
        this.osa = void 0;
        this.UWS = void 0;
        this.CNe = void 0;
        this.x9l = 0;
        this.rOe = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = this.BWS, e
        };
        this.BWS = e => !!this.CNe && 0 < this.x9l && this.CNe.CheckChallengeComplete(this.x9l);
        this.p5t = () => this.osa?.();
        this.dfv = () => this.UWS?.()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIText]];
        this.BtnBindInfo = [[9;
this.p5t], [6;
this.dfv]]
    }
    async OnBeforeStartAsync()
    {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.rOe; this.GetItem(8)?.GetOwner()), await Promise.resolve()
    }
    SetConfirmCallback(e)
    {
        this.osa = e
    }
    SetLevelDetailCallback(e)
    {
        this.UWS = e
    }
    SetChallengeInteractive(e)
    {
        this.GetButton(9)?.SetSelfInteractive(e);
        this.GetButton(6)?.SetSelfInteractive(e);
        this.GetScrollViewWithScrollbar(7)?.SetRayCastTargetForScrollView(e)
    }
    Refresh(e, i)
    {
        this.CNe = i;
        this.x9l = e.CurrentLevelId;
        var t = i.GetLevelConfig(this.x9l);
        h = e.ChapterData.IsEndless;
        this.xWS(h);
        this.iHd(t; this.x9l);
        this.jqe(t);
        this.kWS(e, i, h)
    }
    iHd(e, i)
    {
        var t = e ? ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.BuildLevelDetailTitle(e) : "";
        MatchThreeLevelDetailTipsPanel.rNt(this.GetText(0), t);
        this.BLl(e);
        this.GWS(e, i);
        this.OWS(i);
        this.GetButton(6)?.RootUIComp.SetUIActive(ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.HasLevelEnvironments(i))
    }
    BLl(e)
    {
        var i = this.GetText(11);
        i && ((e = e?.Description) ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(i, e) : i.SetUIActive(!0))
    }
    GWS(e, i)
    {
        var t;
        h = this.GetText(4);
        h && (e?.EndLess ? (h.SetUIActive(!0), LguiUtil_1.LguiUtil.TrySetLocalTextNew(h, MatchThreeDefine_1.STAGE_GOAL_ENDLESS_TEXT_ID)) : !(e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetGameplayConfig(i)) || e.Goal.length <= 0 || (e = (i = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetGoalConfig(e.Goal[0]))?.CondDesc, !i) || !e || i.Params.length <= 0 ? h.SetUIActive(!1) : (h.SetUIActive(!0); 2 === (t = i.CondType) || 3 === t ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(h, e, i.Params[0], ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetGoalPieceDisplayName(i)) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(h, e, i.Params[0])))
    }
    OWS(e)
    {
        var i = this.GetText(5);
        i && ((e = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetLevelEnvironmentDescTextId(e)) ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(i, e) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(i, MatchThreeDefine_1.ENV_NO_EFFECT_TEXT_ID))
    }
    static rNt(e, i)
    {
        e && (e.SetUIActive(!!i), i) && e.SetText(i)
    }
    jqe(e)
    {
        e = e?.RewardDrop ?? 0;
        e = 0 < e ? ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e) : [];
        this.T8e?.RefreshByData(e);
        this.GetScrollViewWithScrollbar(7)?.RootUIComp.SetUIActive(0 < e.length)
    }
    kWS(e, i, t)
    {
        t = !t && 0 < e.DifficultyIndex && !i.CheckChallengeComplete(e.ChapterData.NormalLevelId);
        this.GetButton(9)?.RootUIComp.SetUIActive(!t);
        i = this.GetItem(10);
        i?.SetUIActive(t), t && MatchThreeLevelDetailTipsPanel.qWS(i)
    }
    static qWS(e)
    {
        e = e?.GetOwner();
        if (e)
        {
            var i = UE.LGUIBPLibrary.GetComponentsInChildren(e, UE.UIText.StaticClass(), !0);
            for (let e = 0; e < i.Num(); e++)
            {
                var t = i.Get(e);
                t && LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.HARD_LOCK_TIPS_TEXT_ID)
            }
        }
    }
    xWS(e)
    {
        var e = e ? MatchThreeDefine_1.LEVEL_DETAIL_INFO_TITLE_BG_ENDLESS : MatchThreeDefine_1.LEVEL_DETAIL_INFO_TITLE_BG_NORMAL;
        i = this.GetSprite(2);
        i = (i && this.SetSpriteByPath(e, i, !1); this.GetSprite(3));
        i && this.SetSpriteByPath(e, i, !1)
    }
}
exports.MatchThreeLevelDetailTipsPanel = MatchThreeLevelDetailTipsPanel;
//# sourceMappingURL=MatchThreeLevelDetailTipsPanel.js.map
