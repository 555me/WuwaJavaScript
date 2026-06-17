"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ModelManager_1 = require("../Manager/ModelManager"),
    TsUiSceneRoleActor_1 = require("../Module/UiComponent/TsUiSceneRoleActor"),
    UiTagAnsContext_1 = require(
        "../Module/UiModel/UiModelComponent/Common/UiModelAns/UiAnimNotifyStateContext/UiTagAnsContext");
class TsAnimNotifyStateAddTag extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.Tag = void 0, this.给召唤者添加 = !1, this.UiTagAnsContext = void 0
    }
    Constructor() {
        this.UiTagAnsContext = void 0
    }
    K2_NotifyBegin(t, e, o) {
        var t = t.GetOwner(),
            i = this.Tag?.TagId;
        if (t instanceof TsBaseCharacter_1.default && i) {
            let e = t.CharacterActorComponent?.Entity;
            if (this.给召唤者添加 && (r = e?.GetComponent(0)
                    ?.GetSummonerId() ?? 0, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(r)
                    ?.Entity), e) {
                var r = e.GetComponent(221);
                if (r) return r.TagContainer.UpdateExactTag(4, i, 1), !0
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "No Entity for TsBaseCharacter", ["Name",
                t.GetName()
            ], ["location", t.D_K2_GetActorLocation()])
        } else i && t instanceof TsUiSceneRoleActor_1.default && (this.UiTagAnsContext = new UiTagAnsContext_1
            .UiTagAnsContext(i), t.Model?.CheckGetComponent(6)
            .AddAns("UiTagAnsContext", this.UiTagAnsContext));
        return !1
    }
    K2_NotifyEnd(t, e) {
        var t = t.GetOwner(),
            o = this.Tag?.TagId;
        if (t instanceof TsBaseCharacter_1.default && o) {
            let e = t.CharacterActorComponent?.Entity;
            if (this.给召唤者添加 && (i = e?.GetComponent(0)
                    ?.GetSummonerId() ?? 0, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i)
                    ?.Entity), e) {
                var i = e.GetComponent(221);
                if (i) return i.TagContainer.UpdateExactTag(4, o, -1), !0
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "No Entity for TsBaseCharacter", ["Name",
                t.GetName()
            ], ["location", t.D_K2_GetActorLocation()])
        } else this.UiTagAnsContext && t instanceof TsUiSceneRoleActor_1.default && t.Model?.CheckGetComponent(
                6)
            .ReduceAns("UiTagAnsContext", this.UiTagAnsContext);
        return !1
    }
    GetNotifyName() {
        return "添加TAG"
    }
}
exports.default = TsAnimNotifyStateAddTag;
//# sourceMappingURL=TsAnimNotifyStateAddTag.js.map
