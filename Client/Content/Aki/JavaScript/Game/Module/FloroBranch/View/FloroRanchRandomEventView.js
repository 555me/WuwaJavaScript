"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRandomEventItem = exports.FloroRanchRandomEventView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FloroRanchController_1 = require("../FloroRanchController");
class FloroRanchRandomEventView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pIa = void 0, this.PNo = void 0, this.iO1 = void 0, this.IDu = 0, this.TDu = () => {
            var t = new FloroRanchRandomEventItem;
            return t.BindClickCallback(this.bDu), t
        }, this.sOt = () => {
            var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().Id,
                e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
            FloroRanchController_1.FloroRanchController.SendFloroRanchPlayEventChoiceRequest(t, e, this.pIa.J2s, this.IDu, t => {
                this.CloseMe(), this.PNo?.()
            })
        }, this.bDu = (t, e) => {
            this.IDu !== e && (this.IDu = e, this.iO1.SelectGridProxy(t))
        }, this.Ndu = () => {
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.HideRecordView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [7, UE.SpineSkeletonAnimationComponent],
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIGridLayout],
            [3, UE.UIButtonComponent],
            [8, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.sOt],
            [5, this.Ndu]
        ]
    }
    async OnBeforeStartAsync() {}
    OnStart() {
        var t = this.OpenParam;
        this.PNo = t.CloseCallback, this.pIa = t.EventData, this.iO1 = new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.TDu, this.GetItem(3).GetOwner())
    }
    OnBeforeShow() {
        var t = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRandomEvent(this.pIa.J2s),
            t = (this.GetText(0)?.ShowTextNew(t.GetEventTitle()), this.GetText(1)?.ShowTextNew(t.GetEventDesc()), this.pIa.zru);
        this.iO1?.RefreshByData(t), this.GetSpine(7).SetAnimation(0, "idle", !0)
    }
}
exports.FloroRanchRandomEventView = FloroRanchRandomEventView;
class FloroRanchRandomEventItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.NTt = void 0, this.RDu = 0, this.kqe = () => {
            this.NTt(this.GridIndex, this.RDu)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, i) {
        this.RDu = t;
        t = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTagConfig(this.RDu);
        t ? this.GetText(1)?.ShowTextNew(t.Name) : this.GetText(1)?.ShowTextNew("Farm_Skip")
    }
    BindClickCallback(t) {
        this.NTt = t
    }
    OnSelected(t) {
        this.GetExtendToggle(0).SetToggleStateForce(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0).SetToggleStateForce(0)
    }
}
exports.FloroRanchRandomEventItem = FloroRanchRandomEventItem;
//# sourceMappingURL=FloroRanchRandomEventView.js.map