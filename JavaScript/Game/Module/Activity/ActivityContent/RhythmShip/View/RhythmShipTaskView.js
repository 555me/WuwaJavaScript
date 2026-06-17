"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipTaskView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    RhythmShipTaskItem_1 = require("./RhythmShipTaskItem");
class RhythmShipTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.ubf = void 0, this.CiC = void 0, this.piC = new Map, this
            .ebl = void 0, this.hT = 0, this.viC = (e, t) => {
                this.hT !== e && (this.hT = e, this.ebl?.SetToggleState(0), this.ebl = t, this.iam())
            }, this.mEC = () => {
                this.iam()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipTaskRefresh, this.mEC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipTaskRefresh, this.mEC)
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(e
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.ubf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3),
        () => new RhythmShipTaskItem_1.RhythmShipTaskItem), this.CiC = new LoopScrollView_1.LoopScrollView(
            this.GetLoopScrollViewComponent(1), this.GetItem(2)
            .GetOwner(), () => {
                var e = new RhythmShipTaskTabItem;
                return e.OnClickToggleCallBack = this.viC, e
            })
    }
    OnStart() {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskIdByTypeAndActivityId(
                Protocol_1.Aki.Protocol._eC.Proto_Resident, ModelManager_1.ModelManager.RhythmShipModel
                .ActivityId)) {
            var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(r)
                ?.TaskTab;
            if (i) {
                t = t || i;
                let e = this.piC.get(i);
                (e = e || [])
                .push(r), this.piC.set(i, e)
            }
        }
        var e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        e && this.CiC?.RefreshByData(e.TaskTabList, !0, () => {
            this.CiC.SelectGridProxy(0)
        }, !0)
    }
    iam() {
        var e = this.piC.get(this.hT) ?? [],
            e = ModelManager_1.ModelManager.RhythmShipModel.SortTaskItem(e);
        this.ubf?.RefreshByData(e, void 0, !0)
    }
}
exports.RhythmShipTaskView = RhythmShipTaskView;
class RhythmShipTaskTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.TabId = 0, this.OnClickToggleCallBack = void 0, this.kqe = () => {
            this.OnClickToggleCallBack?.(this.TabId, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [0, UE.UIExtendToggle],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        0 < this.TabId && RedDotController_1.RedDotController.UnBindGivenUi("RhythmShipTaskTab", this.GetItem(
            2), this.TabId), this.TabId = e;
        e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskTabById(this.TabId);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.TabName), RedDotController_1
            .RedDotController.BindRedDot("RhythmShipTaskTab", this.GetItem(2), void 0, this.TabId))
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(1, !0)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RhythmShipTaskTab", this.GetItem(2), this.TabId)
    }
}
//# sourceMappingURL=RhythmShipTaskView.js.map
