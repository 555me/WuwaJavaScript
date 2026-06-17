"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterEmotionBubbleController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EmotionBubbleAnimalConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/EmotionBubbleAnimalConfigAll"),
    EmotionBubbleConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/EmotionBubbleConfigAll"),
    EmotionBubbleMonsterConfigAll_1 = require("../../../../../Core/Define/ConfigQuery/EmotionBubbleMonsterConfigAll"),
    MonsterEcologyStateMachineMappingCsvAll_1 = require(
        "../../../../../Core/Define/ConfigQuery/MonsterEcologyStateMachineMappingCsvAll"),
    ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector");
class CharacterEmotionBubbleController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.yJ0(), this.SJ0(), this.MJ0(), this.EJ0(), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Character", 42, "[Emotion] CharacterEmotionBubbleController 初始化"), !0
        }
        static GetMonsterEmotionInfo(o, t, e) {
            var i = this.IJ0.get(t),
                o = this.TJ0.get(o)
                ?.get(t)
                ?.get(e);
            if (i && o) return {
                Effect: i,
                Socket: o.Socket,
                Offset: o.Offset
            }
        }
        static GetAnimalEmotionInfo(o, t, e) {
            var i = this.IJ0.get(t),
                o = this.RJ0.get(o)
                ?.get(t)
                ?.get(e);
            if (i && o) return {
                Effect: i,
                Socket: o.Socket,
                Offset: o.Offset
            }
        }
        static yJ0() {
            var o = MonsterEcologyStateMachineMappingCsvAll_1.configMonsterEcologyStateMachineMappingCsvAll
                .GetConfigList();
            if (o && 0 !== o.length)
                for (const i of o) {
                    var t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(i.ActionTag),
                        e = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(i.StateTag);
                    t && e && (this.LJ0.set(t.TagId, e.TagId), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                        "Character", 42, "[Emotion] InitTagConfig 添加Item", ["ActionTag", t.TagName], [
                            "StateTag", e.TagName
                        ])
                }
        }
        static GetEcologyStateTagMapping(o) {
            return this.LJ0.has(o) ? this.LJ0.get(o) : 0
        }
        static SJ0() {
            var o = EmotionBubbleConfigAll_1.configEmotionBubbleConfigAll.GetConfigList();
            if (o && 0 !== o.length)
                for (const t of o) this.IJ0.set(t.EmotionName, t.EmotionPath)
        }
        static MJ0() {
            var o = EmotionBubbleMonsterConfigAll_1.configEmotionBubbleMonsterConfigAll.GetConfigList();
            if (o && 0 !== o.length) {
                for (const n of o) {
                    var t = n.MonsterBp,
                        e = (this.TJ0.has(t) || this.TJ0.set(t, new Map), this.TJ0.get(t)),
                        i = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(n.ActionTag)
                        ?.TagId;
                    i ? (e.has(n.EmotionName) || e.set(n.EmotionName, new Map), e.get(n.EmotionName)
                            .set(i, {
                                Socket: n.AttachPoint,
                                Offset: Vector_1.Vector.Create(n.Offset[0], n.Offset[1], n.Offset[2])
                            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                                "[Emotion] InitMonsterConfig 添加Item", ["BlueprintPath", t], ["EmotionName", n
                                    .EmotionName
                                ], ["Socket", n.AttachPoint], ["Tag", n.ActionTag])) : Log_1.Log.CheckWarn() &&
                        Log_1.Log.Warn("Character", 42, "[Emotion] InitMonsterConfig 没找到对应Tag", ["BlueprintPath",
                            t], ["Tag", n.ActionTag])
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitMonsterConfig 初始化完成", [
                    "EmotionCount", o.length
                ])
            }
        }
        static EJ0() {
            var o = EmotionBubbleAnimalConfigAll_1.configEmotionBubbleAnimalConfigAll.GetConfigList();
            if (o && 0 !== o.length) {
                for (const n of o) {
                    var t = n.MonsterBp,
                        e = (this.RJ0.has(t) || this.RJ0.set(t, new Map), this.RJ0.get(t)),
                        i = n.MontagePath;
                    i.length < 1 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
                        "[Emotion] InitAnimalConfig MontagePath为空", ["BlueprintPath", t]) : (e.has(n
                            .EmotionName) || e.set(n.EmotionName, new Map), e.get(n.EmotionName)
                        .set(i, {
                            Socket: n.AttachPoint,
                            Offset: Vector_1.Vector.Create(n.Offset[0], n.Offset[1], n.Offset[2])
                        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                            "[Emotion] InitAnimalConfig 添加Item", ["BlueprintPath", t], ["EmotionName", n
                                .EmotionName
                            ], ["Socket", n.AttachPoint], ["Path", i]))
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[Emotion] InitAnimalConfig 初始化完成", [
                    "EmotionCount", o.length
                ])
            }
        }
    }(exports.CharacterEmotionBubbleController = CharacterEmotionBubbleController)
    .TJ0 = new Map, CharacterEmotionBubbleController.RJ0 = new Map, CharacterEmotionBubbleController.LJ0 = new Map,
    CharacterEmotionBubbleController.IJ0 = new Map;
//# sourceMappingURL=CharacterEmotionBubbleController.js.map
