"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.hasEnoughEnergy = exports.createInputCommandFromDataTable = exports.canCharacterResponseInput = exports.canVehicleResponseInput = exports.canResponseInput = exports.createSkillCommand = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
Global_1 = require("../../../../../../Global");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes");
Skill_1 = require("../../Skill/Skill");
SkillBehaviorCondition_1 = require("../../Skill/SkillBehavior/SkillBehaviorCondition");
tempSkill = new Skill_1.Skill;

function createSkillCommand(e, t)
{
    if (0 !== t)
    {
        var r, n, o;
        e = e.GetComponent(45);
        if (e && e.Valid) return r = e.GetSkillInfo(t);
        n = e.GetPriority(t);
        o = e.GetSkillIdWithGroupId(1), (o = e.GetActivePriority(o)) < n || e.IsMainSkillReadyEnd || n === o && e.SkillAcceptInput || r && 1 !== r.GroupId ? new UE.SInputCommand(1, t, void 0) : void 0
    }
}

function canResponseInput(e)
{
    return !!e.GetComponent(51)?.CanResponseInput() && !((e = e.GetComponent(229))?.HasAnyTag([-2044964178, 855966206, 504239013, -1159105522, -648310348, 1501154053]) || e?.HasTag(-2100129479) && !e.HasTag(2077247789))
}

function canVehicleResponseInput(e)
{
    return !!e.GetComponent(261)?.CanResponseInput() && !e.GetComponent(229)?.HasTag(1646668090)
}

function canCharacterResponseInput()
{
    var e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
    return !!e && !!canResponseInput(e)
}

function createInputCommandFromDataTable(e, t, r)
{
    var n = EntitySystem_1.EntitySystem.Get(e);
    if (n)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(e, 229);
        i = EntitySystem_1.EntitySystem.GetComponent(e, 45);
        if (o && i)
        {
            e = ModelManager_1.ModelManager.InputModel?.GetInputCommandTransformData(t, r);
            if (e)
                for (const a of e)
                    if (o.HasTag(a.Tag.TagId))
                    {
                        let e = !1;
                        if (e = 0 === a.BehaviorConditionGroup.Num() || SkillBehaviorCondition_1.SkillBehaviorCondition.SatisfyGroup(a.BehaviorConditionGroup, a.BehaviorConditionFormula,
                            {
                                Entity: n,
                                SkillComponent: i,
                                Skill: tempSkill
                            }) ? !0 : e)
                        {
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "[通用输入转换]指令转换成功", ["Desc", a.Desc], ["Action", a.Action], ["State", a.State], ["Tag", a.Tag.TagName], ["CommandType", a.Command.CommandType], ["CommandValue", a.Command.IntValue]);
                            let e = void 0;
                            return (e = 1 === a.Command.CommandType ? createSkillCommand(n, a.Command.IntValue) : new UE.SInputCommand(a.Command.CommandType, a.Command.IntValue, a.Command.TagValue)) ?
                            {
                                Command: e,
                                TransformData: a
                            } : void 0
                        }
                    }
        }
    }
}

function hasEnoughEnergy(e)
{
    e = e.GetComponent(191);
    return e.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy4) >= e.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy4Max)
}
exports.createSkillCommand = createSkillCommand;
exports.canResponseInput = canResponseInput;
exports.canVehicleResponseInput = canVehicleResponseInput;
exports.canCharacterResponseInput = canCharacterResponseInput;
exports.createInputCommandFromDataTable = createInputCommandFromDataTable;
exports.hasEnoughEnergy = hasEnoughEnergy;
//# sourceMappingURL=InputFunctionCommon.js.map
