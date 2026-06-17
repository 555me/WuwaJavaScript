"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyAddTag extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.Tag = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        var e = e.GetOwner();
        t = this.Tag?.TagId;
        return e instanceof TsBaseCharacter_1.default && t && (e = e.CharacterActorComponent.Entity?.GetComponent(220)) && e.TagContainer.UpdateExactTag(4, t, 1), !0
    }
    GetNotifyName()
    {

        return "添加Tag"
    }
}
exports.default = TsAnimNotifyAddTag;
//# sourceMappingURL=TsAnimNotifyAddTag.js.map
