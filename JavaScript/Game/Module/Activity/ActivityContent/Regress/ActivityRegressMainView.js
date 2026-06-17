"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressMainView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../Core/Common/Time"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData"),
    CommonTabItemBase_1 = require("../../../Common/TabComponent/TabItem/CommonTabItemBase"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityRegressAdventureView_1 = require("./30RegressMainSubView/ActivityRegressAdventureView"),
    ActivityRegressDoubleDropView_1 = require("./30RegressMainSubView/ActivityRegressDoubleDropView"),
    ActivityRegressRecommendView_1 = require("./30RegressMainSubView/ActivityRegressRecommendView"),
    ActivityRegressNewVersionMainQuestView_1 = require("./30RegressNewVersion/ActivityRegressNewVersionMainQuestView"),
    ActivityRegressNewVersionRoleView_1 = require("./30RegressNewVersion/ActivityRegressNewVersionRoleView"),
    RegressBpMainView_1 = require("./BPView/RegressBpMainView"),
    ActivityRegressMainCaptionListPanel_1 = require("./Panels/ActivityRegressMainCaptionListPanel"),
    ActivityRegressTabItemPanel_1 = require("./Panels/ActivityRegressTabItemPanel"),
    ActivityRegressSignInSubView_1 = require("./SignIn/ActivityRegressSignInSubView"),
    TAB_CD = 600;
class ActivityRegressMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.KXf = 0, this.GOe = void 0, this._da = new Map, this.uda =
            void 0, this.cda = void 0, this._$f = [], this.lBa = !1, this.Ftl = "", this.kOe = () => {
                var e;
                this.CNe?.CheckIfInShowTime() ? (e = ModelManager_1.ModelManager.ActivityModel
                    .GetRemainTimeText(this.CNe.EndShowTime, this.Ftl), this.GetText(5)
                    .SetText(e)) : this.CloseMe()
            }, this.itt = () => {
                this.Og()
            }, this.jdi = (e, i) => {
                return new ActivityRegressTabItemPanel_1.ActivityRegressTabItemPanel
            }, this.zno = e => {
                this.lBa ? this.lBa = !1 : (this.L6e = Time_1.Time.Now, this.mda(this._$f[e]))
            }, this.yqe = e => {
                var e = this._$f[e],
                    i = this.u$f(e) ?? "",
                    e = this.c$f(e),
                    e = void 0 !== e ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e) : "";
                return new CommonTabData_1.CommonTabData(e, new CommonTabTitleData_1.CommonTabTitleData(i))
            }, this.L6e = 0, this.CanToggleChange = e => {
                var i;
                return !!Info_1.Info.IsInGamepad() || (i = TAB_CD, !this.L6e) || Time_1.Time.Now - this.L6e >= i
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime");
        var e = this.OpenParam,
            i = e.SubView;
        switch (this.KXf = e.OpenType, e.OpenType) {
            case 0:
                this.CNe = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData;
                break;
            case 1:
                this.CNe = ActivityControllerHolder_1.ActivityControllerHolder
                    .ActivityNewPlayerSupportController.ActivityData;
                var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "T_ActivityBeginnerSupportRecommendBg");
                this.SetTextureByPath(t, this.GetTexture(1))
        }
        await this.sso(), this.cda.SelectToggleByIndex(this._$f.indexOf(i) ?? 0, !0, !0), this.cda
            .SetPnlListUiActive(6 !== i), this.cda.BindCanExecuteChange(this.CanToggleChange)
    }
    OnBeforeShow() {
        var e, i = this._da.get(this.uda);
        i && (e = i.IsShowOrShowing, i.SetActive(!0), e || (this.UiViewSequence.StopSequenceByKey("Switch"),
                this.PlaySequenceAsync("Switch", !0), i.OnParentShow())), this.GOe = TimerSystem_1
            .GameplayTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil.InverseMillisecond), this.kOe()
    }
    jm() {
        TimerSystem_1.GameplayTimerSystem.Has(this.GOe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe),
            this.GOe = void 0)
    }
    OnAfterHide() {
        this.jm();
        var e = this._da.get(this.uda);
        e && e.SetActive(!1)
    }
    OnBeforeDestroy() {
        if (this.Cda(), this.cda) {
            var e;
            for ([, e] of this.cda?.GetTabItemMap()) e.Clear();
            this.cda.Destroy(), this.cda = void 0
        }
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.itt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.itt)
    }
    async gda(i, e) {
        this._da.has(i) || await this.vda(i)
            .then(e => {
                e && this._da.set(i, e)
            });
        var t = this._da.get(i);
        await t.ShowAsync(), t.Update(e)
    }
    async pda(e) {
        this._da.has(e) && await this._da.get(e)
            .HideAsync()
    }
    Cda() {
        this._da.forEach(e => {
            e.UnBindPassRecallBaseCallBack(), e.CloseMeAsync()
        }), this._da.clear()
    }
    async vda(e) {
        let i = void 0;
        var t = this.GetItem(2);
        switch (e) {
            case 6:
                await (i = new ActivityRegressSignInSubView_1.ActivityRegressSignInSubView)
                .CreateThenShowByResourceIdAsync("UiItem_CircumfluenceSignin", t);
                break;
            case 0:
                await (i = new RegressBpMainView_1.RegressBpMainView)
                .CreateThenShowByResourceIdAsync("UiItem_CircumfluenceBPRoot", t);
                break;
            case 1:
                await (i = new ActivityRegressRecommendView_1.ActivityRegressRecommendView)
                .CreateThenShowByResourceIdAsync(1 === this.KXf ? "UiItem_BeginnerSupportRecommend" :
                    "UiItem_CircumfluenceRecommend30", t);
                break;
            case 2:
                await (i = new ActivityRegressDoubleDropView_1.ActivityRegressDoubleDropView)
                .CreateThenShowByResourceIdAsync("UiItem_CircumfluenceChallenge", t);
                break;
            case 3:
                await (i = new ActivityRegressAdventureView_1.ActivityRegressAdventureView)
                .CreateThenShowByResourceIdAsync(1 === this.KXf ? "UiItem_BeginnerSupportRoleDevelop" :
                    "UiItem_CircumfluenceRoleDevelop30", t);
                break;
            case 4:
                await (i = new ActivityRegressNewVersionRoleView_1.ActivityRegressNewVersionRoleView)
                .CreateThenShowByResourceIdAsync("UiItem_InvocationGuide", t);
                break;
            case 5:
                await (i = new ActivityRegressNewVersionMainQuestView_1.ActivityRegressNewVersionMainQuestView)
                .CreateThenShowByResourceIdAsync("UiItem_MissionGuide", t)
        }
        return i
    }
    async mda(e, i = 0) {
        e !== this.uda && (void 0 !== this.uda && await this.pda(this.uda), await this.gda(e, i), this.uda = e,
            this.qEi(), 1 === e && ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
            ?.SetRecommendRedDotChecked(), 2 === e && ModelManager_1.ModelManager.ActivityRegressModel
            .ActivityData?.SetDoubleDropRedDotChecked(), 3 === e && (ModelManager_1.ModelManager
                .ActivityRegressModel.ActivityData?.SetAdventureRedDotChecked(), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityNewPlayerSupportController?.NotifyRedDotRefresh()), 4 ===
            this.uda || 5 === this.uda ? this.GetItem(4)
            .SetUIActive(!1) : this.GetItem(4)
            .SetUIActive(!0))
    }
    qEi() {
        let e = void 0;
        6 === this.uda && (e = "RecallActivity_Sign_Title");
        var i = this.gTa(),
            i = void 0 !== i ? ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i) : "";
        e && this.cda.UpdateTitle(i, new CommonTabTitleData_1.CommonTabTitleData(e)), this.GetItem(4)
            .SetUIActive(6 !== this.uda)
    }
    c$f(e) {
        switch (e) {
            case 0:
                return "SP_IconCircumfluence1";
            case 1:
                return "SP_IconTab01";
            case 2:
                return "SP_IconCircumfluence3";
            case 3:
                return "SP_IconBeginnerDev";
            case 6:
                return "SP_IconCircumfluence1";
            case 4:
                return "SP_IconComDrawcard";
            case 5:
                return "SP_FuncIconRenwu"
        }
    }
    u$f(e) {
        switch (e) {
            case 0:
                return "Regress_BattlePass_Title";
            case 1:
                return "Regress_Recommend_Title";
            case 2:
                return "Regress_DoubleDrop_Title";
            case 3:
                return "Regress_Adventure_Title";
            case 6:
                return "Regress_Sign_Title";
            case 4:
                return "Regress_NewVersion_Role_Title";
            case 5:
                return "Regress_NewVersion_MainLine_Title"
        }
    }
    gTa() {
        switch (this.uda) {
            case 0:
                return "SP_IconCircumfluence1";
            case 1:
                return "SP_IconTab01";
            case 2:
                return "SP_IconCircumfluence3";
            case 3:
                return "SP_IconBeginnerDev";
            case 6:
                return "SP_IconCircumfluence1";
            case 4:
                return "SP_IconComDrawcard";
            case 5:
                return "SP_FuncIconRenwu"
        }
    }
    Og() {
        var e = this._da.get(this.uda);
        e && e.Update()
    }
    async sso() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.jdi, this.zno, this.yqe);
        this.cda = new ActivityRegressMainCaptionListPanel_1.ActivityRegressMainCaptionListPanel;
        var i = this.GetItem(0)
            .GetOwner();
        this.cda.Init(e), await this.cda.CreateThenShowByActorAsync(i), await this.Tfa(), this.cda
            .BindTabTitleCallBack(() => {
                UiManager_1.UiManager.CloseView("ActivityRegressMainView")
            })
    }
    async Tfa() {
        this._$f = ModelManager_1.ModelManager.ActivityRegressModel.GetNewRegressSubView(6 === this.OpenParam
            .SubView, this.KXf);
        var i = new Array;
        for (let e = 0; e < this._$f.length; e++) {
            var t = new CommonTabItemBase_1.CommonTabItemData;
            t.Index = e, t.Data = this.cda.GetTabComponentData(e), i.push(t), 1 === this._$f[e] && (t
                .RedDotName = "ActivityRegressRecommend"), 2 === this._$f[e] && (t.RedDotName =
                "ActivityRegressDoubleDrop"), 3 === this._$f[e] && (t.RedDotName =
                "ActivityRegressAdventure")
        }
        await this.cda.RefreshTabItemByDataAsync(i)
    }
}
exports.ActivityRegressMainView = ActivityRegressMainView;
//# sourceMappingURL=ActivityRegressMainView.js.map
