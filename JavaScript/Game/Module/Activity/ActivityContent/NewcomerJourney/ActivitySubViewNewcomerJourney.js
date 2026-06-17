"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySubViewNewcomerJourney = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    UiNavigationNewController_1 = require("../../../UiNavigation/New/UiNavigationNewController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityNewcomerJourneyController_1 = require("./ActivityNewcomerJourneyController"),
    NewcomerJourneyTabItem_1 = require("./NewcomerJourneyTabItem"),
    NewcomerJourneyTaskItem_1 = require("./NewcomerJourneyTaskItem"),
    NEWCOMER_LOGO_MALE_RESOURCE_ID = "T_NewcomerLogoMale",
    NEWCOMER_LOGO_FEMALE_RESOURCE_ID = "T_NewcomerLogoFemale";
class ActivitySubViewNewcomerJourney extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.TabLayout = void 0, this.TaskLayout = void 0, this.RewardLayout = void 0, this
            .boh = void 0, this.rF0 = void 0, this.DX0 = !1, this.oF0 = () => {
                this.boh && this.boh.GetCanGetCharacter() && UiManager_1.UiManager.OpenView(
                    "NewcomerJourneyChoseRoleView", void 0, (e, i) => {
                        this.AddChild(UiManager_1.UiManager.GetView(i))
                    })
            }, this.nF0 = () => {
                this.boh && this.rF0 && this.boh.GetChapterCanGetReward(this.rF0.Id) && (
                    ActivityNewcomerJourneyController_1.ActivityNewcomerJourneyController.GetChapterReward(
                        this.boh.Id, this.rF0.Id), this.DX0 = !0)
            }, this.sF0 = () => {
                var e;
                this.boh && (e = this.boh.GetPreviewCharacterList(), RoleController_1.RoleController
                    .OpenRoleMainView(1, 0, e))
            }, this.Hwn = () => {
                var e = new NewcomerJourneyTabItem_1.NewcomerJourneyTabItem;
                return e.SetActivityData(this.boh), e.SetBtnClickCallback(this.l6c), e
            }, this.l6c = (e, i) => {
                this.rF0 = e, this.TabLayout?.GetGenericLayout()
                    ?.SelectGridProxy(i), this.aF0()
            }, this.VOe = () => {
                var e = new NewcomerJourneyTaskItem_1.NewcomerJourneyTaskItem;
                return e.SetActivityData(this.boh), e
            }, this.rOe = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = () => {
                    var e;
                    return !(!this.boh || !this.rF0) && (e = this.rF0.Id, this.boh.GetChapterRewardHasGet(
                        e))
                }, e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIText],
            [18, UE.UIText],
            [17, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.oF0],
            [10, this.nF0],
            [14, this.sF0]
        ]
    }
    OnSetData() {
        this.boh = this.ActivityBaseData
    }
    lF0() {
        var e = this.boh.GetCanGetCharacter();
        this.GetItem(13)
            .SetUIActive(e), this.GetButton(0)
            ?.SetSelfInteractive(e)
    }
    async OnBeforeStartAsync() {
        this.TaskLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3),
                this.VOe), this.TabLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(1), this.Hwn), this.RewardLayout = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.rOe), await Promise.resolve()
    }
    OnBeforeShow() {
        var e, i = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(this.boh.Id),
            i = (i && this.GetText(18)
                .ShowTextNew(i.Name), this.GetTexture(17));
        i && (e = 1 === (ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ?? 2) ?
                NEWCOMER_LOGO_MALE_RESOURCE_ID : NEWCOMER_LOGO_FEMALE_RESOURCE_ID, e = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath(e)) && this.SetTextureByPath(e, i), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(11), "NewPlayer_Adventure_001"), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(12), "NewPlayer_Adventure_002"), this.lF0()
    }
    xX0() {
        var i = this.boh.GetChapterList();
        let t = -1;
        for (let e = 0; e < i.length && !this.boh.GetChapterIsLock(i[e].Id); e++)
            if (this.boh.GetChapterHasReward(i[e].Id)) {
                t = e;
                break
            } if (-1 === t) {
            t = 0;
            var e = i[i.length - 1],
                r = this.boh.GetChapterTaskAllComplete(e.Id);
            for (let e = 0; e < i.length; e++) {
                if (r && !this.boh.GetChapterTaskAllComplete(i[e].Id)) {
                    t = e;
                    break
                }
                r || this.boh.GetChapterIsLock(i[e].Id) || (t = e)
            }
        }
        return t
    }
    aF0() {
        var e, i, t;
        this.rF0 && (e = this.rF0.Id, t = this.boh.GetChapterRewardList(e), this.RewardLayout.RefreshByData(t),
            t = this.boh.GetChapterIsLock(e), this.GetScrollViewWithScrollbar(3)
            .RootUIComp.SetUIActive(!t), this.GetItem(15)
            .SetUIActive(t), t ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), this.rF0
                .LockedDesc), this.GetItem(9)
                .SetUIActive(!0), this.GetText(6)
                .SetUIActive(!1), this.SetButtonUiActive(10, !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(5), "NewPlayer_Adventure_004")) : (t = this.boh.GetChapterTaskList(e), this
                .TaskLayout.RefreshByData(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), this.rF0
                    .ChapterTitle), t = this.boh.GetChapterCompleteNum(e), i = this.rF0.RewardUnlockCount,
                this.GetText(6)
                .SetText(t + "/" + i), this.GetItem(9)
                .SetUIActive(t < i), t = this.boh.GetChapterCanGetReward(e), this.SetButtonUiActive(10, t)))
    }
    OnRefreshView() {
        const t = this.boh.GetChapterList();
        this.TabLayout.RefreshByData(t, () => {
            let e = this.rF0 ? this.rF0.Sort - 1 : -1;
            e < 0 && (e = this.xX0()), this.DX0 && (e = (e = this.boh.GetLastUnLockChapterIndex() - 1) <
                0 ? 0 : e, this.DX0 = !1), this.rF0 = t[e];
            var i = this.TabLayout.GetItemByIndex(e);
            i && (UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !
                    0), this.TabLayout.LateScrollTo(i), this.TabLayout.SelectGridProxy(e)), this.aF0(),
                this.lF0()
        })
    }
}
exports.ActivitySubViewNewcomerJourney = ActivitySubViewNewcomerJourney;
//# sourceMappingURL=ActivitySubViewNewcomerJourney.js.map
