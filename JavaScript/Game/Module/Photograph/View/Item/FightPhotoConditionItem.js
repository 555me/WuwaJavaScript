"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoConditionItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FightPhotoConditionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Aol = 0, this.BPd = () => {
            this.RefreshConditionStatus()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UITexture]
        ]
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeFightPhotoOption, this.BPd)
    }
    Refresh(e, t, r) {
        this.Aol = e.ConditionType, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Text), this
            .RefreshConditionStatus()
    }
    RefreshConditionStatus() {
        var e = ModelManager_1.ModelManager.FightPhotoModel,
            t = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        let r = !1;
        r = 1 === this.Aol ? e.CheckCameraCondition(t?.CameraCondition) : e.CheckRoleInCamera(t
                ?.PhotographCondition) && e.CheckPhotographCondition(t?.PhotographCondition), this.GetSprite(0)
            ?.SetUIActive(r), this.GetTexture(2)
            ?.SetUIActive(r)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeFightPhotoOption, this.BPd)
    }
}
exports.FightPhotoConditionItem = FightPhotoConditionItem;
//# sourceMappingURL=FightPhotoConditionItem.js.map
