"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsAnimNotifyStateEnablePhotograph = void 0;
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyStateEnablePhotograph extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.MontageTag = "Enable"
    }
    Constructor() {}
    K2_NotifyBegin(e, a, r) {
        var t, e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent?.Entity) && (e = e
            .GetComponent(0)
            .GetPbDataId(), (t = ModelManager_1.ModelManager.PhotographModel.MontageTagSet.get(e)) ? t.add(
                this.MontageTag) : ModelManager_1.ModelManager.PhotographModel.MontageTagSet.set(e, new Set(
                [this.MontageTag]))), !0
    }
    K2_NotifyEnd(e, a) {
        var r, e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent?.Entity) && (e = e
                .GetComponent(0)
                .GetPbDataId(), r = ModelManager_1.ModelManager.PhotographModel.MontageTagSet.get(e)) && (r
                .delete(this.MontageTag), 0 === r.size) && ModelManager_1.ModelManager.PhotographModel
            .MontageTagSet.delete(e), !0
    }
}
exports.TsAnimNotifyStateEnablePhotograph = TsAnimNotifyStateEnablePhotograph, exports.default =
    TsAnimNotifyStateEnablePhotograph;
//# sourceMappingURL=TsAnimNotifyStateEnablePhotograph.js.map
