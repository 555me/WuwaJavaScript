"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorParkourRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    MultiMotorParkourTaskItem_1 = require("./MultiMotorParkourTaskItem"),
    MultiMotorParkourTaskTabItem_1 = require("./MultiMotorParkourTaskTabItem");
class MultiMotorParkourRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.mFi = [], this.lbf = void 0, this.Ny1 = void 0, this.ubf = void 0, this.wNe = () => {
            this.Ny1.RefreshAllGridProxies(), this.Ooh()
        }, this.HEu = t => {
            this.lbf = t;
            t = this.mFi.findIndex(t => t.LevelId === this.lbf.LevelId);
            this.Ny1.SelectGridProxy(t), this.Ooh()
        }, this.Hwn = () => {
            var t = new MultiMotorParkourTaskTabItem_1.MultiMotorParkourTaskTabItem;
            return t.OnToggleCallback = this.HEu, t
        }, this.kou = () => {
            return new MultiMotorParkourTaskItem_1.MultiMotorParkourTaskItem
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UILoopScrollViewComponent],
            [6, UE.UIItem],
            [7, UE.UIText]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    async OnBeforeStartAsync() {
        var t = this.OpenParam;
        this.CNe = t.ActivityData;
        new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)).SetCloseCallBack(this.AMo), this.Ny1 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(3).GetOwner(), this.Hwn), this.ubf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4), this.GetItem(6).GetOwner(), this.kou);
        var e = [];
        this.mFi = this.CNe.GetLevelDataList(), e.push(this.Ny1.RefreshByDataAsync(this.mFi)), await Promise.all(e), this.lbf = t.SelectLevelData, this.HEu(this.lbf)
    }
    OnTick(t) {
        var e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"),
            e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe.EndShowTime, e);
        this.GetText(7)?.SetText(e)
    }
    Ooh() {
        var t = this.lbf.TaskList;
        this.ubf.RefreshByData(t, !1, () => {
            this.ubf.ScrollToGridIndex(0)
        }, !0)
    }
}
exports.MultiMotorParkourRewardView = MultiMotorParkourRewardView;
//# sourceMappingURL=MultiMotorParkourRewardView.js.map