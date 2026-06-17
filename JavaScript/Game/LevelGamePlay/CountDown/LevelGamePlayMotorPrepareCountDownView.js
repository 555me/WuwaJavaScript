"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelGamePlayMotorPrepareCountDownView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    LevelGamePlayPrepareCountDownDefine_1 = require("./LevelGamePlayPrepareCountDownDefine");
class LevelGamePlayMotorPrepareCountDownView extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    GetExtraResourceId(e) {
        return e.UiStyle ? LevelGamePlayPrepareCountDownDefine_1.countDownUiStyleToResourceId[e.UiStyle] ?? "" :
            ""
    }
    OnStart() {
        var e = this.OpenParam;
        e.TidText && (e = PublicUtil_1.PublicUtil.GetConfigTextByKey(e.TidText), this.GetText(0)
            ?.SetText(e))
    }
    OnAfterPlayStartSequence() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd), this
        .CloseMe()
    }
}
exports.LevelGamePlayMotorPrepareCountDownView = LevelGamePlayMotorPrepareCountDownView;
//# sourceMappingURL=LevelGamePlayMotorPrepareCountDownView.js.map
