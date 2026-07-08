"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterEmotionBubbleController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EmotionBubbleAnimalConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/EmotionBubbleAnimalConfigAll");
EmotionBubbleConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/EmotionBubbleConfigAll");
EmotionBubbleMonsterConfigById_1 = require("../../../../../Core/Define/ConfigQuery/EmotionBubbleMonsterConfigById");
ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
class CharacterEmotionBubbleController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.SJ0();
        this.EJ0(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] CharacterEmotionBubbleController 初始化"), !0
    }
    static GetMonsterEmotionConfigById(o)
    {
        return this.blv.has(o) || this.MJ0(o);
        this.blv.get(o)
    }
    static GetMonsterEmotionInfo(o)
    {
        o = this.GetMonsterEmotionConfigById(o);
        if (o)
        {
            var t = this.IJ0.get(o.EmotionName);
            if (t) return {
                Effect: t,
                Socket: o.Socket,
                Offset: o.Offset
            }
        }
    }
    static GetAnimalEmotionInfo(o, t, e)
    {
        var i = this.IJ0.get(t);
        o = this.RJ0.get(o)?.get(t)?.get(e);
        if (i && o) return {
            Effect: i,
            Socket: o.Socket,
            Offset: o.Offset
        }
    }
    static SJ0()
    {
        var o = EmotionBubbleConfigAll_1.configEmotionBubbleConfigAll.GetConfigList();
        if (o && 0 !== o.length)
            for (const t of o) this.IJ0.set(t.EmotionName, t.EmotionPath)
    }
    static MJ0(o)
    {
        var t = EmotionBubbleMonsterConfigById_1.configEmotionBubbleMonsterConfigById.GetConfig(o);
        if (t)
        {
            var e = [];
            if (t.StateTagList)
                for (const n of t.StateTagList)
                {
                    var i = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(n)?.TagId;
                    i ? e.push(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] InitMonsterConfig 没找到对应Tag", ["Id", o], ["Tag", n])
                }
            0 === e.length ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] InitMonsterConfig 配置无任何有效 Tag，跳过", ["Id", o]) : (this.blv.set(o,
            {
                EmotionName: t.EmotionName,
                TagList: e,
                Socket: t.AttachPoint,
                Offset: Vector_1.Vector.Create(t.Offset[0], t.Offset[1], t.Offset[2])
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitMonsterConfig 添加Item", ["Id", o], ["MonsterBp", t.MonsterBp], ["EmotionName", t.EmotionName]))
        }
    }
    static EJ0()
    {
        var o = EmotionBubbleAnimalConfigAll_1.configEmotionBubbleAnimalConfigAll.GetConfigList();
        if (o && 0 !== o.length)
        {
            for (const n of o)
            {
                var t = n.MonsterBp;
                e = (this.RJ0.has(t) || this.RJ0.set(t, new Map); this.RJ0.get(t));
                i = n.MontagePath;
                i.length < 1 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[Emotion] InitAnimalConfig MontagePath为空", ["BlueprintPath", t]) : (e.has(n.EmotionName) || e.set(n.EmotionName, new Map), e.get(n.EmotionName).set(i,
                {
                    Socket: n.AttachPoint,
                    Offset: Vector_1.Vector.Create(n.Offset[0], n.Offset[1], n.Offset[2])
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitAnimalConfig 添加Item", ["BlueprintPath", t], ["EmotionName", n.EmotionName], ["Socket", n.AttachPoint], ["Path", i]))
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitAnimalConfig 初始化完成", ["EmotionCount", o.length])
        }
    }
}(exports.CharacterEmotionBubbleController = CharacterEmotionBubbleController).blv = new Map;
CharacterEmotionBubbleController.RJ0 = new Map;
CharacterEmotionBubbleController.IJ0 = new Map;
//# sourceMappingURL=CharacterEmotionBubbleController.js.map
