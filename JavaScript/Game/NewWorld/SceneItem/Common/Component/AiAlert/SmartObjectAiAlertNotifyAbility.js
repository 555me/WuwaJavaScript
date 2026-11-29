"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmartObjectAiAlertNotifyAbility = void 0;
const AudioController_1 = require("../../../../../../Core/Audio/AudioController");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
Global_1 = require("../../../../../Global");
LevelEntityAbilityBase_1 = require("../../../../../LevelEntityAbility/LevelEntityAbilityBase");
CharacterUnifiedStateTypes_1 = require("../../../../Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
class SmartObjectAiAlertNotifyAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.l6S = void 0;
        this.vtn = void 0;
        this.Pe = void 0;
        this._6S = void 0;
        this.u6S = (t, e) =>
        {
            this.c6S(t, e)
        };
        this.W_n = t =>
        {
            var e;
            this.Pe?.GetIsCharacterMoving() && void 0 !== (e = this.Pe.Config.AlertSound) && AudioController_1.AudioController.PostEvent(e, Global_1.Global.BaseCharacter)
        };
        this.d6S = (t, e) =>
        {
            e === CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop || e === CharacterUnifiedStateTypes_1.ECharMoveState.RunStop || e === CharacterUnifiedStateTypes_1.ECharMoveState.SprintStop ? this.Pe?.SetCharacterMoving(!1) : e !== CharacterUnifiedStateTypes_1.ECharMoveState.Walk && e !== CharacterUnifiedStateTypes_1.ECharMoveState.Run && e !== CharacterUnifiedStateTypes_1.ECharMoveState.Sprint || this.Pe?.SetCharacterMoving(!0)
        };
        this.m6S = (t, e) =>
        {
            e && this.Pe?.UpdateSelfStateAlert(t)
        }
    }
    OnAddAbility(t)
    {
        return !(!t.GetComponent(154)?.GetSmartObjectAiAlertData() || !t.GetComponent(95))
    }
    OnActivated(t)
    {
        if (this.l6S = t.GetComponent(154); this.vtn = t.GetComponent(95); this.Pe = this.l6S?.GetSmartObjectAiAlertData(); this.vtn && this.Pe)
        {
            this.Pe.UpdateSelfStateAlert(t.GetComponent(151)?.StateTagId ?? 0);
            for (var [, e] of this.vtn.GetEntitiesInRangeLocal() ?? []) this.c6S(!0, e);
            this.vtn.AddOnEntityOverlapCallback(this.u6S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharFootOnTheGround; this.W_n);
            this._6S = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
            this._6S && EventSystem_1.EventSystem.AddWithTarget(this._6S, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.d6S), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnSceneItemStateChange; this.m6S)
        }
    }
    OnTick(t, e)
    {
        t = t.GetComponent(154)?.GetSmartObjectAiAlertData();
        if (t)
        {
            var i = t.GetAlertEntities();
            if (0 !== i.size)
            {
                i = t.GetAlertRate();
                if (0 !== i)
                {
                    var s = i * e * TimeUtil_1.TimeUtil.Millisecond;
                    for (const r of t.GetAlertEntities()) EventSystem_1.EventSystem.EmitWithTarget(r, EventDefine_1.EEventName.SmartObjectAiAlterNotify, s)
                }
            }
        }
    }
    OnDeactivated(t)
    {
        this.vtn?.RemoveOnEntityOverlapCallback(this.u6S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharFootOnTheGround; this.W_n);
        this._6S && EventSystem_1.EventSystem.RemoveWithTarget(this._6S, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.d6S), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnSceneItemStateChange; this.m6S) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnSceneItemStateChange; this.m6S);
        this.Pe?.ResetRuntimeData();
        this.l6S = void 0;
        this.vtn = void 0;
        this.Pe = void 0;
        this._6S = void 0
    }
    c6S(t, e)
    {
        e = e.Entity;
        e && this.Pe && (this.Pe.Config.ExcludeEntities?.includes(e.GetComponent(0).GetPbDataId()) || this.j_n(e) && (t ? this.Pe.AddAlertEntity(e) : this.Pe.RemoveAlertEntity(e.Id)))
    }
    j_n(t)
    {
        return !!t.GetComponent(54)?.AiController?.AiAlert?.AiAlertConfig
    }
}
exports.SmartObjectAiAlertNotifyAbility = SmartObjectAiAlertNotifyAbility;
//# sourceMappingURL=SmartObjectAiAlertNotifyAbility.js.map
