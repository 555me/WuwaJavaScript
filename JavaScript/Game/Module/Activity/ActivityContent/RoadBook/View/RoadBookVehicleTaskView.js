"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoadBookVehicleTaskView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityRoadBookController_1 = require("../ActivityRoadBookController"),
    RoadBookTaskItem_1 = require("./RoadBookTaskItem");
class RoadBookVehicleTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Otl = void 0, this.b4c = void 0, this.LevelSequencePlayer = void 0, this.WHm =
            void 0, this.OOe = void 0, this.fVl = -1, this.QHm = void 0, this.e3f = () => {
                var t = this.b4c.GetAllMotorTabData()[this.fVl];
                this.YHm(), this.Dke(t)
            }, this.KHm = () => {
                var t = new TabGroupGridItem;
                return t.OnChildToggleCallback = this.XHm, t
            }, this.kou = () => {
                var t = new RoadBookTaskItem_1.MotorChallengeItem(this.b4c);
                return t.SetClickRewardCb(this.GKc), t
            }, this.GKc = () => {
                var t = this.b4c.GetAllMotorTabData()[this.fVl],
                    t = this.b4c.GetMotorItemDataList(t.RewardIds)
                    .filter(t => 0 === t.Status)
                    .map(t => t.Id);
                ActivityRoadBookController_1.ActivityRoadBookController.RequestMultiTakeMotorChallengeReward(t)
            }, this.XHm = (t, i) => {
                this.QHm && this.QHm.SetIsSelect(!1), this.QHm = i, this.QHm.SetIsSelect(!0), this.fVl !== t
                    .TabIndex && (this.fVl = t.TabIndex, t.IsUnlock && !this.b4c.SaveFirstCheckRedDotState(7, t
                        .PlayId) && i.SetItemNewVisible(!1), this.Dke(t))
            }, this.syd = () => {
                for (const t of this.b4c.GetAllMotorTabData())
                    if (t.TabIndex === this.fVl) return void SkipTaskManager_1.SkipTaskManager.RunByConfigId(t
                        .JumpId)
            }, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.b4c.LocalConfig.HelpId)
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
                .GetScrollViewWithScrollbar(1), this.KHm, void 0, !0), this.OOe = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.kou);
        var t = [];
        this.Otl = new PopupCaptionItem_1.PopupCaptionItem, this.Otl.SetHelpCallBack(this.pcr), t.push(this.Otl
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.Otl.SetCloseCallBack(() => {
                this.CloseMe()
            }), await Promise.all(t), await this.YHm(), this.WHm.GetScrollItemByIndex(0)
            ?.SelectFirstTab()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoadBookMotorRefresh, this.e3f)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoadBookMotorRefresh, this.e3f)
    }
    async YHm() {
        var t = this.b4c.GetAllMotorTabData(),
            i = new Map;
        for (const h of t) {
            var e = h.ClassId;
            i.has(e) || i.set(e, []), i.get(e)
                .push(h)
        }
        const s = [],
            r = this.b4c.GetActivityConfig();
        i.forEach((t, i) => {
            t.sort((t, i) => t.IsFinished !== i.IsFinished ? t.IsFinished ? 1 : -1 : t.TabIndex - i
                .TabIndex), s.push({
                TabDataList: t,
                GroupTitleId: r.VehicleClassificationName.get(i)
            })
        }), await this.WHm.RefreshByDataAsync(s)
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
exports.RoadBookVehicleTaskView = RoadBookVehicleTaskView;
class TabGroupGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnChildToggleCallback = void 0, this.B7t = void 0, this.Pe = void 0, this
            .u6t = () => {
                var t = new TabGridItem;
                return t.OnChildToggleCallback = this.OnChildToggleCallback, t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.u6t)
    }
    async RefreshAsync(t, i, e) {
        this.Pe = t, this.GetText(2)
            .ShowTextNew(t.GroupTitleId ?? ""), await this.B7t.RefreshByDataAsync(this.Pe.TabDataList)
    }
    SelectFirstTab() {
        this.B7t.SelectGridProxy(0, !0)
    }
}
class TabGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnChildToggleCallback = void 0, this.JHm = void 0, this.ZHm = void 0, this
            .Pe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.JHm = new MenuTabToggleItem, this.ZHm = new MenuTabToggleItem, t.push(this.JHm.CreateByActorAsync(
                this.GetItem(0)
                .GetOwner())), t.push(this.ZHm.CreateByActorAsync(this.GetItem(1)
                .GetOwner())), this.JHm.OnChildToggleCallback = this.OnChildToggleCallback, this.ZHm
            .OnChildToggleCallback = this.OnChildToggleCallback, await Promise.all(t)
    }
    SetItemNewVisible(t) {
        this.Pe.IsUnlock && this.JHm.SetItemNewVisible(t)
    }
    Refresh(t, i, e) {
        ((this.Pe = t)
            .IsUnlock ? this.JHm : this.ZHm)
        .Refresh(t), (this.Pe.IsUnlock ? this.JHm : this.ZHm)
            .SetIsSelect(i, !1), this.GetItem(0)
            ?.SetUIActive(t.IsUnlock), this.GetItem(1)
            ?.SetUIActive(!t.IsUnlock)
    }
    OnSelected(t) {
        (this.Pe.IsUnlock ? this.JHm : this.ZHm)
        .SetIsSelect(!0, t)
    }
}
class MenuTabToggleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnChildToggleCallback = void 0, this.Pe = void 0, this.e$m = t => {
            this.OnChildToggleCallback?.(this.Pe, this)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.e$m]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.Lke.bind(this))
    }
    Lke() {
        return !0
    }
    Refresh(t) {
        this.Pe = t, this.GetText(1)
            ?.ShowTextNew(t.NameTextId), this.GetSprite(2)
            .SetUIActive(t.IsFinished), this.GetSprite(3)
            .SetUIActive(!t.IsUnlock), this.GetItem(4)
            .SetUIActive(t.HasRedDot), this.GetItem(5)
            .SetUIActive(t.IsUnlock && t.IsNew && !t.HasRedDot)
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
//# sourceMappingURL=RoadBookVehicleTaskView.js.map
