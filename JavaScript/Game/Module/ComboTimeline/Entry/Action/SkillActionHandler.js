"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillActionHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ActionEntryHandlerBase_1 = require("./ActionEntryHandlerBase");
class SkillActionHandler extends ActionEntryHandlerBase_1.ActionEntryHandlerBase
{
    constructor()
    {
        super(...arguments);
        this.ActionType = "Skill";
        this.BJe = (e, n) =>
        {
            var i = this.Context;
            i && this.IsMainControl(e) && (i.GetMainControlEntity()?.GetComponent(111)?.IsInQte ?? !1 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Recording] 跳过 QTE 衍生技能(随换人复现)", ["SkillId", n]) : (e = i.Emit(
            {
                Type: "Action",
                ActionType: "Skill",
                ActionParam: n
            }), Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Recording] 记录技能", ["Frame", e], ["SkillId", n])))
        }
    }
    OnStartCapture()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill; this.BJe)
    }
    OnStopCapture()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill; this.BJe)
    }
    Apply(e, n)
    {
        var e = e.ActionParam;
        i = n.GetMainControlEntity()?.CheckGetComponent(46);
        return !!i && ((i = i.BeginSkill(e,
        {
            Reason: "ComboTimeline.Replay"
        })) && Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Replaying] 触发技能", ["SkillId", e], ["回放帧";
n.GetCurrentFrame()]), i)
    }
    Describe(e)
    {
        return `技能(SkillId=${e.ActionParam})`
    }
}
exports.SkillActionHandler = SkillActionHandler;
//# sourceMappingURL=SkillActionHandler.js.map
