"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySubViewPreWarm = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    ActivityPreWarmCollectItem_1 = require("./ActivityPreWarmCollectItem"),
    ActivityPreWarmDefine_1 = require("./ActivityPreWarmDefine");
class ActivitySubViewPreWarm extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.T8e = void 0, this.Dmm = void 0, this.Umm = void 0, this.xmm = new Map, this
            .Bmm = [5, 6, 7, 8, 9, 10, 11], this.kmm = void 0, this.$pt = void 0, this.ActivityBaseData =
            void 0, this.j0m = void 0, this.JGe = () => {
                return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
            }, this.qmm = i => {
                this.Dmm && this.xmm.get(this.Dmm.GetId())
                    ?.SetToggleState(0), this.I3e(this.Dmm?.GetId(), i), this.xmm.get(i)
                    ?.SetToggleState(1), this.Dmm = ModelManager_1.ModelManager.ActivityPreWarmModel
                    ?.GetCollectItemDataById(i), this.jqe(), this.brd(), this.mGe(), this.Dsd(), this.dHm()
            }, this.Dwa = () => {
                this.PKt()
            }, this.Omm = () => {
                var i = this.Dmm?.GetQuestId();
                void 0 !== i && (this.ActivityBaseData?.RemoveQuestRedDot(i), UiManager_1.UiManager.OpenView(
                    "QuestView", i))
            }, this.Gmm = () => {
                var i;
                this.Dmm && (i = {
                        Id: this.Dmm.GetId(),
                        ActivityId: this.Dmm.GetActivityId()
                    }, UiManager_1.UiManager.OpenView("ActivityPreWarmMainView", i), (i =
                        new LogReportDefine_1.ActivityPreWarmOpenLogEvent)
                    .i_activity_id = this.Dmm.GetActivityId(), i.i_chapter_id = this.Dmm.GetId(),
                    ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i))
            }, this.JGn = () => {
                var i;
                this.ActivityBaseData && (i = this.ActivityBaseData.Id, ControllerHolder_1.ControllerHolder
                    .ActivityController.OpenActivityConditionView(i))
            }, this.Wpu = (i, e) => {
                ("SwitchDown" === i && "SwitchDown" === e || "SwitchUp" === i && "SwitchUp" === e) && this.j0m
                    ?.SetResult()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIText],
            [18, UE.UITexture],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIButtonComponent],
            [23, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.Omm],
            [14, this.Gmm],
            [22, this.JGn]
        ]
    }
    async OnBeforeStartAsync() {
        this.Fmm();
        var i = [];
        i.push(this.Nmm()), i.push(...this.Vmm()), await Promise.all(i)
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem()), (this.GetItem(19)
                ?.GetOwner())
            ?.OnSequencePlayEvent.Bind(this.Wpu), (this.GetItem(20)
                ?.GetOwner())
            ?.OnSequencePlayEvent.Bind(this.Wpu), this.GetButton(13)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(14)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(15)
            ?.SetUIActive(!1), RedDotController_1.RedDotController.BindRedDot("CommonActivityPage", this
                .GetItem(23), void 0, this.ActivityBaseData?.Id)
    }
    OnBeforeShow() {
        var i = ModelManager_1.ModelManager.ActivityPreWarmModel?.GetDefaultId() ?? 1;
        this.xmm.get(i)
            ?.SetToggleState(1, !0)
    }
    async Nmm() {
        var i, e, t;
        this.ActivityBaseData && (this.Umm = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.Umm
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner()), this.Umm.SetActivityBaseData(this.ActivityBaseData), this.Umm.SetTitleByText(
                    this.ActivityBaseData.GetTitle()), e = (i = this.ActivityBaseData.LocalConfig)
                ?.DescTheme, t = !StringUtils_1.StringUtils.IsEmpty(e), this.Umm?.SetSubTitleVisible(t), t) && (
                t = i?.DescThemeIcon, e && this.Umm?.SetSubTitleByTextId(e), t) && this.Umm
            ?.SetSubTitleIconByPath(t)
    }
    Fmm() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(12), this
            .JGe)
    }
    Vmm() {
        const s = [];
        return this.Bmm.forEach((i, e) => {
            var i = this.GetItem(i),
                t = new ActivityPreWarmCollectItem_1.ActivityPreWarmCollectItem,
                e = e + 1;
            this.xmm.set(e, t), t.SetSelectCallBack(this.qmm, e), s.push(t.CreateThenShowByActorAsync(i
                .GetOwner()))
        }), s
    }
    jqe() {
        const e = this.Dmm?.GetQuestState();
        switch (e) {
            case 0:
            case 1:
                this.GetTexture(0)
                    ?.SetColor(UE.Color.FromHex("#50282AFF")), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                        .GetText(17), "RestoreFrequency_Reward_0");
                break;
            case 2:
                this.GetTexture(0)
                    ?.SetColor(UE.Color.FromHex("#BE7A3766")), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                        .GetText(17), "RestoreFrequency_Reward_0");
                break;
            case 3:
                this.GetTexture(0)
                    ?.SetColor(UE.Color.FromHex("#0F855D66")), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                        .GetText(17), "RestoreFrequency_Reward_1")
        }
        var i;
        this.T8e && (i = this.Dmm?.GetPreviewReward()) && this.T8e.RefreshByData(i, () => {
            this.T8e?.GetScrollItemList()
                .forEach(i => {
                    i.SetReceivedVisible(3 === e)
                })
        })
    }
    get cHm() {
        return this.ActivityBaseData?.IsUnLock() ?? !1
    }
    dHm() {
        var i;
        !this.cHm || (i = this.Dmm?.GetIsUnlock())
            ?.IsUnlock || LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(16), "RestoreFrequency_Unlock_0",
                i?.CdTime)
    }
    brd() {
        var i;
        if (this.GetButton(22)
            ?.RootUIComp.SetUIActive(!this.cHm), this.cHm) {
            switch (this.kmm?.SetUIActive(!1), this.Dmm?.GetQuestState()) {
                case 0:
                case 1:
                    this.kmm = this.GetItem(15), (this.Dmm?.GetIsUnlock())
                        ?.IsUnlock && LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(16),
                            "RestoreFrequency_Unlock_1");
                    break;
                case 2:
                    this.kmm = this.GetButton(13)
                        ?.RootUIComp;
                    break;
                case 3:
                    this.kmm = this.GetButton(14)
                        ?.RootUIComp
            }
            this.kmm?.SetUIActive(!0)
        } else this.GetItem(15)
            ?.SetUIActive(!0), this.kmm = this.GetItem(15), i = LevelGeneralCommons_1.LevelGeneralCommons
            .GetConditionGroupHintText(this.ActivityBaseData.ConditionGroupId), LguiUtil_1.LguiUtil
            .TrySetLocalTextNew(this.GetText(16), i)
    }
    mGe() {
        this.TrySetSpriteByPath(this.Dmm?.GetTitleNumIconPath(), this.GetSprite(1), !1);
        var i = this.Dmm?.GetQuestState();
        0 === i || 1 === i ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2),
            "RestoreFrequency_Title_0") : LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), this.Dmm
                ?.GetTitle())
    }
    async Dsd() {
        await this.j0m?.Promise, 3 === this.Dmm?.GetQuestState() ? (this.GetItem(19)
            ?.SetUIActive(!0), this.GetItem(20)
            ?.SetUIActive(!1), this.TrySetTextureByPath(this.Dmm.GetIconPath(), this.GetTexture(4))) : (this
            .GetItem(19)
            ?.SetUIActive(!1), this.GetItem(20)
            ?.SetUIActive(!0))
    }
    Hmm() {
        this.xmm.forEach(i => {
            i.Refresh()
        })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.Dwa)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.Dwa)
    }
    OnRefreshView() {
        this.PKt()
    }
    OnTimer(i) {
        this.FNe(), this.dHm()
    }
    FNe() {
        var [i, e] = this.GetTimeVisibleAndRemainTime();
        this.Umm?.SetTimeTextVisible(i), i && this.Umm?.SetTimeTextByText(e)
    }
    PKt() {
        this.Hmm(), this.brd(), this.Dsd()
    }
    I3e(e, t) {
        if (void 0 !== e) {
            this.j0m = new CustomPromise_1.CustomPromise;
            var s = ActivityPreWarmDefine_1.leftCollectItems.includes(e),
                r = ActivityPreWarmDefine_1.leftCollectItems.includes(t);
            let i = void 0;
            e = "SwitchUp" === (i = !(s !== r) && (s = (r = s ? ActivityPreWarmDefine_1.leftCollectItems :
                    ActivityPreWarmDefine_1.rightCollectItems)
                .indexOf(e), r.indexOf(t) < s) ? "SwitchUp" : "SwitchDown") ? "SwitchDown" : "SwitchUp";
            this.lwr(i, e)
        }
    }
    lwr(i, e) {
        e && this.$pt?.StopSequenceByKey(e, !0, !0), this.$pt?.IsSequenceInPlaying(i) ? this.$pt.ReplaySequence(
            i) : this.$pt?.PlaySequence(i)
    }
    OnBeforeDestroy() {
        this.xmm.clear(), RedDotController_1.RedDotController.UnBindRedDot("CommonActivityPage")
    }
}
exports.ActivitySubViewPreWarm = ActivitySubViewPreWarm;
//# sourceMappingURL=ActivitySubViewPreWarm.js.map
