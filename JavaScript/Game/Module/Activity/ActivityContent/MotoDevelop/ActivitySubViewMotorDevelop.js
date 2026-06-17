"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySubViewMotorDevelopMonsterItem = exports.ActivitySubViewMotorDevelop = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    ActivityMotoDevelopController_1 = require("./ActivityMotoDevelopController");
class ActivitySubViewMotorDevelop extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.TaskGenericLayout = void 0, this.PanelLock = void 0, this.ActivityData =
            void 0, this.TitleComponent = void 0, this.g5m = () => {
                var t = ConfigManager_1.ConfigManager.ActivityMotorDevelopConfig.GetActivityDataById(
                    ActivityMotoDevelopController_1.ActivityMotorDevelopController.ActivityId);
                t && ControllerHolder_1.ControllerHolder.MotorcycleDevelopController
                    .OpenMotorDevelopTechTreeTabView(t.SkillTreeId)
            }, this.RefreshTaskLayout = (t = !1) => {
                var e = ActivityMotoDevelopController_1.ActivityMotorDevelopController.GetActivityData();
                e && this.TaskGenericLayout.RefreshByDataAsync(e.GetMotorDevelopTaskList() ?? [], t)
            }, this.V2e = () => new ActivitySubViewMotorDevelopMonsterItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.g5m]
        ]
    }
    async OnBeforeStartAsync() {
        this.TaskGenericLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.V2e);
        var t = [],
            e = this.GetItem(0),
            e = (this.TitleComponent = new ActivityTitleTypeA_1.ActivityTitleTypeA, t.push(this.TitleComponent
                .CreateThenShowByActorAsync(e.GetOwner())), this.GetItem(3));
        this.PanelLock = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, t.push(this.PanelLock
            .CreateThenShowByActorAsync(e.GetOwner())), await Promise.all(t)
    }
    OnStart() {
        ActivityMotoDevelopController_1.ActivityMotorDevelopController.RefreshFirstUnlockUnReadRedDot(), this
            .TitleComponent.SetActivityBaseData(this.ActivityBaseData), this.TitleComponent.SetTitleByText(this
                .ActivityBaseData.GetTitle())
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorDevelopTaskUpdate, this.RefreshTaskLayout)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorDevelopTaskUpdate, this
            .RefreshTaskLayout)
    }
    OnRefreshView() {
        this.RefreshTimerText(), this.RefreshTaskLayout(!0), this._Fe()
    }
    OnTimer(t) {
        this.RefreshTimerText()
    }
    _Fe() {
        var t = this.ActivityBaseData.IsUnLock();
        this.GetItem(3)
            .SetUIActive(!t), this.GetButton(4)
            .RootUIComp.SetUIActive(t), t || (t = this.ActivityBaseData.ConditionGroupId, (t =
                    LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t)) && this.PanelLock
                .SetTextByTextId(t), this.PanelLock.ButtonCallBack = () => {
                    ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(this
                        .ActivityBaseData.Id)
                })
    }
    RefreshTimerText() {
        var [t, e] = this.GetTimeVisibleAndRemainTime();
        this.TitleComponent.SetTimeTextVisible(t), t && this.TitleComponent.SetTimeTextByText(e)
    }
}
exports.ActivitySubViewMotorDevelop = ActivitySubViewMotorDevelop;
class ActivitySubViewMotorDevelopMonsterItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.RewardItem = void 0, this.H2e = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.H2e]
        ]
    }
    OnStart() {
        this.RewardItem = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.RewardItem.Initialize(this
            .GetItem(1)
            .GetOwner()), this.RewardItem.BindOnExtendTogglePress(t => {
            var e = this.Data.s5n;
            switch (this.Data.H6n) {
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                    break;
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                    ActivityMotoDevelopController_1.ActivityMotorDevelopController.RewardReceiveRequest(
                        [e])
            }
        })
    }
    Refresh(t, e, i) {
        this.Data = t;
        var o = ConfigManager_1.ConfigManager.ActivityMotorDevelopConfig.GetMotorDevelopTaskById(t.s5n);
        if (o) {
            var r = Array.from(o.TaskRewardShow.keys())[0],
                s = o.TaskRewardShow.get(r),
                n = (this.RewardItem.Refresh([{
                    IncId: 0,
                    ItemId: r
                }, s]), this.RewardItem.SetReceivedVisible(t.H6n === Protocol_1.Aki.Protocol.Bwu
                    .Proto_ConditionTaskTaken), this.RewardItem.SetLockVisible(t.H6n === Protocol_1.Aki
                    .Protocol.Bwu.Proto_ConditionTaskRunning), this.RewardItem.SetReceivableVisible(t
                    .H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish), this.GetTexture(5)),
                l = this.GetTexture(4);
            switch (n.SetUIActive(!1), l.SetUIActive(!1), t.H6n) {
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                    break;
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                    n.SetUIActive(!0);
                    break;
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                    l.SetUIActive(!0)
            }
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), o.TaskName), this.GetText(3)
                .SetText(`(${t.lMs}/${t.j6n})`)
        }
    }
}
exports.ActivitySubViewMotorDevelopMonsterItem = ActivitySubViewMotorDevelopMonsterItem;
//# sourceMappingURL=ActivitySubViewMotorDevelop.js.map
