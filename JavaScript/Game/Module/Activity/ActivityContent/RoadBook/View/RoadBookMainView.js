"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoadBookMainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid"),
    ActivityButtonItem_1 = require("../../UniversalComponents/Functional/ActivityButtonItem"),
    ActivityRoadBookController_1 = require("../ActivityRoadBookController");
class RoadBookMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Otl = void 0, this.ActivityBaseData = void 0, this.qVl = -1, this.UVl =
            void 0, this.DVl = new Map, this.Cjl = !1, this.RVl = void 0, this.BVl = 0, this.FV_ = void 0, this
            .GV_ = void 0, this.OnOpenSubView = t => {
                switch (t) {
                    case 1:
                        UiManager_1.UiManager.OpenView("RoadBookTravelTaskView", this.ActivityBaseData);
                        break;
                    case 4:
                        UiManager_1.UiManager.OpenView("RoadBookVehicleTaskView", this.ActivityBaseData);
                        break;
                    case 3:
                        UiManager_1.UiManager.OpenView("RoadBookPhantomTaskView", this.ActivityBaseData)
                }
            }, this.NVl = () => {
                ActivityRoadBookController_1.ActivityRoadBookController.RequestRoadBookLevelUp(t => {
                    this.Cjl = t, this.VVl()
                })
            }, this.dvt = t => {
                0 === this.BVl && ("CommonRewardView" === t && this.VVl(), "RoleLevelUpSuccessAttributeView" ===
                    t) && this.VVl()
            }, this.OVl = () => {
                this.qVl = this.qVl - 1, this._Vl(this.qVl), this.UiViewSequence.PlaySequence("Switch", !0)
            }, this.FVl = () => {
                this.qVl = this.qVl + 1, this._Vl(this.qVl), this.UiViewSequence.PlaySequence("Switch", !0)
            }, this.kVl = () => {
                this.CloseMe()
            }, this.odf = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.ActivityBaseData
                    .LocalConfig.HelpId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIArtText],
            [3, UE.UIArtText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [9, UE.UIItem],
            [8, UE.UIItem],
            [7, UE.UIItem],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UITexture],
            [14, UE.UITexture],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIItem],
            [20, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        this.ActivityBaseData = this.OpenParam, this.ActivityBaseData && (t = [], this.Otl =
            new PopupCaptionItem_1.PopupCaptionItem, t.push(this.Otl.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.Otl.SetCloseCallBack(this.kVl), this.Otl.SetHelpCallBack(this.odf), this
            .UVl = new ActivityButtonItem_1.ActivityButtonItem, t.push(this.UVl.CreateByActorAsync(this
                .GetItem(11)
                .GetOwner())), this.UVl.SetFunction(this.NVl), this.UVl.SetUiActive(!0), t.push(this.HVl()),
            this.GV_ = new ButtonWithRedDot, this.GV_.SetFunction(this.OVl), t.push(this.GV_
                .CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.FV_ = new ButtonWithRedDot, this.FV_.SetFunction(this.FVl), t.push(
                this.FV_.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), this.RVl = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(10), () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid),
            await Promise.all(t))
    }
    OnStart() {
        this.qVl = this.ActivityBaseData.TravelLevel
    }
    OnBeforeShow() {
        this._Vl(this.qVl), this.WVl()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.dvt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.dvt)
    }
    OnBeforeDestroy() {}
    async HVl() {
        var t, i, e = [];
        for ([t, i] of [
                [1, 7],
                [3, 8],
                [4, 9]
            ]) {
            var s = new RoadBookSubViewButton(t);
            e.push(s.CreateThenShowByActorAsync(this.GetItem(i)
                .GetOwner())), this.DVl.set(t, s), s.SetFunction(this.OnOpenSubView)
        }
        await Promise.all(e)
    }
    VVl() {
        this.Cjl && (this.UiViewSequence.PlaySequence("LevelUp", !1), this.qVl < this.ActivityBaseData
            .MaxTravelLevel && (this.qVl = this.qVl + 1), this._Vl(this.qVl), this.WVl(), this.Cjl = !1)
    }
    _Vl(t) {
        var i = t < this.ActivityBaseData.TravelLevel,
            e = (t < this.ActivityBaseData.TravelLevel ? this.QVl(t) : t === this.ActivityBaseData.TravelLevel ?
                this.KVl(t) : this.$Vl(t), this.ActivityBaseData.CanTravelLevelUp() ? (this.GV_
                    .SetRedDotVisible(t > this.ActivityBaseData.TravelLevel), this.FV_.SetRedDotVisible(t < this
                        .ActivityBaseData.TravelLevel)) : (this.GV_.SetRedDotVisible(!1), this.FV_
                    .SetRedDotVisible(!1)), this.ActivityBaseData.TravelLevelData.get(t));
        if (e) {
            var e = ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetLevelExpConfig(e.Id),
                e = (this.GetArtText(2)
                    .SetText(t.toString()), this.GetArtText(3)
                    .SetText(t.toString()), 0 < e.RewardDropId ? ConfigManager_1.ConfigManager.RewardConfig
                    .GetDropPackagePreviewItemList(e.RewardDropId) : []),
                s = [];
            for (const o of e) {
                var h = {
                    Item: o,
                    HasClaimed: i
                };
                s.push(h)
            }
            this.RVl.RefreshByData(s), this.GetText(12)
                ?.SetText("Lv." + (t + 1)), this.GetItem(6)
                .SetUIActive(0 < t), this.GetItem(5)
                .SetUIActive(t < this.ActivityBaseData.MaxTravelLevel)
        }
    }
    WVl() {
        for (var [t, i] of this.DVl.entries()) {
            var [e, s] = this.ActivityBaseData.GetTypeProgress(t), e = Math.ceil(e / s * 100), s = (i
                    .SetProgressText(e + "%"), this.ActivityBaseData.GetTypeRedDotState(t)), e = this
                .ActivityBaseData.GetTypeNewState(t);
            i.RefreshRedDot(s || e)
        }
    }
    XVl(t, i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "RoadBookExp_Text", t, i), this.GetText(4)
            .SetUIActive(!0)
    }
    QVl(t) {
        this.GetItem(17)
            .SetUIActive(!0), this.GetItem(19)
            .SetUIActive(!0), this.GetItem(15)
            .SetUIActive(!0), this.GetItem(16)
            .SetUIActive(!1), t !== this.ActivityBaseData.TravelLevel ? (this.UVl.SetEnableClick(!1), this.UVl
                .SetRedDotVisible(!1), this.UVl.SetShowText("RoadBookClaimed_Text")) : (this.UVl.SetShowText(
                "RoadBookLevelUp_Text"), this.UVl.SetRedDotVisible(!1), this.UVl.SetEnableClick(!1)), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), "RoadBookLevelMax_Text")
    }
    KVl(t) {
        var t = this.ActivityBaseData.MaxTravelLevel === t,
            i = !t && this.ActivityBaseData.CanTravelLevelUp(),
            e = this.ActivityBaseData.GetCurrentExp(),
            s = this.ActivityBaseData.GetCurrentTargetExp();
        this.GetItem(17)
            .SetUIActive(!0), this.GetItem(19)
            .SetUIActive(!0), t ? (this.GetItem(15)
                .SetUIActive(!0), this.GetItem(16)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18),
                    "PrefabTextItem_2612260890_Text"), this.GetItem(20)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "RoadBookLevelMax_Text"),
                this.GetText(4)
                .SetUIActive(!0)) : (this.XVl(e, s), this.GetItem(15)
                .SetUIActive(!1), this.GetItem(16)
                .SetUIActive(!1)), i ? (this.UiViewSequence.PlaySequence("PreLevelUp"), this.UVl.SetShowText(
                "RoadBookLevelUp_Text"), this.UVl.SetRedDotVisible(!0), this.UVl.SetEnableClick(!0)) : (this.UVl
                .SetShowText("RoadBookExpNotEnough_Text"), this.UVl.SetRedDotVisible(!1), this.UVl
                .SetEnableClick(!1))
    }
    $Vl(t) {
        var i = this.ActivityBaseData.TravelLevelData.get(t),
            t = this.ActivityBaseData.MaxTravelLevel === t,
            i = t ? i.AccumulateExp : i.TargetExp;
        this.GetItem(17)
            .SetUIActive(!0), t ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                "RoadBookLevelMax_Text"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18),
                    "RoadBookLevelNotReach_Text"), this.GetItem(19)
                .SetUIActive(!1), this.GetItem(16)
                .SetUIActive(!0), this.GetItem(20)
                .SetUIActive(!1)) : (this.XVl(0, i), this.GetItem(19)
                .SetUIActive(!0), this.GetItem(16)
                .SetUIActive(!1), this.GetItem(20)
                .SetUIActive(!0)), this.UVl.SetShowText("RoadBookLevelNotReach_Text"), this.UVl
            .SetRedDotVisible(!1), this.UVl.SetEnableClick(!1)
    }
}
exports.RoadBookMainView = RoadBookMainView;
class RoadBookSubViewButton extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.Type = t, this.cVl = void 0, this.UFe = () => {
            this.cVl?.(this.Type)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.UFe]
        ]
    }
    SetProgressText(t) {
        this.GetText(1)
            .SetText(t)
    }
    RefreshRedDot(t) {
        this.GetItem(2)
            .SetUIActive(t)
    }
    SetFunction(t) {
        this.cVl = t
    }
}
class ButtonWithRedDot extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gke = void 0, this.ije = () => {
            this.Gke && this.Gke()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.ije]
        ]
    }
    SetFunction(t) {
        this.Gke = t
    }
    SetRedDotVisible(t) {
        this.GetItem(1)
            .SetUIActive(t)
    }
}
//# sourceMappingURL=RoadBookMainView.js.map
