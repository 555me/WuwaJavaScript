"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmartObjectAiAlertData = void 0;
const GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
class SmartObjectAiAlertData
{
    constructor(t)
    {
        this.Config = t;
        this.n6S = new Map;
        this.s6S = new Map;
        this.a6S = !1;
        this.h6S = 0;
        for (const s of t.ExtraAiAlert.SelfStateAlert ?? [])
        {
            var e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s.State);
            this.s6S.set(e, s.Alert)
        }
    }
    AddAlertEntity(t)
    {
        this.n6S.set(t.Id, t)
    }
    RemoveAlertEntity(t)
    {
        this.n6S.delete(t)
    }
    GetAlertEntities()
    {
        return this.n6S
    }
    SetCharacterMoving(t)
    {
        this.a6S = t
    }
    GetIsCharacterMoving()
    {
        return this.a6S
    }
    UpdateSelfStateAlert(t)
    {
        this.h6S = this.s6S.get(t) ?? 0
    }
    GetAlertRate()
    {
        var t = this.Config.ExtraAiAlert;
        return (this.a6S ? t.MoveAlert ?? 0 : t.StopAlert ?? 0) + this.h6S
    }
    ResetRuntimeData()
    {
        this.n6S.clear();
        this.a6S = !1;
        this.h6S = 0
    }
    Clear()
    {
        this.ResetRuntimeData();
        this.s6S.clear()
    }
}
exports.SmartObjectAiAlertData = SmartObjectAiAlertData;
//# sourceMappingURL=SmartObjectAiAlertData.js.map
