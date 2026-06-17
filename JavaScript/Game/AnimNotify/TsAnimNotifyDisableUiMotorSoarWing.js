"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsSkeletalObserver_1 = require("../Module/SkeletalObserver/TsSkeletalObserver"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyDisableUiMotorSoarWing extends TsAnimNotifyBase_1.default {
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, s) {
        var e = e.GetOwner();
        return e instanceof TsSkeletalObserver_1.default && !!(e = ((e.Model?.CheckGetComponent(42))
                ?.GetAttachActorComponent()
                ?.Owner)
            ?.CheckGetComponent(45)) && (e.SetActive(!1), !0)
    }
    GetNotifyName() {
        return "隐藏Ui摩托翱翔翼"
    }
}
exports.default = TsAnimNotifyDisableUiMotorSoarWing;
//# sourceMappingURL=TsAnimNotifyDisableUiMotorSoarWing.js.map
