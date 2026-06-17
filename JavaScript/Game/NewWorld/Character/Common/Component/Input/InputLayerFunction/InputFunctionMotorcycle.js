"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.getVisionSkill1SkillId = exports.motorcycleVisionSkill1OnRelease = exports
    .motorcycleVisionSkill1OnPress = void 0;
const Info_1 = require("../../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Global_1 = require("../../../../../../Global"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiBlueprintFunctionLibrary_1 = require("../../../../../../Module/BpBridge/UiBlueprintFunctionLibrary"),
    PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil"),
    InputDefine_1 = require("./InputDefine"),
    InputFunctionCommon_1 = require("./InputFunctionCommon"),
    pullCollectionMutexSkillIds = new Set([InputDefine_1.SKILL_ID_MOTORCYCLE_SHOW_VISION_ENTRY, InputDefine_1
        .SKILL_ID_MOTORCYCLE_CRUISE, InputDefine_1.SKILL_ID_MOTOCYCLE_PHOTOGRAPH, InputDefine_1
        .SKILL_ID_MOTOCYCLE_EAGLE_EYE
    ]);

function visionSkill1Function(e, i = !1) {
    var o = Global_1.Global.BaseCharacter;
    if (o) {
        o = ((o.CharacterActorComponent?.Entity)
                ?.GetComponent(246))
            ?.VehicleEntity;
        if (o) {
            var r = o.GetComponent(221);
            if (r) {
                var l = (0, InputFunctionCommon_1.createInputCommandFromDataTable)(o.Id, 7, 1);
                if (l) return l;
                let e = 0,
                    n = 0;
                var l = o?.GetComponent(61),
                    t = l?.GetSkillIdByCurrentTarget();
                if (t && (e = t, n = 6004), 0 === e) {
                    n = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId;
                    t = PhantomUtil_1.PhantomUtil.GetVisionData(n);
                    if ((e = t && 2 === t.类型 ? t.技能ID : e) === InputDefine_1.SKILL_ID_MOTORCYCLE_SHOW_VISION_ENTRY && r
                        .HasAnyTag([-1330336472, -1699006823, 761126017, -1281364710])) return;
                    if (pullCollectionMutexSkillIds.has(e) && r.HasTag(1376124731)) return
                }
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 79, "摩托车释放技能", ["skillId", e]), 0 !== e) {
                    if (i || ModelManager_1.ModelManager.ExploreSkillFlagModel.GetExploreSkillFlagEnable(e))
                    return ModelManager_1.ModelManager.RouletteModel.TrySendExploreToolGeneralUseLogData(n, e, l
                            ?.FocusTarget?.EntityConfigId), (0, InputFunctionCommon_1.createSkillCommand)(o, e);
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ExploreTeleporterBan")
                }
            }
        }
    }
}

function motorcycleVisionSkill1OnPress(e) {
    if (!Info_1.Info.IsInTouch()) return visionSkill1Function(e)
}

function motorcycleVisionSkill1OnRelease(e) {
    if (Info_1.Info.IsInTouch() && !UiBlueprintFunctionLibrary_1.default.IsLongPressExploreButton())
    return visionSkill1Function(e)
}

function getVisionSkill1SkillId(e = !1) {
    e = visionSkill1Function(0, e);
    if (e) return e.IntValue
}
exports.motorcycleVisionSkill1OnPress = motorcycleVisionSkill1OnPress, exports.motorcycleVisionSkill1OnRelease =
    motorcycleVisionSkill1OnRelease, exports.getVisionSkill1SkillId = getVisionSkill1SkillId;
//# sourceMappingURL=InputFunctionMotorcycle.js.map
