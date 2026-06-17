"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBuffSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    WheelTowerDefine_1 = require("../WheelTowerDefine");
class WheelTowerBuffSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Hrf = void 0, this.jrf = -1, this.$rf = () => {
            var e = new BuffCard;
            return e.SetToggleCallback(this.ZW1), e
        }, this.ZW1 = (e, i) => {
            this.jrf = e, this.Hrf?.SelectGridProxy(i), this.GetButton(4)
                ?.SetSelfInteractive(!0)
        }, this.p5t = () => {
            -1 !== this.jrf && (ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff = this.jrf), this
                .CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.Hrf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2)
                .GetOwner(), this.$rf), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.GetItem(5)
            ?.SetUIActive(ModelManager_1.ModelManager.WheelTowerModel.EndlessMode), this.GetItem(6)
            ?.SetUIActive(!ModelManager_1.ModelManager.WheelTowerModel.EndlessMode)
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetLevelBuffList();
        this.Hrf?.RefreshByData([...e]), this.lqe?.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.GetButton(4)
            ?.SetSelfInteractive(-1 !== this.jrf)
    }
    GetExtraResourceId(e) {
        return e === WheelTowerDefine_1.WHEEL_TOWER_VERSION_32 ? "UiView_WheelTowerBuffSelect32" : ""
    }
}
exports.WheelTowerBuffSelectView = WheelTowerBuffSelectView;
class BuffCard extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.eHr = -1, this.WYl = void 0, this.N8e = () => {
            this.WYl?.(this.eHr, this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    Refresh(e, i, t) {
        this.eHr = e;
        var s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(e);
        this.SetTextureShowUntilLoaded(s.Icon, this.GetTexture(1)), this.GetText(2)
            ?.ShowTextNew(s.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), s.Desc, ...s.DescParam),
            this.GetItem(4)
            ?.SetUIActive(ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff === e), this.SetToggleSelect(
                !1, !0)
    }
    OnDeselected(e) {
        this.SetToggleSelect(!1)
    }
    SetToggleCallback(e) {
        this.WYl = e
    }
    SetToggleSelect(e, i = !1) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(e ? 1 : 0, !1, !1, i)
    }
}
//# sourceMappingURL=WheelTowerBuffSelectView.js.map
