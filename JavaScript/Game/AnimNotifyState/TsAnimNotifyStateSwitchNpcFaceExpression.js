"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSwitchNpcFaceExpression extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FaceExpressionId = -1;
        this.PlayExpressionHandle = 0
    }
    Constructor()
    {
        super.Constructor();
        this.PlayExpressionHandle = 0
    }
    K2_NotifyBegin(t, e, s)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity.GetComponent(207)) && (this.PlayExpressionHandle || (this.PlayExpressionHandle = t.ExpressionController.ChangeFaceForExpressionFromAnimNotify(this.FaceExpressionId)), !0)
    }
    K2_NotifyEnd(t, e)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity.GetComponent(207)) && (this.PlayExpressionHandle && (t.ExpressionController.ResetFaceForExpressionFromAnimNotify(this.PlayExpressionHandle); this.PlayExpressionHandle = 0), !0)
    }
    GetNotifyName()
    {
        return "切换Npc表情"
    }
}
exports.default = TsAnimNotifyStateSwitchNpcFaceExpression;
//# sourceMappingURL=TsAnimNotifyStateSwitchNpcFaceExpression.js.map
