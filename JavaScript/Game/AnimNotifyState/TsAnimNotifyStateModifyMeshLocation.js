"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyStateModifyMeshLocation extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.RelativeLocation = void 0
    }
    Constructor() {}
    K2_NotifyBegin(t, e, s) {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(t = t.GetEntityNoBlueprint()
                ?.GetComponent(191))
            ?.Valid || !t.Actor?.Mesh?.IsValid() || (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(
                this.RelativeLocation), t.AddModelLocation(MathUtils_1.MathUtils.CommonTempVector), 0))
    }
    K2_NotifyEnd(t, e) {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(t = t.GetEntityNoBlueprint()
                ?.GetComponent(191))
            ?.Valid || !t.Actor?.Mesh?.IsValid() || (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(
                    this.RelativeLocation), MathUtils_1.MathUtils.CommonTempVector.UnaryNegation(MathUtils_1
                    .MathUtils.CommonTempVector), t.AddModelLocation(MathUtils_1.MathUtils
                .CommonTempVector), 0))
    }
    GetNotifyName() {
        return "调整Mesh相对位置"
    }
}
exports.default = TsAnimNotifyStateModifyMeshLocation;
//# sourceMappingURL=TsAnimNotifyStateModifyMeshLocation.js.map
