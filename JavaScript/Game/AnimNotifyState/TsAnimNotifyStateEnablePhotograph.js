"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TsAnimNotifyStateEnablePhotograph = void 0;
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateEnablePhotograph extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MontageTag = "Enable"
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, a, t)
    {
        var r;
        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent?.Entity) && (e = e.GetComponent(0).GetPbDataId(), (r = ModelManager_1.ModelManager.PhotographModel.MontageTagSet.get(e)) ? r.add(this.MontageTag) : ModelManager_1.ModelManager.PhotographModel.MontageTagSet.set(e, new Set([this.MontageTag]))), !0
    }
    K2_NotifyEnd(e, a)
    {
        var t;
        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent?.Entity) && (e = e.GetComponent(0).GetPbDataId(); t = ModelManager_1.ModelManager.PhotographModel.MontageTagSet.get(e)) && (t.delete(this.MontageTag); 0 === t.size) && ModelManager_1.ModelManager.PhotographModel.MontageTagSet.delete(e), !0
    }
}
exports.TsAnimNotifyStateEnablePhotograph = TsAnimNotifyStateEnablePhotograph;
exports.default = TsAnimNotifyStateEnablePhotograph;
//# sourceMappingURL=TsAnimNotifyStateEnablePhotograph.js.map
