"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityWheelTowerRewardView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    wheelTowerDiffList = [0, 1];
class ActivityWheelTowerRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.ruf = void 0, this.T8e = void 0, this.ouf = !1, this.Hwn =
            () => {
                var e = new RewardTabItem;
                return e.SetToggleClickCallback(this.pqe), e
            }, this.pqe = e => {
                this.ruf?.SelectGridProxy(e), this.ouf = 1 === e, this.nuf()
            }, this.rOe = () => {
                var e = new RewardItem;
                return e.SetOnClickReceiveCallback(this.suf), e
            }, this.suf = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestTaskReceive(this
                        .ouf)
                    .then(() => {
                        this.ruf?.GetGenericLayout()
                            ?.RefreshWithoutDataSync(), this.nuf()
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, await this.Qyi.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.ruf = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(1), this.Hwn, void 0), this.T8e = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.rOe, void 0)
    }
    OnStart() {
        this.ruf?.RefreshByData(wheelTowerDiffList, () => {
            this.ruf?.GetScrollItemByIndex(0)
                ?.SetToggleStateForce(!0, !0)
        }, !0), this.Qyi?.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    nuf() {
        const t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        var e = t.GetLevelRecord(this.ouf),
            e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRewardConfigListByLevelId(e.gG_);
        const s = e => {
            switch (t.GetTaskState(e)) {
                case 0:
                    return 0;
                case 2:
                    return 2;
                default:
                    return 1
            }
        };
        e = [...e].sort((e, t) => {
            var i = s(e.Id),
                r = s(t.Id);
            return i !== r ? i - r : e.Id - t.Id
        });
        this.T8e?.RefreshByData(e.map(e => e.Id), void 0, !0)
    }
}
exports.ActivityWheelTowerRewardView = ActivityWheelTowerRewardView;
class RewardTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.auf = -1, this.Erf = void 0, this.kqe = () => {
            this.Erf?.(this.auf)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        const e = this.GetExtendToggle(0);
        e.CanExecuteChange.Bind(() => 1 !== e.ToggleState), ModelManager_1.ModelManager.WheelTowerModel
            ?.ActivityData.RecordReadReward()
    }
    Refresh(e, t, i) {
        var e = 1 === (this.auf = e),
            r = e ? "WheelBattleMode_Endless" : "WheelBattleMode_Normal",
            r = (this.GetText(2)
                ?.ShowTextNew(r), ModelManager_1.ModelManager.WheelTowerModel.ActivityData),
            e = e ? 2 : 1,
            s = r.GetTotalRewardProgress(e),
            o = r.GetCurrentRewardProgress(e),
            o = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelBattleMode_Progress", o, s), r
                .HasAnyRewardCanReceive(e));
        this.GetItem(1)
            ?.SetUIActive(o)
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    SetToggleStateForce(e, t) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, t)
    }
    OnDeselected(e) {
        this.SetToggleStateForce(!1, !1)
    }
}
class RewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.huf = void 0, this.FVc = () => {
            this.huf?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.FVc]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, void 0)
    }
    Refresh(e, t, i) {
        var r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRewardConfigById(e),
            r = (this.GetText(0)
                ?.ShowTextNew(r.Desc), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(
                    r.DropId)),
            r = (this.H3e?.RefreshByData(r), ModelManager_1.ModelManager.WheelTowerModel.ActivityData),
            s = r.IsRewardCanReceive(e),
            o = r.IsRewardCompleted(e),
            s = (this.GetButton(4)
                ?.RootUIComp.SetUIActive(s), this.GetItem(6)
                ?.SetUIActive(o), this.GetItem(5)
                ?.SetUIActive(!s && !o), r.GetTask(e));
        this.GetText(1)
            ?.SetText(s.Current + "/" + s.Target)
    }
    SetOnClickReceiveCallback(e) {
        this.huf = e
    }
}
//# sourceMappingURL=WheelTowerRewardView.js.map
