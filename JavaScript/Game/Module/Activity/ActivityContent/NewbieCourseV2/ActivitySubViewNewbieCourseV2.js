"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewNewbieCourseV2 = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityNewbieCourseV2Config_1 = require("./ActivityNewbieCourseV2Config");
NewbieCourseV2Define_1 = require("./NewbieCourseV2Define");
NewbieCourseV2Item_1 = require("./NewbieCourseV2Item");
NewbieCourseV2RewardBannerPanel_1 = require("./NewbieCourseV2RewardBannerPanel");
NEWCOMER_LOGO_MALE_RESOURCE_ID = "T_NewcomerLogoMale";
NEWCOMER_LOGO_FEMALE_RESOURCE_ID = "T_NewcomerLogoFemale";
class ActivitySubViewNewbieCourseV2 extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.mJ0 = void 0;
        this.CNe = void 0;
        this.oG0 = void 0;
        this.sGe = () =>
        {
            var e = new NewbieCourseV2Item_1.NewbieCourseV2Item;
            return this.CNe && e.SetActivityData(this.CNe), e
        };
        this.wNe = e =>
        {
            this.CNe && this.CNe.Id === e && this.Saf()
        };
        this.x2e = () =>
        {
            this.CNe && this.gJ0()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIText]]
    }
    OnSetData()
    {
        this.CNe = this.ActivityBaseData
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetButton(0);
        i = (e && (i = e.RootUIComp?.GetOwner() ?? e.GetOwner(); this.oG0 = new NewbieCourseV2RewardBannerPanel_1.NewbieCourseV2RewardBannerPanel; this.oG0.SetActivityId(this.CNe?.Id ?? 0), await this.oG0.CreateThenShowByActorAsync(i), e.RootUIComp.SetRaycastTarget(!1)), ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config.GetConfigList(this.CNe?.Id ?? 0));
        this.mJ0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.sGe; this.GetItem(3).GetOwner());
        this.ssv(), await this.mJ0.RefreshByDataAsync(i)
    }
    OnRefreshView()
    {
        this.gJ0()
    }
    OnTimer(e)
    {
        var i, t, s;
        this.ActivityBaseData && ([i, t] = this.GetTimeVisibleAndRemainTime(); s = this.GetText(6)) && (s.SetUIActive(i); s.SetText(t))
    }
    OnSequenceStart(e)
    {
        "Start" === e && this.mJ0?.PlayTurnAnimation()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e)
    }
    OnBeforeDestroy()
    {
        this.oG0?.Destroy();
        this.oG0 = void 0;
        for (const e of this.mJ0?.GetScrollItemList() ?? []) this.AddChild(e)
    }
    fJ0(e)
    {
        var i;
        return this.CNe && 0 !== e.length ? 0 <= (i = e.findIndex(e => 2 === this.CNe.GetRewardState(e.TargetLevel))) ? i : 0 <= (i = e.findIndex(e => 1 === this.CNe.GetRewardState(e.TargetLevel))) ? i : Math.max(e.length - 1, 0) : 0
    }
    gJ0()
    {
        this.Saf(), TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.CJ0()
        })
    }
    ssv()
    {
        var e;
        i = this.GetScrollViewWithScrollbar(2)?.GetContent();
        i && (i = i.GetComponentByClass(UE.UIVerticalLayout.StaticClass())) && ((e = i.GetPadding()).Top = NewbieCourseV2Define_1.NEWBIE_COURSE_V2_REWARD_LIST_CONTENT_TOP_PADDING; i.SetPadding(e))
    }
    CJ0()
    {
        var e, i;
        this.CNe && this.mJ0 && (e = ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config.GetConfigList(this.CNe.Id), (i = this.fJ0(e)) >= e.length || (e = this.GetScrollViewWithScrollbar(2), (i = this.mJ0.GetItemByIndex(i)) && (e.ScrollToTop((0, puerts_1.$ref)(new UE.Vector2D(e.ContentUIItem.RelativeLocation)), i), (i = e.ContentUIItem).SetAnchorOffsetY(i.GetAnchorOffsetY() - NewbieCourseV2Define_1.NEWBIE_COURSE_V2_REWARD_LIST_CONTENT_TOP_PADDING))))
    }
    Saf()
    {
        var e;
        i = ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerLevel() ?? 0;
        i = (this.GetText(1)?.SetText(i.toString()); this.GetText(5)?.SetText(this.CNe?.GetTitle() ?? ""); this.GetTexture(4));
        i && (e = 1 === (ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ?? 2) ? NEWCOMER_LOGO_MALE_RESOURCE_ID : NEWCOMER_LOGO_FEMALE_RESOURCE_ID; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && this.SetTextureByPath(e, i);
        this.oG0 && (this.oG0.SetActivityId(this.CNe?.Id ?? 0); this.oG0.RefreshWeaponPreviewEntrance());
        for (const t of this.mJ0?.GetScrollItemList() ?? []) t.RefreshCurrentState()
    }
}
exports.ActivitySubViewNewbieCourseV2 = ActivitySubViewNewbieCourseV2;
//# sourceMappingURL=ActivitySubViewNewbieCourseV2.js.map
