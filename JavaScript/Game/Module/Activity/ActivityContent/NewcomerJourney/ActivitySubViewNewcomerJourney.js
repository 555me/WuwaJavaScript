"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewNewcomerJourney = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
RoleController_1 = require("../../../RoleUi/RoleController");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityNewcomerJourneyController_1 = require("./ActivityNewcomerJourneyController");
NewcomerJourneyTabItem_1 = require("./NewcomerJourneyTabItem");
NewcomerJourneyTaskItem_1 = require("./NewcomerJourneyTaskItem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
NEWCOMER_LOGO_MALE_RESOURCE_ID = "T_NewcomerLogoMale";
NEWCOMER_LOGO_FEMALE_RESOURCE_ID = "T_NewcomerLogoFemale";
NEWCOMER_TIP_NORMAL_RESOURCE_ID = "T_RewardTipBgNor";
NEWCOMER_TIP_REWARD_RESOURCE_ID = "T_RewardTipBgReward";
class ActivitySubViewNewcomerJourney extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.TabLayout = void 0;
        this.TaskLayout = void 0;
        this.RewardLayout = void 0;
        this.boh = void 0;
        this.rF0 = void 0;
        this.DX0 = !1;
        this.oF0 = () =>
        {
            this.boh && this.boh.GetCanGetCharacter() && UiManager_1.UiManager.OpenView("NewcomerJourneyChoseRoleView", void 0, (e, i) =>
            {
                this.AddChild(UiManager_1.UiManager.GetView(i))
            })
        };
        this.nF0 = () =>
        {
            this.boh && this.rF0 && this.boh.GetChapterCanGetReward(this.rF0.Id) && (ActivityNewcomerJourneyController_1.ActivityNewcomerJourneyController.GetChapterReward(this.boh.Id; this.rF0.Id); this.DX0 = !0)
        };
        this.sF0 = () =>
        {
            var e;
            this.boh && (e = this.boh.GetPreviewCharacterList(), RoleController_1.RoleController.OpenRoleMainView(1, 0, e))
        };
        this.Hwn = () =>
        {
            var e = new NewcomerJourneyTabItem_1.NewcomerJourneyTabItem;
            return e.SetActivityData(this.boh);
            e.SetBtnClickCallback(this.l6c), e
        };
        this.l6c = (e, i) =>
        {
            this.rF0 = e;
            this.TabLayout?.GetGenericLayout()?.SelectGridProxy(i);
            this.aF0(!0)
        };
        this.VOe = () =>
        {
            var e = new NewcomerJourneyTaskItem_1.NewcomerJourneyTaskItem;
            return e.SetActivityData(this.boh), e
        };
        this.rOe = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () =>
            {
                var e;
                return !(!this.boh || !this.rF0) && (e = this.rF0.Id; this.boh.GetChapterRewardHasGet(e))
            }, e
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIText], [18, UE.UIText], [19, UE.UITexture], [20, UE.UIItem], [21, UE.UITexture], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.oF0], [10;
this.nF0], [14;
this.sF0]]
    }
    OnSetData()
    {
        this.boh = this.ActivityBaseData
    }
    lF0()
    {
        var e = this.boh.GetCharacterHasGet();
        i = this.boh.GetCanGetCharacter();
        this.GetItem(24).SetUIActive(i);
        this.GetItem(13).SetUIActive(i);
        this.GetButton(0)?.SetSelfInteractive(i);
        this.GetItem(23).SetUIActive(!e && !i);
        this.GetItem(20).SetUIActive(e);
        this.aav()
    }
    async OnBeforeStartAsync()
    {
        this.TaskLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.VOe);
        this.TabLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.Hwn);
        this.RewardLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.rOe), await Promise.resolve()
    }
    OnBeforeShow()
    {
        var e = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(this.boh.Id);
        e && this.GetText(17).ShowTextNew(e.Name);
        this.hav(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "NewPlayer_Adventure_001"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "NewPlayer_Adventure_002");
        this.lF0()
    }
    hav()
    {
        var e;
        i = this.GetTexture(19);
        i && (e = 1 === (ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ?? 2) ? NEWCOMER_LOGO_MALE_RESOURCE_ID : NEWCOMER_LOGO_FEMALE_RESOURCE_ID; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && this.SetTextureByPath(e, i)
    }
    aav()
    {
        var e;
        i = this.GetTexture(21);
        i && (e = this.boh.GetCanGetCharacter() ? NEWCOMER_TIP_REWARD_RESOURCE_ID : NEWCOMER_TIP_NORMAL_RESOURCE_ID; e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e)) && this.SetTextureByPath(e, i)
    }
    xX0()
    {
        var i = this.boh.GetChapterList();
        let t = -1;
        for (let e = 0; e < i.length && !this.boh.GetChapterIsLock(i[e].Id); e++)
            if (this.boh.GetChapterHasReward(i[e].Id))
            {
                t = e;
                break
            } if (-1 === t)
        {
            t = 0;
            var e = i[i.length - 1];
            r = this.boh.GetChapterTaskAllComplete(e.Id);
            for (let e = 0; e < i.length; e++)
            {
                if (r && !this.boh.GetChapterTaskAllComplete(i[e].Id))
                {
                    t = e;
                    break
                }
                r || this.boh.GetChapterIsLock(i[e].Id) || (t = e)
            }
        }
        return t
    }
    aF0(e)
    {
        var i, t;
        this.rF0 && (i = this.rF0.Id; t = this.boh.GetChapterRewardList(i); this.RewardLayout.RefreshByData(t); t = this.boh.GetChapterIsLock(i); this.GetScrollViewWithScrollbar(3).RootUIComp.SetUIActive(!t); this.GetItem(15).SetUIActive(t); this.GetText(6).SetUIActive(!t), t ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16); this.rF0.LockedDesc); this.GetItem(9).SetUIActive(!0); this.GetItem(22).SetUIActive(!1); this.SetButtonUiActive(10, !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "NewPlayer_Adventure_004")) : (t = this.boh.GetChapterTaskList(i); this.TaskLayout.RefreshByData(t, e ? () => this.TaskLayout?.PlayTurnAnimation() : void 0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5); this.rF0.ChapterTitle); t = this.boh.GetChapterCompleteNum(i); e = this.rF0.RewardUnlockCount; this.GetText(6).SetText(t + "/" + e); this.GetItem(9).SetUIActive(t < e); t = this.boh.GetChapterCanGetReward(i); this.SetButtonUiActive(10, t); e = this.boh.GetChapterRewardHasGet(i); this.GetItem(22).SetUIActive(e)))
    }
    OnSequenceStart(e)
    {
        "Start" === e && this.TaskLayout?.PlayTurnAnimation()
    }
    OnRefreshView()
    {
        const i = this.boh.GetChapterList();
        this.TabLayout.RefreshByData(i, () =>
        {
            let e = this.rF0 ? this.rF0.Sort - 1 : -1;
            e < 0 && (e = this.xX0());
            this.DX0 && (e = (e = this.boh.GetLastUnLockChapterIndex() - 1) < 0 ? 0 : e; this.DX0 = !1);
            this.rF0 = i[e];
            this.TabLayout.LateScrollToLeft(e);
            this.TabLayout.SelectGridProxy(e);
            this.aF0(!1);
            this.lF0()
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab; this.ActivityBaseData.Id)
    }
    OnTimer(e)
    {
        var i, t, r;
        this.ActivityBaseData && ([i, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.ActivityBaseData); r = this.GetText(18)) && (r.SetUIActive(i); r.SetText(t))
    }
}
exports.ActivitySubViewNewcomerJourney = ActivitySubViewNewcomerJourney;
//# sourceMappingURL=ActivitySubViewNewcomerJourney.js.map
