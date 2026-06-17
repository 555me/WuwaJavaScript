"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingTaskView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class BossPilingTaskView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.mll = void 0, this.dll = void 0, this.H3e = void 0, this
            .CNe = void 0, this.g3e = t => {
                ModelManager_1.ModelManager.BossPilingModel.CloseActivityView(t)
            }, this.a4C = () => {
                var t = new BossPilingRewardTabItem;
                return t.SetClickCallBack(this.gll), t
            }, this.rOe = () => {
                return new BossPilingRewardItem
            }, this.gll = t => {
                this.dll?.SetToggleUnCheck(), this.dll = t, this.Z3e()
            }, this.Z3e = () => {
                var t;
                this.dll && (t = this.CNe.GetTaskGroupByLevel(this.dll.GetLevelId()), this.H3e?.RefreshByData(t,
                    () => {
                        for (const t of this.mll.GetLayoutItemList()) t.RefreshRedDot()
                    }, !0))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBossPilingReward, this.Z3e), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.lqe.SetTitleByTextIdAndArgNew("BossPilingActivity_RewardTitle"), this.mll =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.a4C), this.H3e =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this.rOe), this.CNe = ModelManager_1
            .ModelManager.BossPilingModel.GetActivityData();
        var [t, i] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.CNe);
        this.GetText(5)
            ?.SetUIActive(t), this.GetText(5)
            ?.SetText(i)
    }
    OnBeforeShow() {
        var t = this.CNe.GetTaskTabList();
        this.mll?.RefreshByData(t, void 0, !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBossPilingReward, this.Z3e)
    }
    OnTick(t) {
        var [i, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.CNe);
        this.GetText(5)
            ?.SetUIActive(i), this.GetText(5)
            ?.SetText(e)
    }
}
exports.BossPilingTaskView = BossPilingTaskView;
class BossPilingRewardTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xe = 0, this.ClickCallBack = void 0, this.kqe = () => {
            this.ClickCallBack?.(this)
        }
    }
    SetClickCallBack(t) {
        this.ClickCallBack = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, i, e) {
        this.xe = t, 0 === e ? (this.ClickCallBack?.(this), this.GetExtendToggle(0)
            .SetToggleState(1)) : this.SetToggleUnCheck();
        e = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(t);
        e && (this.GetText(1)
            .ShowTextNew(e.LevelName), this.SetTextureByPath(e.TaskIndexTex, this.GetTexture(2)), this
            .RefreshRedDot())
    }
    RefreshRedDot() {
        var t = ModelManager_1.ModelManager.BossPilingModel.GetActivityData();
        this.GetItem(3)
            ?.SetUIActive(t.CheckLevelTaskRedDot(this.xe))
    }
    SetToggleUnCheck() {
        this.GetExtendToggle(0)
            .SetToggleState(0)
    }
    GetLevelId() {
        return this.xe
    }
}
class BossPilingRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$Tt = void 0, this.s4e = void 0, this.W2e = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.nqe = () => {
            this.$Tt?.ClickFunction?.()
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
            [4, this.nqe]
        ]
    }
    OnStart() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.W2e)
    }
    Refresh(t, i, e) {
        this.$Tt = t, this.GetText(1)
            .SetText(t.NameTextArgs[0] + "/" + t.NameTextArgs[1]), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(0), "BossPilingActivity_Reward08", t.NameTextArgs[1]), this.GetButton(4)
            .RootUIComp.SetUIActive(1 === t.RewardState), this.GetItem(5)
            ?.SetUIActive(0 === t.RewardState), this.GetItem(6)
            ?.SetUIActive(2 === t.RewardState), this.s4e?.RefreshByData(t.RewardList ?? [])
    }
}
//# sourceMappingURL=BossPilingTaskView.js.map
