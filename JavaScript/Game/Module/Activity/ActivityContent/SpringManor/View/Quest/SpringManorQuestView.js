"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorQuestView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    StepBaseItem_1 = require("../../../../../BattleUi/Views/MissionView/TreeStep/StepBaseItem"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    ActivityFunctionalTypeA_1 = require("../../../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    SpringManorDefine_1 = require("../../SpringManorDefine"),
    SpringManorQuestItem_1 = require("./SpringManorQuestItem");
class SpringManorQuestView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.kno = 0, this.Y0g = 0, this.lqe = void 0, this.z0g = void 0, this.J0g =
            void 0, this.Z0g = void 0, this.Ofm = void 0, this.Gfm = void 0, this.Fmi = void 0, this.Vmi =
            void 0, this.k8g = 0, this.Og = () => {
                this.apg(!1)
            }, this.O4g = () => {
                var e = new SpringManorQuestItem_1.SpringManorQuestItem;
                return e.ToggleClickCallback = this.ipg, e
            }, this.epg = () => {
                var e = new SpringManorQuestItem_1.SpringManorQuestItem;
                return e.ToggleClickCallback = this.tpg, e
            }, this.ipg = (e, t) => {
                this.Ofm?.SelectGridProxy(e), this.Gfm?.DeselectCurrentGridProxy(), this.Xno(t, !0)
            }, this.tpg = (e, t) => {
                this.Gfm?.SelectGridProxy(e), this.Ofm?.DeselectCurrentGridProxy(), this.Xno(t, !0)
            }, this.I5t = () => {
                this.CloseMe()
            }, this.qLn = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController?.RequestTrackQuest(
                    this.kno, !1), this.Og()
            }, this.GLn = () => {
                1 === this.Y0g && ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                    ?.RequestTrackQuest(this.kno, !0), UiManager_1.UiManager.ResetToBattleView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UILayoutBase],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UILayoutBase]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.lqe?.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.J0g = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, e.push(
                this.J0g.CreateByActorAsync(this.GetItem(13)
                    .GetOwner())), this.Fmi = new ButtonItem_1.ButtonItem, this.Fmi.SetFunction(this.qLn), e
            .push(this.Fmi.CreateByActorAsync(this.GetItem(14)
                .GetOwner())), this.Vmi = new ButtonItem_1.ButtonItem, this.Vmi.SetFunction(this.GLn), e.push(
                this.Vmi.CreateByActorAsync(this.GetItem(15)
                    .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.zDn(), this.Z0g = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(
                10), () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid), this.J0g?.SetButtonVisible(!
                1), this.Ofm = new GenericLayout_1.GenericLayout(this.GetLayoutBase(19), this.O4g), this.Gfm =
            new GenericLayout_1.GenericLayout(this.GetLayoutBase(4), this.epg);
        var e = this.OpenParam;
        e && (this.kno = e)
    }
    async OnBeforeShowAsyncImplementImplement() {
        ModelManager_1.ModelManager.SpringManorModel.HasAnyQuest() && await this.apg(), this.Oxt()
    }
    async apg(e = !0) {
        var t = ModelManager_1.ModelManager.SpringManorModel,
            i = t.GetMainQuestIdList(),
            t = t.GetSubQuestList(),
            s = 0 < i.length && 0 < t.length,
            s = (this.GetItem(18)
                ?.SetUIActive(s), []);
        s.push(this.Ofm?.RefreshByDataAsync(i, e)), s.push(this.Gfm?.RefreshByDataAsync(t, e)), await Promise
            .all(s);
        let r = -1,
            n = -1,
            h = void 0;
        0 !== this.kno && (0 <= (e = i.indexOf(this.kno)) ? (r = e, n = this.kno, h = this.Ofm) : 0 <= (e = t
            .indexOf(this.kno)) && (r = e, n = this.kno, h = this.Gfm)), r < 0 && (0 < i.length ? (r = 0,
            n = i[r], h = this.Ofm) : 0 < t.length && (r = 0, n = t[r], h = this.Gfm)), r < 0 || (h
            ?.SelectGridProxy(r), this.Xno(n), (s = h?.GetLayoutItemByIndex(r))
            ?.SetToggleSelect(!0, !1), s?.RefreshRedDot())
    }
    OnTick(e) {
        0 < this.k8g ? this.k8g -= e : (this.k8g = CommonDefine_1.MILLIONSECOND_PER_SECOND, this.J0g
            ?.IsUiActiveInHierarchy() && this.hwg())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.Og), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange, this.Og)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.Og),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this.Og)
    }
    zDn() {
        this.lqe?.SetCloseCallBack(this.I5t), this.lqe?.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1
                .SPRING_QUEST_HELP_ID)
        })
    }
    Oxt() {
        var e = ModelManager_1.ModelManager.SpringManorModel.HasAnyQuest();
        this.GetItem(1)
            .SetUIActive(!e), this.GetItem(2)
            .SetUIActive(e)
    }
    Xno(e, t = !1) {
        this.kno = e, ModelManager_1.ModelManager.SpringManorModel?.ActivityData.ReadSubQuestRedDot(e), t &&
            this.UiViewSequence?.PlayOrReplaySequenceByName("Switch");
        t = ModelManager_1.ModelManager.QuestNewModel;
        t.GetQuest(e) ? (this.GetText(6)
            .SetText(t.GetQuestName(e)), this.GetText(9)
            .SetText(t.GetQuestDetails(e)), this.oso(e), this.r7d(e), this.rpg(e), this.opg()) : this.wke()
    }
    wke() {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.kno);
        this.GetText(6)
            .ShowTextNew(e.TidName), this.GetText(9)
            .ShowTextNew(e.TidDesc), this.GetItem(16)
            ?.SetUIActive(!1), this.GetScrollViewWithScrollbar(10)
            ?.RootUIComp.SetUIActive(void 0 !== e.RewardId), void 0 !== e.RewardId && (e = ConfigManager_1
                .ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.RewardId), this.Z0g?.RefreshByData(
                    e)), this.GetItem(17)
            ?.SetUIActive(!1), this.J0g?.SetUiActive(!0), this.hwg()
    }
    hwg() {
        var e = ModelManager_1.ModelManager.SpringManorModel;
        e.IsMainQuest(this.kno) && (e = e.GetMainQuestRemainTimeText(this.kno, "Spring26_Quest_TimeLimit"), this
            .J0g?.SetTextByText(e))
    }
    rpg(e) {
        ModelManager_1.ModelManager.SpringManorModel.IsQuestUnlocked(e) ? (e = ModelManager_1.ModelManager
            .SpringManorModel.IsCurrentTrackQuest(e), this.Y0g = e ? 2 : 1) : this.Y0g = 0
    }
    opg() {
        this.Vmi?.SetUiActive(!0);
        var e = ModelManager_1.ModelManager.SpringManorModel?.IsMainQuest(this.kno);
        this.Fmi?.SetUiActive(2 === this.Y0g && !e), this.GetItem(17)
            ?.SetUIActive(0 !== this.Y0g), this.J0g?.SetUiActive(0 === this.Y0g), 1 === this.Y0g ? this.Vmi
            ?.SetLocalTextNew("Spring26_Quest_Track") : 2 === this.Y0g && (this.Vmi?.SetLocalTextNew(
                "Spring26_Quest_Skip"), this.Fmi?.SetLocalTextNew("Spring26_Quest_UnTrack"))
    }
    async oso(e) {
        var t = this.GetItem(16),
            e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        e && e.HasBehaviorTree() ? (t.SetUIActive(!0), this.z0g || (this.z0g = new StepBaseItem_1.StepBaseItem(
                0, -1), await this.z0g.CreateThenShowByActorAsync(t.GetOwner(), 1)), (e = e.Tree
                ?.GetBlackBoard()
                ?.CreateShowData(!1)) ? (await this.z0g.Refresh(e, e.MainStepInfo), this.z0g.SetActive(!
            0)) : this.z0g.SetActive(!1)) : t.SetUIActive(!1)
    }
    r7d(e) {
        let t = ModelManager_1.ModelManager.QuestNewModel.GetDisplayRewardCommonInfo(e);
        if (!t) {
            var i = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e)
                ?.RewardId;
            if (!i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 90, `任务${e}配置无效`));
            t = ConfigManager_1.ConfigManager.RewardConfig?.GetDropPackagePreviewItemList(i)
        }
        t ? this.Z0g?.RefreshByData(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SpringManor", 90,
            `任务${e}没有任何奖励信息`)
    }
}
exports.SpringManorQuestView = SpringManorQuestView;
//# sourceMappingURL=SpringManorQuestView.js.map
