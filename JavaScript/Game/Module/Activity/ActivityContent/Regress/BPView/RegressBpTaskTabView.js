"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegressBpTaskTabView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    regressTaskTypeSortRecord = {
        [0]: 1,
        1: 0,
        2: 2,
        6: 3
    },
    regressTaskRewardStateSortRecord = {
        [0]: 1,
        1: 0,
        2: 2
    };
class RegressBpTaskTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.ubf = void 0, this.kou = () => new RegressBpTaskItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.ubf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
            .GetOwner(), this.kou), this.RefreshView()
    }
    OnClickBtnClaimAll() {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
        .RequestClaimAllTaskReward()
    }
    RefreshBtnClaimVisible(e) {
        e.SetUIActive(ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.HasReachableConstantTask())
    }
    OnBeforeShow() {
        this.RefreshView(!0)
    }
    RefreshView(e) {
        const i = ModelManager_1.ModelManager.ActivityRegressModel?.ActivityData;
        var r;
        this.ubf && i && 0 !== (r = [0, 1, 6].reduce((e, r) => {
                r = i.GetRegressTaskListByType(r);
                return r?.length && e.push(...r), e
            }, []))
            .length && (this.wNf(r), this.ubf.RefreshByData(r, void 0, void 0, e))
    }
    wNf(e) {
        e.sort((e, r) => {
            var i = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(e
                    .Id),
                t = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(r
                    .Id);
            return i !== t ? regressTaskRewardStateSortRecord[i] - regressTaskRewardStateSortRecord[t] :
                (i = e.TaskType) !== (t = r.TaskType) ? regressTaskTypeSortRecord[i] -
                regressTaskTypeSortRecord[t] : e.Id - r.Id
        })
    }
}
exports.RegressBpTaskTabView = RegressBpTaskTabView;
class RegressBpTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.PNf = void 0, this.rOe = () => new CommonItemSmallItemGrid_1
            .CommonItemSmallItemGrid, this.YP = () => {
                var e = this.Pe,
                    r = e.Id,
                    i = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(r);
                0 === i ? ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
                    .JumpByQuestConfig(e) : 1 === i && (ModelManager_1.ModelManager.ActivityRegressModel
                        .ActivityData.IsRegressTaskScoreOverExp() && ScrollingTipsController_1
                        .ScrollingTipsController.ShowTipsByTextId("RecallActivity_Task_Max"),
                        ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
                        .RequestClaimTaskReward(r))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UISprite],
            [6, UE.UIButtonComponent],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UISprite],
            [10, UE.UISprite],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.YP],
            [6, this.YP]
        ]
    }
    OnStart() {
        this.PNf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.rOe)
    }
    Refresh(e, r, i) {
        this.Pe = e, this.GridIndex = i;
        var i = this.GetText(0),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.TargetName), e.Id),
            [t, s] = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskProgressTuple(i),
            o = this.GetText(1),
            e = (this.wJf() && 0 === e.TaskType ? LguiUtil_1.LguiUtil.SetLocalTextNew(o,
                    "Recall_BP_Task_Repeat", t, s) : o.SetText(t + "/" + s), ModelManager_1.ModelManager
                .ActivityRegressModel.ActivityData.GetTaskRewardState(i));
        this.Z3e(), this.GetButton(4)
            .RootUIComp.SetUIActive(0 === e), this.GetButton(6)
            .RootUIComp.SetUIActive(1 === e), this.GetSprite(5)
            .SetUIActive(2 === e), this.qSo()
    }
    Z3e() {
        var e = ModelManager_1.ModelManager.ActivityRegressModel.GetDropPreviewRewardItemListForPreview(this.Pe
            .TargetReward);
        this.PNf.RefreshByData(e)
    }
    wJf() {
        var e = this.Pe,
            r = e.TaskType,
            e = e.TaskSubType;
        let i = 0 === r && 2 !== e && 1 !== e ? !0 : 2 === r || 6 === r;
        return !i
    }
    qSo() {
        var e, r, i, t = this.Pe,
            s = this.GetItem(8),
            t = t.TaskType;
        this.wJf() ? (s.SetUIActive(!0), e = this.GetSprite(9), r = this.GetSprite(10), i = this.GetText(11),
            0 === t ? (e.SetUIActive(!0), r.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                "Recall_BP_Task_Type_2")) : 1 === t && (e.SetUIActive(!1), r.SetUIActive(!0), LguiUtil_1
                .LguiUtil.SetLocalTextNew(i, "Recall_BP_Task_Type_1"))) : s.SetUIActive(!1)
    }
}
//# sourceMappingURL=RegressBpTaskTabView.js.map
