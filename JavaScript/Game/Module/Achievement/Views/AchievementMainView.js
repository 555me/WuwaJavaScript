"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AchievementMainView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiNavigationNewController_1 = require("../../UiNavigation/New/UiNavigationNewController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
AchievementCategoryItem_1 = require("./AchievementCategoryItem");
AchievementSmallItem_1 = require("./AchievementSmallItem");
class AchievementMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Wqe = void 0;
        this.Kqe = void 0;
        this.lqe = void 0;
        this.xqe = void 0;
        this.Qqe = void 0;
        this.Esy = void 0;
        this.iKy = -1;
        this.Xqe = () =>
        {
            return new AchievementCategoryItem_1.AchievementCategoryItem
        };
        this.Hbe = () =>
        {
            this.$qe();
            this.aqe();
            this.Yqe();
            this.x8u()
        };
        this.Jqe = () =>
        {
            var e = new AchievementSmallItem_1.AchievementSmallItem;
            return e.OnClickButtonCallback = this.ssp, e
        };
        this.ssp = e =>
        {
            this.iKy = e
        };
        this.Awe = () =>
        {
            this.CloseMe()
        };
        this.P8u = () =>
        {
            const r = [];
            i = [];
            n = new Set;
            ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigList()?.forEach(e =>
            {
                n.add(e.Achievement)
            });
            var e = ModelManager_1.ModelManager.AchievementModel.GetAllAchievementData();
            const s = ConfigManager_1.ConfigManager.AchievementConfig;
            e.forEach((e, t) =>
            {
                var i = s.GetAchievementGroupCategory(s.GetAchievementConfig(t).GroupId);
                1 !== e.GetFinishState() || n.has(i) || r.push(t)
            }), ModelManager_1.ModelManager.AchievementModel.GetAllAchievementGroupData().forEach((e, t) =>
            {
                1 === e.GetFinishState() && !n.has(e.GetCategory()) && 0 < e.GetRewards().length && i.push(t)
            }), ControllerHolder_1.ControllerHolder.AchievementController.RequestGetMultiAchievementReward(r, i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UILoopScrollViewComponent], [4, UE.UIScrollViewWithScrollbarComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIButtonComponent]];
        this.BtnBindInfo = [[7;
this.P8u]]
    }
    async OnCreateAsync()
    {
        await ControllerHolder_1.ControllerHolder.AchievementController.RequestUpdateAchievementInfo()
    }
    OnStart()
    {
        this.Kqe = this.GetText(0);
        this.Wqe = this.GetText(1);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(2));
        this.lqe.SetCloseCallBack(this.Awe);
        this.Qqe = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3); this.GetItem(5).GetOwner(); this.Jqe);
        var e = this.GetScrollViewWithScrollbar(4);
        this.xqe = new GenericLayout_1.GenericLayout(e.GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass()); this.Xqe)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAchievementDataNotify; this.Hbe)
    }
    OnBeforeShow()
    {
        this.$qe();
        this.zqe();
        this.aqe();
        this.x8u();
        this.Yqe()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAchievementDataNotify; this.Hbe)
    }
    OnBeforeDestroy()
    {
        this.lqe && (this.lqe.Destroy(); this.lqe = void 0);
        this.Qqe && (this.Qqe.ClearGridProxies(); this.Qqe = void 0);
        this.Wqe && (this.Wqe = void 0);
        this.Kqe && (this.Kqe = void 0)
    }
    aqe()
    {
        var e = ModelManager_1.ModelManager.AchievementModel.GetAchievementFinishedStar();
        this.Kqe.SetText(e.toString())
    }
    x8u()
    {
        const t = new Set;
        i = (ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigList()?.forEach(e =>
        {
            t.add(e.Achievement)
        }), ConfigManager_1.ConfigManager.AchievementConfig);
        var e = ModelManager_1.ModelManager.AchievementModel.GetAllAchievementData();
        r = ModelManager_1.ModelManager.AchievementModel.GetAllAchievementGroupData();
        e = Array.from(e.values()).some(e => 1 === e.GetFinishState() && !t.has(i.GetAchievementGroupCategory(e.GetGroupId()))) || Array.from(r.values()).some(e => 1 === e.GetFinishState() && !t.has(i.GetAchievementGroupCategory(e.GetId())) && 0 < e.GetRewards().length);
        this.GetButton(7).RootUIComp.SetUIActive(e)
    }
    Yqe()
    {
        var e = ModelManager_1.ModelManager.AchievementModel.GetFinishedAchievementNum();
        this.Wqe?.SetText(e.toString())
    }
    $qe()
    {
        const t = ModelManager_1.ModelManager.AchievementModel;
        var e = ModelManager_1.ModelManager.AchievementModel.GetRecentFinishedAchievementList();
        i = 0 < e.length;
        const r = new Array;
        e.forEach(e =>
        {
            r.push(t.GetAchievementData(e))
        });
        this.Qqe.RefreshByData(r, !1, void 0, !0);
        this.Qqe.SetTargetRootComponentActive(i);
        this.GetItem(6).SetUIActive(!i);
        e = e.slice();
        i && (this.Isy(e) ? (this.iKy = 0; this.Qqe.ScrollToGridIndex(0, !1), (i = this.Qqe.GetGridByDisplayIndex(0)) && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !0)) : 0 < this.iKy && (this.Qqe.ScrollToGridIndex(this.iKy, !1); i = this.Qqe.GetGrid(this.iKy)) && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i, !0));
        this.Esy = e
    }
    Isy(t)
    {
        var i = this.Esy;
        if (void 0 === i) return !0;
        if (i.length !== t.length) return !0;
        for (let e = 0; e < i.length; e++)
            if (i[e] !== t[e]) return !0;
        return !1
    }
    zqe()
    {
        var e = ModelManager_1.ModelManager.AchievementModel.GetAchievementCategoryArray();
        this.xqe.RefreshByData(e)
    }
    OnBeforeHide()
    {}
}
exports.AchievementMainView = AchievementMainView;
//# sourceMappingURL=AchievementMainView.js.map
