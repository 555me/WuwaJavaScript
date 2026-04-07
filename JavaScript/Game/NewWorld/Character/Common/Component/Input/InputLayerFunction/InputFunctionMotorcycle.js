"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.getVisionSkill1SkillId = exports.motorcycleVisionSkill1OnRelease = exports.motorcycleVisionSkill1OnPress = void 0;
const Info_1 = require("../../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Global_1 = require("../../../../../../Global"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiBlueprintFunctionLibrary_1 = require("../../../../../../Module/BpBridge/UiBlueprintFunctionLibrary"),
    PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil"),
    InputDefine_1 = require("./InputDefine"),
    InputFunctionCommon_1 = require("./InputFunctionCommon"),
    pullCollectionMutexSkillIds = new Set([InputDefine_1.SKILL_ID_MOTORCYCLE_SHOW_VISION_ENTRY, InputDefine_1.SKILL_ID_MOTORCYCLE_CRUISE, InputDefine_1.SKILL_ID_MOTOCYCLE_PHOTOGRAPH, InputDefine_1.SKILL_ID_MOTOCYCLE_EAGLE_EYE]);

function visionSkill1Function(n, e = !1) {
    var o = Global_1.Global.BaseCharacter;
    if (o) {
        o = ((o.CharacterActorComponent?.Entity)?.GetComponent(245))?.VehicleEntity;
        if (o) {
            var l = o.GetComponent(220);
            if (l) {
                var r = (0, InputFunctionCommon_1.createInputCommandFromDataTable)(o.Id, 7, 1);
                if (r) return r;
                let n = 0,
                    i = 0;
                var r = o?.GetComponent(61),
                    t = r?.GetSkillIdByCurrentTarget();
                if (t && (n = t, i = 6004), 0 === n) {
                    i = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId;
                    t = PhantomUtil_1.PhantomUtil.GetVisionData(i);
                    if ((n = t && 2 === t.类型 ? t.技能ID : n) === InputDefine_1.SKILL_ID_MOTORCYCLE_SHOW_VISION_ENTRY && l.HasAnyTag([-1330336472, -1699006823, 761126017, -1281364710])) return;
                    if (pullCollectionMutexSkillIds.has(n) && l.HasTag(1376124731)) return
                }
                return Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "摩托车释放技能", ["skillId", n]), 0 !== n && (e || ModelManager_1.ModelManager.ExploreSkillFlagModel.GetExploreSkillFlagEnable(n)) ? (ModelManager_1.ModelManager.RouletteModel.TrySendExploreToolGeneralUseLogData(i, n, r?.FocusTarget?.EntityConfigId), (0, InputFunctionCommon_1.createSkillCommand)(o, n)) : void 0
            }
        }
    }
}

function motorcycleVisionSkill1OnPress(n) {
    if (!Info_1.Info.IsInTouch()) return visionSkill1Function(n)
}

function motorcycleVisionSkill1OnRelease(n) {
    if (Info_1.Info.IsInTouch() && !UiBlueprintFunctionLibrary_1.default.IsLongPressExploreButton()) return visionSkill1Function(n)
}

function getVisionSkill1SkillId(n = !1) {
    n = visionSkill1Function(0, n);
    if (n) return n.IntValue
}
exports.motorcycleVisionSkill1OnPress = motorcycleVisionSkill1OnPress, exports.motorcycleVisionSkill1OnRelease = motorcycleVisionSkill1OnRelease, exports.getVisionSkill1SkillId = getVisionSkill1SkillId;
//# sourceMappingURL=InputFunctionMotorcycle.js.map