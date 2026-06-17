"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TuningStandBubbleTypeTooLong = exports.TuningStandBubbleTypeReset = exports.TuningStandBubbleTypeLinkComplete = exports.TuningStandBubbleTypeLinkMiss = exports.TuningStandBubbleTypeLinkUp = exports.TuningStandBubbleTypeInValidLink = exports.TuningStandBubbleTypeStartLink = exports.TuningStandBubbleTypeEnter = exports.TuningStandBubbleTypeBase = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
FULUOLUO_TALK = "FLL";
MALE_TALK = "M";
FEMALE_TALK = "F";
class TuningStandBubbleTypeBase
{

    constructor()
    {

        this.CanInterruptBySelf = !1;
        this.PlayFlow = void 0;
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.Enter;
        this.TalkList = [];
        this.TimerHandle = void 0;
        this.CurIndex = 0;
        this.RemainTime = 2
    }
    GetCanInterruptBySelf()
    {

        return this.CanInterruptBySelf
    }
    TryStartBubble(t)
    {

        return !1
    }
    Init(t)
    {

        this.PlayFlow = t;
        var e = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(t.FlowListName, t.FlowId, t.StateId);
        if (e)
        {

            for (const s of e)
                if ("ShowTalk" === s.Name)
                    for (const n of s.Params.TalkItems)
                    {

                        var i = this.CreateBubbleData(n);
                        i && this.TalkList.push(i)
                    }
            0 === this.TalkList.length && (this.PlayFlow = void 0)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 77, "找不到对应的剧本配置", ["FlowListName", t.FlowListName], ["FlowId", t.FlowId], ["StateId", t.StateId])
    }
    Interrupted()
    {

        this.TimerHandle && (TimerSystem_1.GameplayTimerSystem.Has(this.TimerHandle) && TimerSystem_1.GameplayTimerSystem.Remove(this.TimerHandle); this.TimerHandle = void 0)
    }
    OnBubbleEnd()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TuningStandBubbleEnd; this.BubbleType)
    }
    Destroy()
    {

        this.Interrupted();
        this.PlayFlow = void 0
    }
    CreateBubbleData(t)
    {

        var e = {

                WaitTime: 0
            },
            [i, s, n] = (t.WaitTime && 0 < t.WaitTime && (e.WaitTime = t.WaitTime); this.GetTalkData(t));
        if (i) return s ? (e.MainRoleTex = n; e.MainRoleTalk = t.TidTalk) : (e.FloroTex = n; e.FloroTalk = t.TidTalk);
        0 === e.WaitTime && (e.WaitTime = this.RemainTime), e
    }
    GetTalkData(t)
    {

        var e = SpeakerById_1.configSpeakerById.GetConfig(t.WhoId ?? -1);
        if (!e) return [!1, !1, ""];
        var i = t.Name !== FULUOLUO_TALK;
        e = e.HeadIconAsset;
        if (i)
        {

            var s = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            if (0 === s && t.Name === MALE_TALK || 1 === s && t.Name === FEMALE_TALK) return [!1, !1, ""]
        }
        return [!0, i, e]
    }
    UpdateBubble()
    {

        var t;
        this.CurIndex >= this.TalkList.length ? this.OnBubbleEnd() : (t = this.TalkList[this.CurIndex]; this.CurIndex++, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TuningStandBubbleUpdate, t); this.TimerHandle = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.UpdateBubble()
        }, 1e3 * t.WaitTime))
    }
}
class TuningStandBubbleTypeEnter extends(exports.TuningStandBubbleTypeBase = TuningStandBubbleTypeBase)
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.Enter;
        this.HasPlayedOnce = !1
    }
    TryStartBubble(t)
    {

        return !(!this.PlayFlow || this.HasPlayedOnce || (this.HasPlayedOnce = !0; this.UpdateBubble(), 0))
    }
}
exports.TuningStandBubbleTypeEnter = TuningStandBubbleTypeEnter;
class TuningStandBubbleTypeStartLink extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.StartLink;
        this.cxu = !1
    }
    TryStartBubble(t)
    {

        return t ? !(!this.PlayFlow || this.cxu) && (this.CurIndex = 0; this.UpdateBubble(); this.cxu = !0) : !(this.cxu = !0)
    }
}
exports.TuningStandBubbleTypeStartLink = TuningStandBubbleTypeStartLink;
const COOL_DOWN_TIME = 20;
class TuningStandBubbleTypeInValidLink extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.InvalidLink;
        this.dxu = 0
    }
    TryStartBubble(t)
    {

        return !!this.PlayFlow && !(Time_1.Time.Now - COOL_DOWN_TIME < this.dxu || (this.dxu = Time_1.Time.Now; this.CurIndex = 0; this.UpdateBubble(), 0))
    }
}
exports.TuningStandBubbleTypeInValidLink = TuningStandBubbleTypeInValidLink;
class TuningStandBubbleTypeLinkUp extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.LinkUp;
        this.HasPlayedOnce = !1
    }
    TryStartBubble(t)
    {

        return t ? !(!this.PlayFlow || this.HasPlayedOnce || (this.HasPlayedOnce = !0; this.CurIndex = 0; this.UpdateBubble(), 0)) : !(this.HasPlayedOnce = !0)
    }
}
exports.TuningStandBubbleTypeLinkUp = TuningStandBubbleTypeLinkUp;
class TuningStandBubbleTypeLinkMiss extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.LinkMiss
    }
    TryStartBubble(t)
    {

        return !!this.PlayFlow && (this.CurIndex = 0; this.UpdateBubble(), !0)
    }
}
exports.TuningStandBubbleTypeLinkMiss = TuningStandBubbleTypeLinkMiss;
class TuningStandBubbleTypeLinkComplete extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.LinkComplete
    }
    TryStartBubble(t)
    {

        return !!this.PlayFlow && (this.CurIndex = 0; this.UpdateBubble(), !0)
    }
}
exports.TuningStandBubbleTypeLinkComplete = TuningStandBubbleTypeLinkComplete;
class TuningStandBubbleTypeReset extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.Reset;
        this.HasPlayedOnce = !1
    }
    TryStartBubble(t)
    {

        return t ? !(!this.PlayFlow || this.HasPlayedOnce || (this.HasPlayedOnce = !0; this.CurIndex = 0; this.UpdateBubble(), 0)) : !(this.HasPlayedOnce = !0)
    }
}
exports.TuningStandBubbleTypeReset = TuningStandBubbleTypeReset;
class TuningStandBubbleTypeTooLong extends TuningStandBubbleTypeBase
{

    constructor()
    {

        super(...arguments);
        this.BubbleType = IAction_1.ETuningStandBubbleTriggerType.TooLong;
        this.HasPlayedOnce = !1
    }
    TryStartBubble(t)
    {

        if (!this.PlayFlow || this.HasPlayedOnce) return !1;
        this.HasPlayedOnce = !0;
        this.CurIndex = 0;
        var e = this.TalkList[0];
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TuningStandTooLongTime, void 0 !== e.MainRoleTex);
        this.UpdateBubble(), !0
    }
}
exports.TuningStandBubbleTypeTooLong = TuningStandBubbleTypeTooLong;
//# sourceMappingURL=TuningStandBubbleTypeItem.js.map
