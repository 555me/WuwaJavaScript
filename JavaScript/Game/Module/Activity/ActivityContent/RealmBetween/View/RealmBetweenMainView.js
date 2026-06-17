"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RealmBetweenMainView = void 0;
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
    ActivityRealmBetweenController_1 = require("../ActivityRealmBetweenController");
class RealmBetweenMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Otl = void 0, this.ActivityBaseData = void 0, this.qVl = -1, this.UVl =
            void 0, this.DVl = new Map, this.Cjl = !1, this.RVl = void 0, this.BVl = 0, this.FV_ = void 0, this
            .GV_ = void 0, this.OnOpenSubView = t => {
                switch (t) {
                    case 1:
                        UiManager_1.UiManager.OpenView("RealmBetweenTravelTaskView", this.ActivityBaseData);
                        break;
                    case 4:
                        UiManager_1.UiManager.OpenView("RealmBetweenVehicleTaskView", this.ActivityBaseData);
                        break;
                    case 3:
                        UiManager_1.UiManager.OpenView("RealmBetweenPhantomTaskView", this.ActivityBaseData)
                }
            }, this.NVl = () => {
                ActivityRealmBetweenController_1.ActivityRealmBetweenController.RequestRealmBetweenLevelUp(
                t => {
                    this.Cjl = t, this.VVl()
                })
            }, this.dvt = t => {
                0 !== this.BVl || "CommonRewardView" !== t && "RoleLevelUpSuccessAttributeView" !== t || this
                    .VVl()
            }, this.OVl = () => {
                this.qVl--, this._Vl(this.qVl), this.UiViewSequence.PlaySequence("Switch", !0)
            }, this.FVl = () => {
                this.qVl++, this._Vl(this.qVl), this.UiViewSequence.PlaySequence("Switch", !0)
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
            [1, UE.UIArtText],
            [2, UE.UIText],
            [4, UE.UIItem],
            [3, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem],
            [5, UE.UIItem],
            [8, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UIText],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        this.ActivityBaseData = this.OpenParam, this.ActivityBaseData && (t = [], this.Otl =
            new PopupCaptionItem_1.PopupCaptionItem, t.push(this.Otl.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.Otl.SetCloseCallBack(this.kVl), this.Otl.SetHelpCallBack(this.odf), this
            .UVl = new ActivityButtonItem_1.ActivityButtonItem, t.push(this.UVl.CreateByActorAsync(this
                .GetItem(7)
                .GetOwner())), this.UVl.SetFunction(this.NVl), this.UVl.SetUiActive(!0), t.push(this.HVl()),
            this.GV_ = new ButtonWithRedDot, this.GV_.SetFunction(this.OVl), t.push(this.GV_
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), this.FV_ = new ButtonWithRedDot, this.FV_.SetFunction(this.FVl), t.push(
                this.FV_.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.RVl = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(6), () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid),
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
    async HVl() {
        var t, e, i = [];
        for ([t, e] of [
                [1, 12],
                [3, 13],
                [4, 14]
            ]) {
            var s = new RealmBetweenSubViewButton(t);
            i.push(s.CreateThenShowByActorAsync(this.GetItem(e)
                .GetOwner())), this.DVl.set(t, s), s.SetFunction(this.OnOpenSubView)
        }
        await Promise.all(i)
    }
    VVl() {
        this.Cjl && (this.UiViewSequence.PlaySequence("LevelUp", !1), this.qVl < this.ActivityBaseData
            .MaxTravelLevel && (this.qVl = this.qVl + 1), this._Vl(this.qVl), this.WVl(), this.Cjl = !1)
    }
    _Vl(t) {
        const e = t < this.ActivityBaseData.TravelLevel;
        t < this.ActivityBaseData.TravelLevel ? this.QVl(t) : t === this.ActivityBaseData.TravelLevel ? this
            .KVl(t) : this.$Vl(t), this.ActivityBaseData.CanTravelLevelUp() ? (this.GV_.SetRedDotVisible(t >
                this.ActivityBaseData.TravelLevel), this.FV_.SetRedDotVisible(t < this.ActivityBaseData
                .TravelLevel)) : (this.GV_.SetRedDotVisible(!1), this.FV_.SetRedDotVisible(!1));
        var i = this.ActivityBaseData.TravelLevelData.get(t);
        i && (i = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetLevelExpConfig(i.Id), this
            .GetArtText(1)
            .SetText(t.toString()), i = (0 < i.RewardDropId ? ConfigManager_1.ConfigManager.RewardConfig
                .GetDropPackagePreviewItemList(i.RewardDropId) : [])
            .map(t => ({
                Item: t,
                HasClaimed: e
            })), this.RVl.RefreshByData(i), this.GetItem(3)
            .SetUIActive(0 < t), this.GetItem(4)
            .SetUIActive(t < this.ActivityBaseData.MaxTravelLevel))
    }
    WVl() {
        for (var [t, e] of this.DVl.entries()) {
            var [i, s] = this.ActivityBaseData.GetTypeProgress(t), i = Math.ceil(i / s * 100);
            e.SetProgressText(i + "%"), e.SeFinishIconState(100 <= i), e.RefreshRedDot(this.ActivityBaseData
                .GetTypeRedDotState(t) || this.ActivityBaseData.GetTypeNewState(t))
        }
    }
    QVl(t) {
        var t = this.ActivityBaseData.TravelLevelData.get(t),
            e = (this.GetItem(5)
                .SetUIActive(!0), this.GetItem(7)
                .SetUIActive(!1), this.GetItem(8)
                .SetUIActive(!0), this.GetItem(9)
                .SetUIActive(!1), this.GetText(2));
        e.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(e, "RealmBetweenExp_Text", t.TargetExp, t
            .TargetExp)
    }
    KVl(t) {
        var e = this.ActivityBaseData,
            i = e.MaxTravelLevel === t,
            s = !i && e.CanTravelLevelUp(),
            t = e.TravelLevelData.get(t),
            h = (this.GetItem(5)
                .SetUIActive(!i), this.GetItem(7)
                .SetUIActive(!0), this.GetItem(8)
                .SetUIActive(!1), this.GetItem(9)
                .SetUIActive(i), this.GetText(11)
                .ShowTextNew("RealmBetweenLevelMaxBtn_Text"), this.GetText(2)
                .SetUIActive(!0), this.GetText(2));
        i ? LguiUtil_1.LguiUtil.SetLocalTextNew(h, "RealmBetweenLevelMax_Text") : LguiUtil_1.LguiUtil
            .SetLocalTextNew(h, "RealmBetweenExp_Text", e.GetCurrentExp(), t.TargetExp), s ? (this
                .UiViewSequence.PlaySequence("PreLevelUp"), this.UVl.SetShowText("RealmBetweenLevelUp_Text"),
                this.UVl.SetRedDotVisible(!0), this.UVl.SetEnableClick(!0)) : (this.UVl.SetShowText(
                    "RealmBetweenExpNotEnough_Text"), this.UVl.SetRedDotVisible(!1), this.UVl.SetEnableClick(!
                1))
    }
    $Vl(t) {
        this.GetItem(5)
            .SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!0), this.GetSprite(10)
            .SetUIActive(!1), this.GetText(11)
            .ShowTextNew("RealmBetweenLevelNotReach_Text"), this.GetText(2)
            .SetUIActive(!1)
    }
}
exports.RealmBetweenMainView = RealmBetweenMainView;
class ButtonWithRedDot extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gke = void 0, this.ije = () => {
            this.Gke?.()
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
class RealmBetweenSubViewButton extends UiPanelBase_1.UiPanelBase {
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
            [3, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.UFe]
        ]
    }
    SetProgressText(t) {
        this.GetText(1)
            .SetText(t)
    }
    SeFinishIconState(t) {
        this.GetSprite(3)
            .SetUIActive(t)
    }
    RefreshRedDot(t) {
        this.GetItem(2)
            .SetUIActive(t)
    }
    SetFunction(t) {
        this.cVl = t
    }
}
//# sourceMappingURL=RealmBetweenMainView.js.map
