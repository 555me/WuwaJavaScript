"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RealmBetweenVehicleTaskView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid"),
    ActivityButtonItem_1 = require("../../UniversalComponents/Functional/ActivityButtonItem"),
    ActivityRealmBetweenController_1 = require("../ActivityRealmBetweenController");
class RealmBetweenVehicleTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Otl = void 0, this.b4c = void 0, this.WHm = void 0, this.OOe = void 0, this
            .fVl = -1, this.QHm = void 0, this.wl0 = () => {
                var t = this.b4c.GetAllMotorTabData()[this.fVl];
                this.U30(), void 0 !== t && this.Dke(t)
            }, this.KHm = () => {
                var t = new MenuTabToggleItem;
                return t.OnChildToggleCallback = this.XHm, t
            }, this.kou = () => {
                var t = new MissionToggleItem;
                return t.SetClickRewardCb(this.GKc), t
            }, this.GKc = () => {
                var t = this.b4c.GetAllMotorTabData()[this.fVl];
                t && (t = this.b4c.GetMotorItemDataList(t.RewardIds)
                    .filter(t => 0 === t.Status)
                    .map(t => t.Id), ActivityRealmBetweenController_1.ActivityRealmBetweenController
                    .RequestMultiMotorChallengeReward(t))
            }, this.XHm = (t, i) => {
                this.QHm && this.QHm.SetIsSelect(!1), this.QHm = i, this.QHm.SetIsSelect(!0), this.fVl !== t
                    .TabIndex && (this.fVl = t.TabIndex, t.IsUnlock && !this.b4c.SaveFirstCheckRedDotState(7, t
                        .PlayId) && i.SetItemNewVisible(!1), this.Dke(t))
            }, this.syd = () => {
                for (const t of this.b4c.GetAllMotorTabData())
                    if (t.TabIndex === this.fVl) return void SkipTaskManager_1.SkipTaskManager.RunByConfigId(t
                        .JumpId)
            }, this.pcr = () => {
                this.b4c.LocalConfig && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.b4c
                    .LocalConfig.HelpId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [8, this.syd]
        ]
    }
    async OnBeforeStartAsync() {
        this.b4c = this.OpenParam, this.WHm = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(1), this.KHm, this.GetItem(2)
            .GetOwner()), this.OOe = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(3), this.kou, this.GetItem(4)
            .GetOwner());
        var t = [];
        this.Otl = new PopupCaptionItem_1.PopupCaptionItem, this.Otl.SetHelpCallBack(this.pcr), t.push(this.Otl
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.Otl.SetCloseCallBack(() => {
            this.CloseMe()
        }), await Promise.all(t)
    }
    OnStart() {
        this.U30(() => {
            this.WHm.GetScrollItemByIndex(0)
                ?.SetIsSelect(!0, !0)
        })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RealmBetweenMotorRefresh, this.wl0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RealmBetweenMotorRefresh, this.wl0)
    }
    U30(t) {
        var i = [...this.b4c.GetAllMotorTabData()];
        i.sort((t, i) => t.IsFinished !== i.IsFinished ? t.IsFinished ? 1 : -1 : t.TabIndex - i.TabIndex), this
            .WHm.RefreshByData(i, t)
    }
    Dke(t) {
        var i = t.IsUnlock,
            e = i ? this.b4c.GetMotorItemDataList(t.RewardIds) : [];
        this.GetItem(5)
            ?.SetUIActive(!i), i || this.GetText(6)
            ?.ShowTextNew(this.b4c.GetMotorPlayLockTips(t.PlayId)), this.GetItem(7)
            ?.SetUIActive(i), this.OOe.RefreshByData(e, void 0, !0)
    }
}
exports.RealmBetweenVehicleTaskView = RealmBetweenVehicleTaskView;
class MenuTabToggleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnChildToggleCallback = void 0, this.Pe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, () => {
                this.OnChildToggleCallback?.(this.Pe, this)
            }]
        ]
    }
    async OnBeforeStartAsync() {
        return this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => !0), Promise.resolve()
    }
    Refresh(t, i, e) {
        this.Pe = t, this.GetText(1)
            ?.ShowTextNew(t.NameTextId), this.GetItem(2)
            .SetUIActive(t.IsFinished), this.GetItem(3)
            .SetUIActive(!t.IsUnlock), this.GetItem(4)
            .SetUIActive(t.HasRedDot), this.GetItem(5)
            .SetUIActive(t.IsUnlock && t.IsNew && !t.HasRedDot), this.SetIsSelect(i, !1)
    }
    OnSelected(t) {
        this.SetIsSelect(!0, t)
    }
    SetItemNewVisible(t) {
        this.GetItem(5)
            .SetUIActive(t)
    }
    SetIsSelect(t, i = !1) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(t ? 1 : 0), i && this.OnChildToggleCallback?.(this.Pe, this)
    }
}
class MissionToggleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.bOe = void 0, this.m70 = void 0, this.uuf = void 0, this.sOn = void 0, this
            .GKc = void 0, this.g70 = () => {
                this.GKc?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.m70 = new ActivityButtonItem_1.ActivityButtonItem, await this.m70.CreateByActorAsync(this.GetItem(
                    6)
                .GetOwner()), this.m70.SetFunction(() => {}), this.uuf = new ActivityButtonItem_1
            .ActivityButtonItem, await this.uuf.CreateByActorAsync(this.GetItem(5)
                .GetOwner()), this.uuf.SetFunction(this.g70)
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () =>
            new ActivitySmallItemGrid_1.ActivitySmallItemGrid), this.m70.SetLocalTextNew(
            "RealmBetweenJump_Text"), this.uuf.SetLocalTextNew("RealmBetweenGetReward_Text")
    }
    Refresh(t) {
        this.sOn = t;
        var i = ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetMotorChallengeConfig(t.Id),
            e = 2 === t.Status;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.ScoreText), this.GetText(1)
            .SetText(t.Current + "/" + t.Target), this.SVl(i.Reward), this.uuf.SetUiActive(0 === t.Status), this
            .GetItem(4)
            .SetUIActive(1 === t.Status), this.GetItem(7)
            .SetUIActive(e)
    }
    SetClickRewardCb(t) {
        this.GKc = t
    }
    SVl(t) {
        var i = [];
        for (const e of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t)) i.push({
            Item: e,
            HasClaimed: 2 === this.sOn.Status
        });
        this.bOe.RefreshByData(i)
    }
}
//# sourceMappingURL=RealmBetweenVehicleTaskView.js.map
