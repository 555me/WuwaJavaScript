"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SimpleLogicTreeCountDownView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
class SimpleLogicTreeCountDownView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.KWc = (e, t) => {
            var i = this.GetText(0);
            e <= 0 ? this.Qtd() : (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e), i?.SetText(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        e && this.GetText(1)
            ?.SetText(e.Title)
    }
    OnAddEventListener() {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGamePlayCdChanged,
            this.KWc)
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnGamePlayCdChanged, this.KWc)
    }
    Qtd() {
        ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !0, this.CloseMe(e => {
            e && (ModelManager_1.ModelManager.GeneralLogicTreeModel.CountDownViewClosing = !1)
        })
    }
}
exports.SimpleLogicTreeCountDownView = SimpleLogicTreeCountDownView;
//# sourceMappingURL=SimpleLogicTreeCountDownView.js.map
